import * as React from 'react'
import { Link, useRouterState } from '@tanstack/react-router'
import * as Dialog from '@radix-ui/react-dialog'
import { LogIn, LogOut, Menu, MessageCircle, X } from 'lucide-react'
import { siteConfig } from '@/data/site'
import { buildWhatsAppUrl } from '@/lib/whatsapp'
import { Button } from '@/components/ui/button'
import { Logo } from './logo'
import { AuthHeaderButton, useAuth } from './auth'
import { OrderBagButton } from './order-bag'
import { cn } from '@/lib/utils'

interface NavItem {
  label: string
  to: string
}

export function Header() {
  const { location } = useRouterState()
  const { user, setSignInOpen, signOut } = useAuth()
  const isHome = location.pathname === '/'
  const [scrolled, setScrolled] = React.useState(false)
  const [menuOpen, setMenuOpen] = React.useState(false)

  React.useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const solid = !isHome || scrolled

  // Show "My Orders" right beside "Products" once the user signs in
  const navItems: NavItem[] = React.useMemo(() => {
    const list: NavItem[] = []
    for (const link of siteConfig.navLinks) {
      list.push({ label: link.label, to: link.to })
      if (link.to === '/products' && user) {
        list.push({ label: 'My Orders', to: '/my-orders' })
      }
    }
    return list
  }, [user])

  const whatsappHref = buildWhatsAppUrl()

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        solid
          ? 'bg-cream/95 backdrop-blur-md border-b border-forest/10 shadow-botanical py-2.5'
          : 'bg-gradient-to-b from-deep-green/75 via-deep-green/35 to-transparent py-4',
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          aria-label={`${siteConfig.name} home`}
          className="shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-golden rounded-full"
        >
          <Logo size="md" inverted={!solid} />
        </Link>

        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-5 xl:gap-6">
          {navItems.map((link) => {
            const active =
              link.to === '/'
                ? location.pathname === '/'
                : location.pathname === link.to || location.pathname.startsWith(`${link.to}/`)
            return (
              <Link
                key={link.to}
                to={link.to}
                className={cn(
                  'relative whitespace-nowrap text-sm font-medium tracking-wide transition-colors py-1',
                  solid
                    ? active
                      ? 'text-forest'
                      : 'text-ink hover:text-forest'
                    : active
                      ? 'text-golden'
                      : 'text-cream/92 hover:text-golden',
                )}
              >
                {link.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-golden"
                  />
                )}
              </Link>
            )
          })}
        </nav>

        <div className="flex items-center gap-2">
          <OrderBagButton inverted={!solid} />

          {/* Compact circular WhatsApp Order icon button */}
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp Order"
            title="WhatsApp Order"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-golden text-deep-green shadow-botanical transition-all hover:bg-golden-dark hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-golden"
          >
            <MessageCircle className="h-[18px] w-[18px]" aria-hidden="true" />
          </a>

          <AuthHeaderButton inverted={!solid} />

          <Dialog.Root open={menuOpen} onOpenChange={setMenuOpen}>
            <Dialog.Trigger asChild>
              <button
                type="button"
                aria-label="Open navigation menu"
                className={cn(
                  'inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors lg:hidden cursor-pointer',
                  solid
                    ? 'border-forest/20 bg-white/80 text-forest hover:bg-forest/5'
                    : 'border-cream/40 bg-deep-green/40 text-cream hover:bg-cream/15',
                )}
              >
                <Menu className="h-5 w-5" aria-hidden="true" />
              </button>
            </Dialog.Trigger>

            <Dialog.Portal>
              <Dialog.Overlay className="fixed inset-0 z-50 bg-deep-green/55 backdrop-blur-sm" />
              <Dialog.Content
                aria-describedby={undefined}
                className="fixed inset-y-0 right-0 z-50 flex w-[84vw] max-w-sm flex-col justify-between bg-cream p-6 shadow-2xl border-l border-forest/10"
              >
                <div>
                  <div className="flex items-center justify-between pb-6 border-b border-forest/10">
                    <Logo size="sm" />
                    <Dialog.Close asChild>
                      <button
                        type="button"
                        aria-label="Close navigation menu"
                        className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-forest/15 text-forest hover:bg-forest/5 cursor-pointer"
                      >
                        <X className="h-5 w-5" aria-hidden="true" />
                      </button>
                    </Dialog.Close>
                  </div>
                  <Dialog.Title className="sr-only">Site Navigation</Dialog.Title>

                  <nav aria-label="Mobile navigation" className="mt-6 flex flex-col gap-1.5">
                    {navItems.map((link) => {
                      const active =
                        link.to === '/'
                          ? location.pathname === '/'
                          : location.pathname === link.to ||
                            location.pathname.startsWith(`${link.to}/`)
                      return (
                        <Link
                          key={link.to}
                          to={link.to}
                          onClick={() => setMenuOpen(false)}
                          className={cn(
                            'rounded-xl px-4 py-3 text-base font-medium transition-colors',
                            active
                              ? 'bg-forest text-cream'
                              : 'text-ink hover:bg-forest/8 hover:text-forest',
                          )}
                        >
                          {link.label}
                        </Link>
                      )
                    })}
                  </nav>
                </div>

                <div className="space-y-3 border-t border-forest/10 pt-5">
                  {user ? (
                    <div className="flex items-center justify-between rounded-xl border border-border-soft bg-white px-4 py-2.5">
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-forest truncate">{user.name}</p>
                        <p className="text-[11px] text-ink-muted truncate">{user.contact}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setMenuOpen(false)
                          signOut()
                        }}
                        className="inline-flex items-center gap-1 text-xs font-medium text-destructive cursor-pointer shrink-0"
                      >
                        <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Sign Out</span>
                      </button>
                    </div>
                  ) : (
                    <Button
                      type="button"
                      variant="outline"
                      className="w-full"
                      onClick={() => {
                        setMenuOpen(false)
                        setSignInOpen(true)
                      }}
                    >
                      <LogIn className="h-4 w-4" aria-hidden="true" />
                      <span>Sign In</span>
                    </Button>
                  )}

                  <Button asChild variant="gold" className="w-full">
                    <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>WhatsApp Order</span>
                    </a>
                  </Button>
                  <p className="text-center text-xs text-ink-muted">
                    {siteConfig.location} · {siteConfig.phone}
                  </p>
                </div>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </div>
    </header>
  )
}
