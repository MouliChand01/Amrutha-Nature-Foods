import * as React from 'react'
import { Link } from '@tanstack/react-router'
import * as Dialog from '@radix-ui/react-dialog'
import { MessageCircle, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useAuth } from './auth'
import { buildWhatsAppBagUrl } from '@/lib/whatsapp'
import { cn, formatINR } from '@/lib/utils'

export interface BagItem {
  id: string // unique key: e.g. "amla-powder::100 g" or "combo::daily-glow-trio"
  name: string
  packLabel: string
  unitPriceINR: number
  quantity: number
  imageUrl: string
  imageAlt: string
  href: string
}

interface OrderBagContextValue {
  items: BagItem[]
  totalCount: number
  subtotalINR: number
  isOpen: boolean
  setIsOpen: (open: boolean) => void
  addItem: (item: Omit<BagItem, 'quantity'>, quantity?: number, openDrawer?: boolean) => void
  updateQuantity: (id: string, quantity: number) => void
  removeItem: (id: string) => void
  clearBag: () => void
}

const STORAGE_KEY = 'amrutha-whatsapp-bag-v1'
const OrderBagContext = React.createContext<OrderBagContextValue | null>(null)

export function OrderBagProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = React.useState<BagItem[]>([])
  const [hydrated, setHydrated] = React.useState(false)
  const [isOpen, setIsOpen] = React.useState(false)

  // Load saved bag on client after hydration so SSR always matches
  React.useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY)
      if (raw) {
        const parsed = JSON.parse(raw) as unknown
        if (Array.isArray(parsed)) {
          setItems(
            parsed.filter(
              (item): item is BagItem =>
                Boolean(item) &&
                typeof item === 'object' &&
                typeof (item as BagItem).id === 'string' &&
                typeof (item as BagItem).name === 'string' &&
                typeof (item as BagItem).unitPriceINR === 'number' &&
                typeof (item as BagItem).quantity === 'number' &&
                (item as BagItem).quantity > 0,
            ),
          )
        }
      }
    } catch {
      // Ignore storage access errors in private browsing
    } finally {
      setHydrated(true)
    }
  }, [])

  React.useEffect(() => {
    if (!hydrated) return
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
    } catch {
      // Ignore quota/storage errors
    }
  }, [items, hydrated])

  const addItem = React.useCallback(
    (incoming: Omit<BagItem, 'quantity'>, quantity = 1, openDrawer = false) => {
      const qty = Math.max(1, Math.min(20, Math.floor(quantity)))
      setItems((prev) => {
        const existing = prev.find((item) => item.id === incoming.id)
        if (existing) {
          return prev.map((item) =>
            item.id === incoming.id
              ? { ...item, quantity: Math.min(20, item.quantity + qty) }
              : item,
          )
        }
        return [...prev, { ...incoming, quantity: qty }]
      })
      if (openDrawer) {
        setIsOpen(true)
      }
    },
    [],
  )

  const updateQuantity = React.useCallback((id: string, quantity: number) => {
    setItems((prev) => {
      if (quantity <= 0) {
        return prev.filter((item) => item.id !== id)
      }
      return prev.map((item) =>
        item.id === id ? { ...item, quantity: Math.min(20, quantity) } : item,
      )
    })
  }, [])

  const removeItem = React.useCallback((id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id))
  }, [])

  const clearBag = React.useCallback(() => {
    setItems([])
  }, [])

  const totalCount = React.useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items],
  )
  const subtotalINR = React.useMemo(
    () => items.reduce((sum, item) => sum + item.unitPriceINR * item.quantity, 0),
    [items],
  )

  const value = React.useMemo<OrderBagContextValue>(
    () => ({
      items,
      totalCount,
      subtotalINR,
      isOpen,
      setIsOpen,
      addItem,
      updateQuantity,
      removeItem,
      clearBag,
    }),
    [items, totalCount, subtotalINR, isOpen, addItem, updateQuantity, removeItem, clearBag],
  )

  return <OrderBagContext.Provider value={value}>{children}</OrderBagContext.Provider>
}

export function useOrderBag(): OrderBagContextValue {
  const ctx = React.useContext(OrderBagContext)
  if (!ctx) {
    throw new Error('useOrderBag must be used inside <OrderBagProvider>.')
  }
  return ctx
}

export function OrderBagButton({ inverted = false }: { inverted?: boolean }) {
  const { totalCount, setIsOpen } = useOrderBag()

  return (
    <button
      type="button"
      onClick={() => setIsOpen(true)}
      aria-label={`Open order bag (${totalCount} ${totalCount === 1 ? 'item' : 'items'})`}
      className={cn(
        'relative inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors cursor-pointer shrink-0',
        inverted
          ? 'border-cream/40 bg-deep-green/40 text-cream hover:bg-cream/15 hover:border-golden'
          : 'border-forest/20 bg-white/85 text-forest hover:bg-forest/5 hover:border-forest/40',
      )}
    >
      <ShoppingBag className="h-[18px] w-[18px]" aria-hidden="true" />
      {totalCount > 0 && (
        <span
          aria-hidden="true"
          className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-golden px-1 text-[10px] font-bold leading-none text-deep-green shadow-sm"
        >
          {totalCount > 99 ? '99+' : totalCount}
        </span>
      )}
    </button>
  )
}

export function OrderBagDrawer() {
  const { items, totalCount, subtotalINR, isOpen, setIsOpen, updateQuantity, removeItem, clearBag } =
    useOrderBag()
  const { user, recordOrder, setSignInOpen } = useAuth()

  const whatsappUrl = buildWhatsAppBagUrl(
    items.map((item) => ({
      name: item.name,
      packLabel: item.packLabel,
      quantity: item.quantity,
      unitPriceINR: item.unitPriceINR,
    })),
    subtotalINR,
  )

  return (
    <Dialog.Root open={isOpen} onOpenChange={setIsOpen}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-deep-green/55 backdrop-blur-sm" />
        <Dialog.Content
          aria-describedby={undefined}
          className="fixed inset-y-0 right-0 z-50 flex w-[92vw] max-w-md flex-col bg-cream shadow-2xl border-l border-forest/10"
        >
          {/* Drawer header */}
          <div className="flex items-center justify-between border-b border-forest/10 bg-white px-5 py-4 sm:px-6">
            <div>
              <Dialog.Title className="font-serif text-2xl font-semibold text-forest leading-tight">
                Your Order Bag
              </Dialog.Title>
              <p className="text-xs text-ink-muted">
                {totalCount === 0
                  ? 'Add powders or combos to order in one WhatsApp message'
                  : `${totalCount} ${totalCount === 1 ? 'item' : 'items'} ready for WhatsApp`}
              </p>
            </div>
            <Dialog.Close asChild>
              <button
                type="button"
                aria-label="Close order bag"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-forest/15 text-forest hover:bg-forest/5 cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </Dialog.Close>
          </div>

          {/* Drawer items */}
          <div className="flex-1 overflow-y-auto px-5 py-4 sm:px-6">
            {items.length === 0 ? (
              <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-forest/8 text-forest">
                  <ShoppingBag className="h-6 w-6" aria-hidden="true" />
                </span>
                <p className="mt-4 font-serif text-2xl font-medium text-forest">
                  Your bag is empty
                </p>
                <p className="mt-1.5 max-w-xs text-sm text-ink-muted">
                  Pick your favourite natural powders or combo packs and send them all together in
                  one WhatsApp message.
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-2.5">
                  <Button asChild size="sm" onClick={() => setIsOpen(false)}>
                    <Link to="/products">Browse Products</Link>
                  </Button>
                  <Button asChild variant="outline" size="sm" onClick={() => setIsOpen(false)}>
                    <Link to="/combos">View Combos</Link>
                  </Button>
                </div>
              </div>
            ) : (
              <ul className="space-y-3">
                {items.map((item) => (
                  <li
                    key={item.id}
                    className="flex gap-3.5 rounded-2xl border border-border-soft bg-white p-3 shadow-botanical"
                  >
                    <Link
                      to={item.href}
                      onClick={() => setIsOpen(false)}
                      className="h-18 w-18 shrink-0 overflow-hidden rounded-xl bg-cream-soft border border-border-soft/70"
                    >
                      <img
                        src={item.imageUrl}
                        alt={item.imageAlt}
                        className="h-full w-full object-cover object-[50%_72%]"
                      />
                    </Link>

                    <div className="flex min-w-0 flex-1 flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <Link
                            to={item.href}
                            onClick={() => setIsOpen(false)}
                            className="font-serif text-lg font-semibold text-forest leading-tight hover:underline line-clamp-1"
                          >
                            {item.name}
                          </Link>
                          <p className="text-xs text-ink-muted">{item.packLabel}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeItem(item.id)}
                          aria-label={`Remove ${item.name} (${item.packLabel})`}
                          className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-ink-muted hover:bg-destructive/10 hover:text-destructive transition-colors cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>

                      <div className="mt-2 flex items-center justify-between gap-2">
                        <div className="inline-flex items-center rounded-full border border-border-soft bg-cream/60">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            aria-label={`Decrease quantity of ${item.name}`}
                            className="inline-flex h-7 w-7 items-center justify-center rounded-full text-forest hover:bg-forest/10 cursor-pointer"
                          >
                            <Minus className="h-3 w-3" aria-hidden="true" />
                          </button>
                          <span className="min-w-7 text-center text-xs font-semibold text-ink">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            aria-label={`Increase quantity of ${item.name}`}
                            className="inline-flex h-7 w-7 items-center justify-center rounded-full text-forest hover:bg-forest/10 cursor-pointer"
                          >
                            <Plus className="h-3 w-3" aria-hidden="true" />
                          </button>
                        </div>

                        <span className="text-sm font-semibold text-ink">
                          {formatINR(item.unitPriceINR * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Drawer footer */}
          {items.length > 0 && (
            <div className="border-t border-forest/10 bg-white px-5 py-4 sm:px-6 space-y-3">
              <div className="flex items-baseline justify-between">
                <span className="text-sm font-medium text-ink-muted">Estimated Subtotal</span>
                <span className="text-xl font-semibold text-forest">{formatINR(subtotalINR)}</span>
              </div>
              <p className="text-[11px] text-ink-muted">
                No payment required now. Availability and delivery charges are confirmed on
                WhatsApp.
              </p>

              <Button asChild variant="gold" size="lg" className="w-full">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => {
                    if (user) {
                      recordOrder(items, subtotalINR)
                    }
                  }}
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Send Order on WhatsApp</span>
                </a>
              </Button>

              {!user && (
                <p className="text-center text-[11px] text-ink-muted">
                  <button
                    type="button"
                    onClick={() => {
                      setIsOpen(false)
                      setSignInOpen(true)
                    }}
                    className="font-semibold text-forest underline underline-offset-2 cursor-pointer"
                  >
                    Sign in
                  </button>{' '}
                  to save this order under <strong>My Orders</strong>.
                </p>
              )}

              <button
                type="button"
                onClick={clearBag}
                className="w-full py-1 text-xs font-medium text-ink-muted hover:text-destructive transition-colors cursor-pointer"
              >
                Clear bag
              </button>
            </div>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
