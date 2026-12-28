import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowRight, Droplets, Flower2, Leaf, Sun } from 'lucide-react'
import { products } from '@/data/products'
import { pageHead } from '@/lib/seo'
import { PageHero } from '@/components/site/page-hero'
import { ProductImage } from '@/components/site/product-image'
import { BotanicalDivider, Reveal } from '@/components/site/botanicals'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

export const Route = createFileRoute('/natures-power')({
  head: () =>
    pageHead({
      title: "The Power of Nature in Every Ingredient",
      description:
        'Discover the origins, gentle drying craft, and everyday culinary traditions behind every single-ingredient powder from Amrutha Nature Foods.',
      path: '/natures-power',
    }),
  component: NaturesPowerPage,
})

const methods = [
  {
    icon: Leaf,
    title: 'Careful Selection',
    text: 'We pick ripe seasonal fruits, tender leaves, vibrant roots, and fragrant petals—sorted by hand before washing.',
  },
  {
    icon: Droplets,
    title: 'Clean Preparation',
    text: 'Every ingredient is rinsed thoroughly in clean water, trimmed or deseeded carefully, and sliced thin for even drying.',
  },
  {
    icon: Sun,
    title: 'Gentle Drying',
    text: 'Leafy herbs and petals are shade-dried to guard delicate green and floral hues; fruits and vegetables are slowly dehydrated at low heat.',
  },
  {
    icon: Flower2,
    title: 'Fine Small-Batch Milling',
    text: 'Ground in small lots without starches, salt, sugar, or artificial flow agents so aroma stays vivid inside every sealed pouch.',
  },
]

function NaturesPowerPage() {
  return (
    <>
      <PageHero
        eyebrow="Origins & Craft"
        title="The Power of Nature in Every Ingredient"
        subtitle="Good food begins with good ingredients. Here is what goes into ours, and why traditional food practices still matter."
      />

      {/* Traditional Methods */}
      <section className="bg-cream surface-editorial py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-golden-dark">
              Our Craft
            </p>
            <h2 className="mt-2 font-serif text-4xl sm:text-5xl font-medium text-forest">
              Traditional Methods, Thoughtfully Kept
            </h2>
            <BotanicalDivider />
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {methods.map((method, i) => {
              const Icon = method.icon
              return (
                <Reveal key={method.title} delayMs={i * 70}>
                  <div className="h-full rounded-[var(--radius-lg)] border border-border-soft bg-white p-6 shadow-botanical card-lift">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-forest text-golden">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 font-serif text-2xl font-semibold text-forest">
                      {method.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted">{method.text}</p>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* Ingredient Highlights */}
      <section className="bg-white py-16 sm:py-24 border-y border-border-soft/70">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-2xl text-center mb-14">
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-golden-dark">
              Ingredient Library
            </p>
            <h2 className="mt-2 font-serif text-4xl sm:text-5xl font-medium text-forest">
              Every Colour Straight from the Earth
            </h2>
            <p className="mt-3 text-base text-ink-muted">
              Explore the origins and drying approach behind all {products.length} ingredients in our
              pantry.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2">
            {products.map((product, index) => (
              <Reveal key={product.slug} delayMs={(index % 2) * 60} className="h-full">
                <article className="flex h-full flex-row items-center gap-3.5 sm:gap-4 overflow-hidden rounded-[var(--radius-lg)] border border-border-soft bg-cream/55 p-3 sm:p-4 shadow-botanical card-lift">
                  <Link
                    to="/products/$slug"
                    params={{ slug: product.slug }}
                    className="h-24 w-24 sm:h-36 sm:w-36 shrink-0 overflow-hidden rounded-xl sm:rounded-2xl border border-border-soft bg-cream-soft"
                  >
                    <ProductImage
                      asset={product.image}
                      className="h-full w-full aspect-square"
                      imgClassName="object-[50%_72%]"
                    />
                  </Link>
                  <div className="flex min-w-0 flex-1 flex-col justify-between space-y-1 sm:space-y-1.5">
                    <div>
                      <div className="flex items-center gap-2">
                        <span
                          aria-hidden="true"
                          className="h-2 w-2 sm:h-2.5 sm:w-2.5 rounded-full border border-black/10 shrink-0"
                          style={{ backgroundColor: product.colourAccent }}
                        />
                        <Badge variant="outline" className="px-2 py-0.5 text-[10px] sm:px-2.5 sm:text-[11px]">
                          {product.category}
                        </Badge>
                      </div>
                      <h3 className="mt-1 sm:mt-1.5 font-serif text-xl sm:text-[1.45rem] font-semibold text-forest leading-tight truncate">
                        <Link
                          to="/products/$slug"
                          params={{ slug: product.slug }}
                          className="hover:underline underline-offset-4"
                        >
                          {product.name}
                        </Link>
                      </h3>
                      <p className="mt-0.5 sm:mt-1 text-xs sm:text-sm text-ink-muted leading-snug line-clamp-2">
                        <span className="font-semibold text-forest">Origin:</span>{' '}
                        {product.originNote}
                      </p>
                      <p className="mt-0.5 sm:mt-1 hidden sm:block text-sm text-ink-muted leading-snug line-clamp-2">
                        <span className="font-semibold text-forest">Method:</span>{' '}
                        {product.traditionalMethod}
                      </p>
                    </div>
                    <div className="pt-0.5 sm:pt-1">
                      <Link
                        to="/products/$slug"
                        params={{ slug: product.slug }}
                        className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-forest hover:text-golden-dark transition-colors"
                      >
                        Explore {product.shortName}
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <div className="mt-16 text-center">
            <Button asChild size="lg">
              <Link to="/products">
                <span>Browse the Full Collection</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
