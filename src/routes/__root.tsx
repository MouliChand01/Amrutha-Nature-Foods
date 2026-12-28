import {
  HeadContent,
  Link,
  Outlet,
  Scripts,
  createRootRouteWithContext,
} from '@tanstack/react-router'
import { QueryClientProvider, type QueryClient } from '@tanstack/react-query'
import { Header } from '@/components/site/header'
import { Footer } from '@/components/site/footer'
import { AuthProvider, SignInDialog } from '@/components/site/auth'
import { OrderBagDrawer, OrderBagProvider } from '@/components/site/order-bag'
import { ScrollToTopButton } from '@/components/site/scroll-to-top'
import { Button } from '@/components/ui/button'
import { siteConfig } from '@/data/site'
import { organizationJsonLd } from '@/lib/seo'
import appCss from '@/styles.css?url'

interface RouterContext {
  queryClient: QueryClient
}

export const Route = createRootRouteWithContext<RouterContext>()({
  head: () => {
    const meta: Array<Record<string, string>> = [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { name: 'theme-color', content: '#064B2E' },
    ]

    if (siteConfig.googleSearchConsoleCode) {
      meta.push({
        name: 'google-site-verification',
        content: siteConfig.googleSearchConsoleCode,
      })
    }

    const scripts: Array<{ type?: string; src?: string; async?: boolean; children?: string }> = [
      {
        type: 'application/ld+json',
        children: JSON.stringify(organizationJsonLd()),
      },
    ]

    if (siteConfig.googleAnalyticsId) {
      scripts.push(
        {
          src: `https://www.googletagmanager.com/gtag/js?id=${siteConfig.googleAnalyticsId}`,
          async: true,
        },
        {
          children: `window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${siteConfig.googleAnalyticsId}');`,
        },
      )
    }

    return {
      meta,
      links: [
        { rel: 'stylesheet', href: appCss },
        { rel: 'icon', type: 'image/png', href: '/favicon.png' },
        { rel: 'apple-touch-icon', href: '/icon-192.png' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossOrigin: 'anonymous' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Manrope:wght@400;500;600;700&display=swap',
        },
      ],
      scripts,
    }
  },
  component: RootLayout,
  notFoundComponent: NotFoundPage,
})

function RootLayout() {
  const { queryClient } = Route.useRouteContext()

  return (
    <html lang="en-IN">
      <head>
        <HeadContent />
      </head>
      <body className="bg-cream text-ink antialiased flex min-h-screen flex-col">
        <QueryClientProvider client={queryClient}>
          <AuthProvider>
            <OrderBagProvider>
              <a
                href="#main-content"
                className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-golden focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-deep-green"
              >
                Skip to content
              </a>
              <Header />
              <main id="main-content" className="flex-1">
                <Outlet />
              </main>
              <Footer />
              <ScrollToTopButton />
              <OrderBagDrawer />
              <SignInDialog />
            </OrderBagProvider>
          </AuthProvider>
        </QueryClientProvider>
        <Scripts />
      </body>
    </html>
  )
}

function NotFoundPage() {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-2xl flex-col items-center justify-center px-6 pt-28 pb-20 text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.26em] text-golden-dark">404</p>
      <h1 className="mt-3 font-serif text-5xl font-medium text-forest">Page Not Found</h1>
      <p className="mt-3 text-base text-ink-muted">
        We couldn&apos;t find the page you were looking for. Explore our natural food powders or
        head back home.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button asChild>
          <Link to="/">Back to Home</Link>
        </Button>
        <Button asChild variant="outline">
          <Link to="/products">Browse Products</Link>
        </Button>
      </div>
    </section>
  )
}
