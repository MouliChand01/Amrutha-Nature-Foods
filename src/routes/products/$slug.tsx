import * as React from 'react'
import { createFileRoute, Link, notFound } from '@tanstack/react-router'
import { ArrowLeft, Check, Clock, Package, ShieldCheck, ShoppingBag, Sprout } from 'lucide-react'
import { getProductBySlug, getRelatedProducts } from '@/data/products'
import { siteConfig } from '@/data/site'
import { pageHead } from '@/lib/seo'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { ProductImage } from '@/components/site/product-image'
import { ProductCard } from '@/components/site/product-card'
import { PreparationGuideView } from '@/components/site/preparation-guide'
import { useOrderBag } from '@/components/site/order-bag'
import { WhatsAppButton } from '@/components/site/whatsapp-button'
import { BotanicalDivider } from '@/components/site/botanicals'
import { formatINR, cn } from '@/lib/utils'

export const Route = createFileRoute('/products/$slug')({
  loader: ({ params }) => {
    const product = getProductBySlug(params.slug)
    if (!product) {
      throw notFound()
    }
    return {
      product,
      related: getRelatedProducts(params.slug, 3),
    }
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return pageHead({
        title: 'Product Not Found',
        description: 'This product could not be found.',
        path: '/products',
        noindex: true,
      })
    }

    const { product } = loaderData
    const lowPrice = Math.min(...product.packSizes.map((p) => p.priceINR))
    const highPrice = Math.max(...product.packSizes.map((p) => p.priceINR))

    const productJsonLd = {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: product.name,
      description: product.longDescription,
      image: [`${siteConfig.siteUrl.replace(/\/+$/, '')}${product.image.url}`],
      brand: {
        '@type': 'Brand',
        name: siteConfig.name,
      },
      category: product.category,
      offers: {
        '@type': 'AggregateOffer',
        priceCurrency: 'INR',
        lowPrice,
        highPrice,
        offerCount: product.packSizes.length,
        availability: 'https://schema.org/InStock',
      },
    }

    return pageHead({
      title: `${product.name} — Pure ${product.category} Powder`,
      description: product.description,
      path: `/products/${product.slug}`,
      image: product.image.url,
      type: 'product',
      jsonLd: productJsonLd,
    })
  },
  component: ProductDetailPage,
})

function ProductDetailPage() {
  const { product, related } = Route.useLoaderData()
  const [selectedIdx, setSelectedIdx] = React.useState(0)
  const { addItem } = useOrderBag()
  const activePack = product.packSizes[selectedIdx] ?? product.packSizes[0]

  React.useEffect(() => {
    setSelectedIdx(0)
  }, [product.slug])

  return (
    <div className="bg-cream pt-28 pb-20 sm:pt-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <Link
            to="/products"
            className="inline-flex items-center gap-2 text-sm font-medium text-forest hover:text-deep-green transition-colors"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to All Products</span>
          </Link>
        </div>

        {/* Main product split */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14 items-start">
          <div className="lg:col-span-6">
            <div className="mx-auto max-w-md lg:max-w-none overflow-hidden rounded-[var(--radius-xl)] border border-border-soft bg-white shadow-botanical-lg">
              <ProductImage
                asset={product.image}
                priority
                className="aspect-[4/3] sm:aspect-square"
                imgClassName="object-[50%_72%]"
              />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <div>
              <Badge variant="gold">{product.category}</Badge>
              <h1 className="mt-3 font-serif text-4xl sm:text-5xl font-medium text-forest leading-tight">
                {product.name}
              </h1>
              <p className="mt-2 font-serif text-xl italic text-ink-muted">{product.tagline}</p>

              <div className="mt-4 flex flex-wrap gap-2">
                {product.goalTags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center rounded-full bg-forest/[0.08] px-3 py-1 text-xs font-medium text-forest border border-forest/12"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                <span className="font-semibold text-forest">Best enjoyed for:</span>{' '}
                {product.bestForNote}
              </p>
            </div>

            {activePack && (
              <div className="flex items-baseline gap-3">
                <span className="text-3xl font-semibold text-ink">
                  {formatINR(activePack.priceINR)}
                </span>
                <span className="text-sm text-ink-muted">for {activePack.label} pack</span>
              </div>
            )}

            <p className="text-base leading-relaxed text-ink">{product.longDescription}</p>

            {/* Pack Size Selector */}
            <div className="space-y-2.5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-forest">
                Select Pack Size
              </p>
              <div className="flex flex-wrap gap-2.5">
                {product.packSizes.map((pack, idx) => (
                  <button
                    key={pack.label}
                    type="button"
                    onClick={() => setSelectedIdx(idx)}
                    className={cn(
                      'rounded-full px-5 py-2.5 text-sm font-medium border transition-all cursor-pointer',
                      idx === selectedIdx
                        ? 'border-forest bg-forest text-cream shadow-botanical'
                        : 'border-border-soft bg-white text-ink hover:border-forest/45',
                    )}
                  >
                    {pack.label} · {formatINR(pack.priceINR)}
                  </button>
                ))}
              </div>
            </div>

            {/* CTAs */}
            <div className="grid grid-cols-2 gap-2.5 sm:gap-3 pt-2">
              <Button
                type="button"
                variant="gold"
                className="w-full h-11 px-3 text-xs sm:h-12 sm:px-6 sm:text-base"
                onClick={() => {
                  if (!activePack) return
                  addItem(
                    {
                      id: `${product.slug}::${activePack.label}`,
                      name: product.name,
                      packLabel: activePack.label,
                      unitPriceINR: activePack.priceINR,
                      imageUrl: product.image.url,
                      imageAlt: product.image.alt,
                      href: `/products/${product.slug}`,
                    },
                    1,
                    true,
                  )
                }}
              >
                <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Add to Bag</span>
              </Button>
              <WhatsAppButton
                productName={product.name}
                packSize={activePack?.label}
                label="WhatsApp"
                variant="outline"
                className="w-full h-11 px-3 text-xs sm:hidden"
              />
              <WhatsAppButton
                productName={product.name}
                packSize={activePack?.label}
                label="Order via WhatsApp"
                variant="outline"
                className="hidden sm:inline-flex w-full h-12 px-6 text-base"
              />
            </div>

            {/* Details card */}
            <div className="grid grid-cols-1 gap-4 rounded-[var(--radius-lg)] border border-border-soft bg-white p-6 shadow-botanical sm:grid-cols-2">
              <div>
                <h2 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-forest">
                  <Sprout className="h-4 w-4 text-golden-dark" aria-hidden="true" />
                  Ingredients
                </h2>
                <p className="mt-2 text-sm text-ink">{product.ingredients.join(', ')}</p>
              </div>
              <div>
                <h2 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-forest">
                  <Clock className="h-4 w-4 text-golden-dark" aria-hidden="true" />
                  Shelf Life
                </h2>
                <p className="mt-2 text-sm text-ink">{product.shelfLife}</p>
              </div>
              <div>
                <h2 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-forest">
                  <Package className="h-4 w-4 text-golden-dark" aria-hidden="true" />
                  Storage
                </h2>
                <p className="mt-2 text-sm text-ink">{product.storage}</p>
              </div>
              <div>
                <h2 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-forest">
                  <ShieldCheck className="h-4 w-4 text-golden-dark" aria-hidden="true" />
                  Our Promise
                </h2>
                <p className="mt-2 text-sm text-ink">No added sugar, colours, or preservatives.</p>
              </div>
            </div>

            {/* Highlights */}
            <div>
              <h2 className="font-serif text-2xl font-semibold text-forest">Key Highlights</h2>
              <ul className="mt-3 space-y-2">
                {product.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2.5 text-sm text-ink">
                    <Check className="h-4 w-4 shrink-0 mt-0.5 text-forest" aria-hidden="true" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Origin & Method */}
        <section className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-[var(--radius-lg)] border border-border-soft bg-white p-7 shadow-botanical">
            <h2 className="font-serif text-3xl font-medium text-forest">Origin Note</h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-ink-muted">
              {product.originNote}
            </p>
          </div>
          <div className="rounded-[var(--radius-lg)] border border-border-soft bg-white p-7 shadow-botanical">
            <h2 className="font-serif text-3xl font-medium text-forest">Traditional Method</h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-ink-muted">
              {product.traditionalMethod}
            </p>
          </div>
        </section>

        {/* Preparation Guide */}
        <section className="mt-16">
          <div className="text-center mb-8">
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-golden-dark">
              Kitchen Guide
            </p>
            <h2 className="mt-2 font-serif text-4xl font-medium text-forest">
              How to Prepare {product.name}
            </h2>
            <BotanicalDivider />
          </div>
          <PreparationGuideView productName={product.name} guide={product.preparation} />
        </section>

        {/* Related products */}
        <section className="mt-20">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-golden-dark">
                You May Also Enjoy
              </p>
              <h2 className="mt-1 font-serif text-4xl font-medium text-forest">
                Related Natural Powders
              </h2>
            </div>
            <Button asChild variant="outline" size="sm">
              <Link to="/products">View Full Catalogue</Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
            {related.map((item) => (
              <ProductCard key={item.slug} product={item} compact />
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
