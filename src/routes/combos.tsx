import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowRight, Check, ShoppingBag } from 'lucide-react'
import { comboBundles } from '@/data/bundles'
import { pageHead } from '@/lib/seo'
import { formatINR } from '@/lib/utils'
import { PageHero } from '@/components/site/page-hero'
import { ProductImage } from '@/components/site/product-image'
import { useOrderBag } from '@/components/site/order-bag'
import { WhatsAppButton } from '@/components/site/whatsapp-button'
import { Reveal } from '@/components/site/botanicals'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

export const Route = createFileRoute('/combos')({
  head: () =>
    pageHead({
      title: 'Curated Combo Packs & Starter Bundles',
      description:
        'Explore Amrutha Nature Foods combo packs: Daily Glow Trio, Everyday Kitchen Pack, and Colourful Drinks Duo. Save on curated pairings and order in one WhatsApp message.',
      path: '/combos',
    }),
  component: CombosPage,
})

function CombosPage() {
  const { addItem } = useOrderBag()

  return (
    <>
      <PageHero
        eyebrow="Better Together"
        title="Curated Combo Packs"
        subtitle="Three thoughtful pairings from our pantry—bundled with savings and ready to order in one quick WhatsApp message."
      />

      <section className="bg-cream surface-editorial py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
            {comboBundles.map((bundle, idx) => {
              const savings = bundle.compareAtINR - bundle.priceINR
              const gridLayout =
                bundle.items.length === 3
                  ? 'grid-cols-3'
                  : bundle.items.length === 4
                    ? 'grid-cols-2 grid-rows-2'
                    : 'grid-cols-2'

              return (
                <Reveal key={bundle.id} delayMs={idx * 70} className="h-full">
                  <article className="flex h-full flex-col overflow-hidden rounded-[var(--radius-lg)] border border-border-soft bg-white shadow-botanical card-lift">
                    <div className={`relative grid h-48 sm:h-52 ${gridLayout} gap-1 bg-cream-soft p-1.5`}>
                      {bundle.items.map((item) => (
                        <Link
                          key={item.slug}
                          to="/products/$slug"
                          params={{ slug: item.slug }}
                          className="h-full w-full overflow-hidden rounded-xl"
                          aria-label={item.name}
                        >
                          <ProductImage
                            asset={item.image}
                            priority
                            className="h-full w-full aspect-auto"
                            imgClassName="object-[50%_72%] hover:scale-105"
                          />
                        </Link>
                      ))}
                      <div className="absolute left-3.5 top-3.5">
                        <Badge
                          variant="gold"
                          className="bg-cream/95 backdrop-blur-sm text-deep-green shadow-sm"
                        >
                          {bundle.tag}
                        </Badge>
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col p-6">
                      <div className="flex items-baseline justify-between gap-3">
                        <h2 className="font-serif text-3xl font-semibold text-forest leading-tight">
                          {bundle.name}
                        </h2>
                        <div className="text-right shrink-0">
                          <span className="text-xl font-semibold text-ink">
                            {formatINR(bundle.priceINR)}
                          </span>
                          <span className="ml-1.5 text-xs text-ink-muted line-through">
                            {formatINR(bundle.compareAtINR)}
                          </span>
                        </div>
                      </div>

                      <p className="mt-1.5 text-xs font-semibold text-forest/85">
                        {bundle.packLabel} · Save {formatINR(savings)}
                      </p>

                      <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                        {bundle.subtitle}
                      </p>

                      <div className="mt-4 border-t border-border-soft/70 pt-4">
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted mb-2">
                          What&apos;s Included
                        </p>
                        <ul className="space-y-1.5">
                          {bundle.items.map((item) => (
                            <li key={item.slug} className="flex items-center gap-2 text-sm text-ink">
                              <Check className="h-3.5 w-3.5 shrink-0 text-forest" aria-hidden="true" />
                              <Link
                                to="/products/$slug"
                                params={{ slug: item.slug }}
                                className="hover:text-forest hover:underline underline-offset-4 transition-colors"
                              >
                                {item.name}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-auto pt-6 space-y-2.5">
                        <Button
                          type="button"
                          variant="gold"
                          className="w-full"
                          onClick={() =>
                            addItem(
                              {
                                id: `combo::${bundle.id}`,
                                name: bundle.name,
                                packLabel: bundle.packLabel,
                                unitPriceINR: bundle.priceINR,
                                imageUrl: bundle.items[0]?.image.url ?? '/media/brand/amrutha-logo.webp',
                                imageAlt: bundle.name,
                                href: '/combos',
                              },
                              1,
                              true,
                            )
                          }
                        >
                          <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
                          <span>Add Combo to Bag</span>
                        </Button>
                        <WhatsAppButton
                          label="Quick Order via WhatsApp"
                          customMessage={`Namaste Amrutha Nature Foods! I would like to order the *${bundle.name}* (${bundle.packLabel} — ${formatINR(bundle.priceINR)}). Please share availability and delivery details.`}
                          variant="outline"
                          size="sm"
                          className="w-full"
                        />
                      </div>
                    </div>
                  </article>
                </Reveal>
              )
            })}
          </div>

          <div className="mt-14 rounded-[var(--radius-lg)] border border-golden/35 bg-white p-8 text-center shadow-botanical">
            <h2 className="font-serif text-3xl font-medium text-forest">
              Want to Build Your Own Custom Combo?
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-ink-muted">
              Mix any powders from our 18-product pantry for family packs or festive gift hampers.
              Message us on WhatsApp and we&apos;ll prepare a custom quote.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
              <WhatsAppButton
                label="Build a Custom Combo"
                customMessage="Namaste Amrutha Nature Foods! I would like to build a custom combo pack."
              />
              <Button asChild variant="outline">
                <Link to="/products">
                  <span>Browse All 18 Products</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
