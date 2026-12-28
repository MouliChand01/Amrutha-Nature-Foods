import * as React from 'react'
import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowRight, ShoppingBag } from 'lucide-react'
import { products } from '@/data/products'
import { pageHead } from '@/lib/seo'
import { PageHero } from '@/components/site/page-hero'
import { ProductImage } from '@/components/site/product-image'
import { PreparationGuideView } from '@/components/site/preparation-guide'
import { useOrderBag } from '@/components/site/order-bag'
import { Reveal } from '@/components/site/botanicals'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export const Route = createFileRoute('/how-to-prepare')({
  head: () =>
    pageHead({
      title: 'How to Prepare — Kitchen Guides for Every Powder',
      description:
        'Step-by-step preparation guides for every Amrutha Nature Foods powder: prep times, servings, what you need, serving suggestions, and helpful kitchen tips.',
      path: '/how-to-prepare',
    }),
  component: HowToPreparePage,
})

function HowToPreparePage() {
  const [selectedSlug, setSelectedSlug] = React.useState(products[0]?.slug ?? '')
  const { addItem } = useOrderBag()
  const activeProduct = products.find((p) => p.slug === selectedSlug) ?? products[0]
  const activePack = activeProduct?.packSizes[0]

  return (
    <>
      <PageHero
        eyebrow="Kitchen Guides"
        title="How to Prepare Every Powder"
        subtitle="Simple, practical ways to stir, whisk, brew, and cook with each Amrutha Nature Foods ingredient."
      />

      <section className="bg-cream surface-editorial py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          {/* Quick Jump Pills */}
          <div
            className="flex flex-wrap items-center justify-center gap-2 pb-10"
            role="tablist"
            aria-label="Choose a product guide"
          >
            {products.map((product) => {
              const active = product.slug === activeProduct?.slug
              return (
                <button
                  key={product.slug}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedSlug(product.slug)}
                  className={cn(
                    'rounded-full px-4 py-1.5 text-xs sm:text-sm font-medium border transition-all cursor-pointer',
                    active
                      ? 'border-forest bg-forest text-cream shadow-botanical'
                      : 'border-border-soft bg-white text-ink-muted hover:border-forest/45 hover:text-forest',
                  )}
                >
                  {product.shortName}
                </button>
              )
            })}
          </div>

          {activeProduct && (
            <Reveal key={activeProduct.slug}>
              <div className="mb-6 grid grid-cols-1 items-center gap-6 rounded-[var(--radius-lg)] border border-border-soft bg-white p-5 sm:p-6 shadow-botanical sm:grid-cols-12">
                <div className="mx-auto w-44 sm:mx-0 sm:w-auto sm:col-span-4 lg:col-span-3">
                  <div className="overflow-hidden rounded-2xl border border-border-soft">
                    <ProductImage
                      asset={activeProduct.image}
                      priority
                      className="aspect-square"
                      imgClassName="object-[50%_72%]"
                    />
                  </div>
                </div>
                <div className="sm:col-span-8 lg:col-span-9 space-y-3">
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-golden-dark">
                    {activeProduct.category}
                  </p>
                  <h2 className="font-serif text-3xl sm:text-4xl font-medium text-forest">
                    {activeProduct.name}
                  </h2>
                  <p className="text-sm sm:text-base leading-relaxed text-ink-muted max-w-2xl">
                    {activeProduct.description}
                  </p>
                  <div className="grid grid-cols-2 gap-2.5 pt-2 sm:max-w-md sm:gap-3">
                    <Button asChild variant="outline" size="sm" className="w-full h-10 px-3">
                      <Link to="/products/$slug" params={{ slug: activeProduct.slug }}>
                        <span>View Details</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </Button>
                    <Button
                      type="button"
                      variant="gold"
                      size="sm"
                      className="w-full h-10 px-3"
                      onClick={() => {
                        if (!activePack) return
                        addItem(
                          {
                            id: `${activeProduct.slug}::${activePack.label}`,
                            name: activeProduct.name,
                            packLabel: activePack.label,
                            unitPriceINR: activePack.priceINR,
                            imageUrl: activeProduct.image.url,
                            imageAlt: activeProduct.image.alt,
                            href: `/products/${activeProduct.slug}`,
                          },
                          1,
                          true,
                        )
                      }}
                    >
                      <ShoppingBag className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>Add to Bag</span>
                    </Button>
                  </div>
                </div>
              </div>

              <PreparationGuideView
                productName={activeProduct.name}
                guide={activeProduct.preparation}
              />
            </Reveal>
          )}
        </div>
      </section>
    </>
  )
}
