import * as React from 'react'
import { createFileRoute } from '@tanstack/react-router'
import {
  products,
  productCategories,
  goalTagOptions,
  type ProductCategory,
  type GoalTag,
} from '@/data/products'
import { pageHead } from '@/lib/seo'
import { PageHero } from '@/components/site/page-hero'
import { ProductCard } from '@/components/site/product-card'
import { Reveal } from '@/components/site/botanicals'
import { WhatsAppButton } from '@/components/site/whatsapp-button'
import { cn } from '@/lib/utils'

export const Route = createFileRoute('/products/')({
  head: () =>
    pageHead({
      title: 'Natural Food Powders — All 18 Products',
      description:
        'Browse all 18 Amrutha Nature Foods fruit, vegetable, leaf, flower, root, and ABC blend powders. Filter by category or everyday routine and order via WhatsApp.',
      path: '/products',
    }),
  component: ProductsPage,
})

function ProductsPage() {
  const [activeCategory, setActiveCategory] = React.useState<'All' | ProductCategory>('All')
  const [activeGoal, setActiveGoal] = React.useState<'All' | GoalTag>('All')

  const filtered = products.filter((item) => {
    const matchesCat = activeCategory === 'All' || item.category === activeCategory
    const matchesGoal = activeGoal === 'All' || item.goalTags.includes(activeGoal)
    return matchesCat && matchesGoal
  })

  return (
    <>
      <PageHero
        eyebrow="Our Products"
        title="Wholesome foods, made the traditional way"
        subtitle="Explore our range, see what goes into each product and order directly on WhatsApp."
      />

      <section className="bg-cream surface-editorial py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Filter Controls */}
          <div className="mb-8 space-y-4">
            {/* Category Filter */}
            <div
              className="flex flex-wrap items-center justify-center gap-2"
              role="tablist"
              aria-label="Filter products by category"
            >
              {(['All', ...productCategories] as const).map((category) => {
                const selected = activeCategory === category
                const count =
                  category === 'All'
                    ? products.length
                    : products.filter((p) => p.category === category).length
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveCategory(category)}
                    className={cn(
                      'inline-flex h-9 items-center justify-center whitespace-nowrap rounded-full px-4 text-xs sm:text-[13px] font-medium transition-all cursor-pointer border',
                      selected
                        ? 'border-forest bg-forest text-cream shadow-botanical'
                        : 'border-border-soft bg-white text-ink-muted hover:border-forest/40 hover:text-forest',
                    )}
                  >
                    {category}&nbsp;<span className="opacity-75">({count})</span>
                  </button>
                )
              })}
            </div>

            {/* Shop by Routine / Goal Filter */}
            <div className="border-t border-border-soft/60 pt-4 text-center">
              <p className="mb-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-ink-muted">
                Shop by Use
              </p>
              <div
                className="flex flex-wrap items-center justify-center gap-1.5"
                role="group"
                aria-label="Filter products by routine or lifestyle goal"
              >
                <button
                  type="button"
                  onClick={() => setActiveGoal('All')}
                  className={cn(
                    'inline-flex h-9 items-center justify-center whitespace-nowrap rounded-full px-3 text-xs font-medium border transition-colors cursor-pointer',
                    activeGoal === 'All'
                      ? 'border-golden bg-golden/25 text-deep-green'
                      : 'border-border-soft bg-white text-ink-muted hover:border-golden/60 hover:text-forest',
                  )}
                >
                  Any use
                </button>
                {goalTagOptions.map((goal) => {
                  const selected = activeGoal === goal
                  return (
                    <button
                      key={goal}
                      type="button"
                      onClick={() => setActiveGoal(selected ? 'All' : goal)}
                      className={cn(
                        'inline-flex h-9 items-center justify-center whitespace-nowrap rounded-full px-3 text-xs font-medium border transition-colors cursor-pointer',
                        selected
                          ? 'border-golden bg-golden/25 text-deep-green'
                          : 'border-border-soft bg-white text-ink-muted hover:border-golden/60 hover:text-forest',
                      )}
                    >
                      {goal}
                    </button>
                  )
                })}
              </div>
              <p className="mt-2.5 text-[11px] text-ink-muted">
                Culinary &amp; everyday routine tags only — our powders are wholesome foods, not
                medical treatments.
              </p>
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="rounded-[var(--radius-lg)] border border-border-soft bg-white p-10 text-center shadow-botanical">
              <p className="font-serif text-2xl text-forest">No matching products</p>
              <p className="mt-2 text-sm text-ink-muted">
                Try clearing one of the filters to browse all {products.length} natural powders.
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory('All')
                  setActiveGoal('All')
                }}
                className="mt-4 rounded-full border border-forest/30 px-5 py-2 text-sm font-medium text-forest hover:bg-forest/5 cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
              {filtered.map((product, index) =>
                index < 3 ? (
                  <ProductCard key={product.slug} product={product} priority />
                ) : (
                  <Reveal key={product.slug} delayMs={(index % 3) * 60}>
                    <ProductCard product={product} />
                  </Reveal>
                ),
              )}
            </div>
          )}

          <div className="mt-16 rounded-[var(--radius-lg)] border border-golden/35 bg-white p-8 text-center shadow-botanical">
            <h2 className="font-serif text-3xl font-medium text-forest">
              Looking for Custom Packs or Bulk Orders?
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-ink-muted">
              We welcome family combo packs, festive gifting hampers, and kitchen bulk enquiries.
              Reach out on WhatsApp and we&apos;ll help you put together the right selection.
            </p>
            <div className="mt-6">
              <WhatsAppButton
                label="Ask About Combo & Bulk Packs"
                customMessage="Namaste Amrutha Nature Foods! I would like to enquire about combo packs or bulk orders."
              />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
