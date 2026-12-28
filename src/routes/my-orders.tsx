import { createFileRoute, Link } from '@tanstack/react-router'
import { LogIn, LogOut, MessageCircle, Package, RotateCcw, ShoppingBag } from 'lucide-react'
import { pageHead } from '@/lib/seo'
import { formatINR } from '@/lib/utils'
import { buildWhatsAppBagUrl } from '@/lib/whatsapp'
import { PageHero } from '@/components/site/page-hero'
import { useAuth } from '@/components/site/auth'
import { useOrderBag } from '@/components/site/order-bag'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

export const Route = createFileRoute('/my-orders')({
  head: () =>
    pageHead({
      title: 'My Orders',
      description: 'View your past Amrutha Nature Foods WhatsApp orders and reorder easily.',
      path: '/my-orders',
      noindex: true,
    }),
  component: MyOrdersPage,
})

function formatOrderDate(iso: string): string {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    }).format(new Date(iso))
  } catch {
    return iso
  }
}

function MyOrdersPage() {
  const { user, orders, setSignInOpen, signOut } = useAuth()
  const { addItem, setIsOpen } = useOrderBag()

  return (
    <>
      <PageHero
        eyebrow="Account"
        title="My Orders"
        subtitle="Track your WhatsApp orders saved on this device and reorder your favourite powders in one tap."
      />

      <section className="bg-cream surface-editorial py-12 sm:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          {!user ? (
            <div className="rounded-[var(--radius-lg)] border border-border-soft bg-white p-10 text-center shadow-botanical">
              <span className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-forest/8 text-forest">
                <Package className="h-6 w-6" aria-hidden="true" />
              </span>
              <h2 className="mt-4 font-serif text-3xl font-medium text-forest">
                Sign in to view your orders
              </h2>
              <p className="mx-auto mt-2 max-w-md text-sm text-ink-muted">
                Once signed in, every order you send through the WhatsApp Order Bag is saved here
                for quick reordering.
              </p>
              <Button
                type="button"
                variant="gold"
                size="lg"
                className="mt-6"
                onClick={() => setSignInOpen(true)}
              >
                <LogIn className="h-4 w-4" aria-hidden="true" />
                <span>Sign In</span>
              </Button>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Account summary bar */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 rounded-[var(--radius-lg)] border border-border-soft bg-white p-5 sm:p-6 shadow-botanical">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-golden-dark">
                    Signed In
                  </p>
                  <h2 className="mt-1 font-serif text-2xl sm:text-3xl font-medium text-forest">
                    Namaste, {user.name}
                  </h2>
                  <p className="text-xs text-ink-muted">{user.contact}</p>
                </div>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={signOut}
                  className="self-start sm:self-center"
                >
                  <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Sign Out</span>
                </Button>
              </div>

              {orders.length === 0 ? (
                <div className="rounded-[var(--radius-lg)] border border-border-soft bg-white p-10 text-center shadow-botanical">
                  <span className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-forest/8 text-forest">
                    <ShoppingBag className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-serif text-3xl font-medium text-forest">
                    No orders yet
                  </h3>
                  <p className="mx-auto mt-2 max-w-md text-sm text-ink-muted">
                    Add powders or combos to your Order Bag and click{' '}
                    <strong>Send Order on WhatsApp</strong>—your order will appear right here.
                  </p>
                  <div className="mt-6 flex flex-wrap justify-center gap-3">
                    <Button asChild variant="gold">
                      <Link to="/products">Browse Products</Link>
                    </Button>
                    <Button asChild variant="outline">
                      <Link to="/combos">View Combos</Link>
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="space-y-5">
                  {orders.map((order) => {
                    const whatsappUrl = buildWhatsAppBagUrl(
                      order.items.map((i) => ({
                        name: i.name,
                        packLabel: i.packLabel,
                        quantity: i.quantity,
                        unitPriceINR: i.unitPriceINR,
                      })),
                      order.subtotalINR,
                    )

                    return (
                      <article
                        key={order.id}
                        className="rounded-[var(--radius-lg)] border border-border-soft bg-white p-5 sm:p-6 shadow-botanical"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-soft/75 pb-4">
                          <div>
                            <p className="text-sm font-semibold text-forest">Order #{order.id}</p>
                            <p className="text-xs text-ink-muted">
                              {formatOrderDate(order.createdAt)}
                            </p>
                          </div>
                          <div className="flex items-center gap-3">
                            <Badge variant="gold">{order.status}</Badge>
                            <span className="text-lg font-semibold text-ink">
                              {formatINR(order.subtotalINR)}
                            </span>
                          </div>
                        </div>

                        <ul className="mt-4 divide-y divide-border-soft/60">
                          {order.items.map((item) => (
                            <li
                              key={`${order.id}-${item.id}`}
                              className="flex items-center gap-3 py-3 first:pt-0 last:pb-0"
                            >
                              <img
                                src={item.imageUrl}
                                alt={item.imageAlt}
                                className="h-12 w-12 shrink-0 rounded-lg object-cover object-[50%_72%] border border-border-soft/70"
                              />
                              <div className="min-w-0 flex-1">
                                <Link
                                  to={item.href}
                                  className="font-serif text-lg font-semibold text-forest hover:underline truncate block"
                                >
                                  {item.name}
                                </Link>
                                <p className="text-xs text-ink-muted">
                                  {item.packLabel} × {item.quantity}
                                </p>
                              </div>
                              <span className="text-sm font-medium text-ink shrink-0">
                                {formatINR(item.unitPriceINR * item.quantity)}
                              </span>
                            </li>
                          ))}
                        </ul>

                        <div className="mt-5 flex flex-wrap gap-2.5 border-t border-border-soft/75 pt-4">
                          <Button
                            type="button"
                            variant="gold"
                            size="sm"
                            onClick={() => {
                              for (const item of order.items) {
                                addItem(
                                  {
                                    id: item.id,
                                    name: item.name,
                                    packLabel: item.packLabel,
                                    unitPriceINR: item.unitPriceINR,
                                    imageUrl: item.imageUrl,
                                    imageAlt: item.imageAlt,
                                    href: item.href,
                                  },
                                  item.quantity,
                                  false,
                                )
                              }
                              setIsOpen(true)
                            }}
                          >
                            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Reorder to Bag</span>
                          </Button>

                          <Button asChild variant="outline" size="sm">
                            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Re-send on WhatsApp</span>
                            </a>
                          </Button>
                        </div>
                      </article>
                    )
                  })}
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </>
  )
}
