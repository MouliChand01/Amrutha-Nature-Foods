import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowRight, ChevronDown, Leaf, ShieldCheck, Sparkles, Sun } from 'lucide-react'
import { siteConfig } from '@/data/site'
import { getFeaturedProducts, products } from '@/data/products'
import { testimonials } from '@/data/testimonials'
import { pageHead } from '@/lib/seo'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ProductCard } from '@/components/site/product-card'
import { ProductImage } from '@/components/site/product-image'
import { Testimonials } from '@/components/site/testimonials'
import { FaqSection, faqJsonLd } from '@/components/site/faq-section'
import { NewsletterStrip } from '@/components/site/newsletter-strip'
import {
  ComboBundlesSection,
  ComparisonSection,
  HowToOrderSection,
} from '@/components/site/high-priority-sections'
import { WhatsAppButton } from '@/components/site/whatsapp-button'
import {
  BotanicalCorner,
  BotanicalDivider,
  BotanicalLeafBranch,
  Reveal,
} from '@/components/site/botanicals'

export const Route = createFileRoute('/')({
  head: () => {
    const baseHead = pageHead({
      title: `${siteConfig.name} — Pure Single-Ingredient Indian Food Powders`,
      description:
        "Nature's Goodness, in Every Spoon. Single-ingredient fruit, vegetable, leaf, herbal, flower and root powders, gently dehydrated in small batches to add colour and flavour to your food and drinks.",
      path: '/',
      jsonLd: faqJsonLd(),
    })
    return {
      ...baseHead,
      links: [
        ...baseHead.links,
        {
          rel: 'preload',
          as: 'video',
          href: siteConfig.heroVideo.url,
          type: 'video/mp4',
        },
      ],
    }
  },
  component: HomePage,
})

const pillars = [
  {
    icon: Leaf,
    title: 'Single-Ingredient Purity',
    body: 'Every pouch holds just one real fruit, vegetable, leaf, flower, or root—nothing hidden, nothing diluted.',
  },
  {
    icon: Sun,
    title: 'Gentle Dehydration',
    body: 'Slow, careful drying protects natural colour, delicate aroma, and authentic kitchen flavour.',
  },
  {
    icon: ShieldCheck,
    title: 'Zero Artificial Additives',
    body: 'Made without added sugar, salt, synthetic dyes, artificial flavourings, or chemical preservatives.',
  },
  {
    icon: Sparkles,
    title: 'Small-Batch Freshness',
    body: 'Packed thoughtfully in clean, small batches so every jar arrives aromatic and ready for your recipes.',
  },
]

function HomePage() {
  const featured = getFeaturedProducts()
  const showcaseSlice = [products[3], products[2], products[4]].filter(
    (p): p is NonNullable<typeof p> => Boolean(p),
  )

  return (
    <>
      {/* Hero Section with Background Video */}
      <section className="relative flex min-h-[560px] sm:min-h-[100svh] w-full items-center overflow-hidden bg-deep-green text-cream">
        <video
          key={siteConfig.heroVideo.url}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover object-[78%_center] md:object-center"
        >
          <source src={siteConfig.heroVideo.url} type="video/mp4" />
        </video>

        {/* Responsive forest overlay: balanced vertical scrim on mobile, directional left-to-right on desktop */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-deep-green/82 via-deep-green/70 to-deep-green/88 md:bg-gradient-to-r md:from-deep-green/88 md:via-deep-green/58 md:to-deep-green/18"
        />
        <div
          aria-hidden="true"
          className="hidden md:block absolute inset-0 bg-gradient-to-b from-deep-green/55 via-transparent to-deep-green/68"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-6 lg:px-8 pt-28 pb-16 sm:pt-28 sm:pb-24">
          <div className="max-w-xl lg:max-w-[36rem] text-left">
            <Badge
              variant="light"
              className="mb-4 sm:mb-6 px-3.5 py-1 sm:px-4 sm:py-1.5 text-[10px] sm:text-[11px] uppercase tracking-[0.2em]"
            >
              Rooted in Indian Tradition
            </Badge>

            <h1 className="font-serif text-[2.4rem] sm:text-5xl md:text-6xl lg:text-[4.25rem] font-medium leading-[1.08] tracking-tight text-cream">
              Nature&apos;s Goodness, in Every Spoon
            </h1>

            <p className="mt-4 sm:mt-6 max-w-lg text-sm sm:text-base lg:text-lg leading-relaxed text-cream/90">
              Single-ingredient fruit, vegetable, leaf, herbal, flower and root powders, gently
              dehydrated in small batches to add colour and flavour to your food and drinks.
            </p>

            <div className="mt-6 sm:mt-9 flex flex-row flex-wrap items-center justify-start gap-2.5 sm:gap-3.5">
              <Button
                asChild
                variant="gold"
                className="h-11 px-4 text-xs sm:h-12 sm:px-7 sm:text-base"
              >
                <Link to="/products">
                  <span>Explore Our Products</span>
                  <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outlineLight"
                className="h-11 px-4 text-xs sm:h-12 sm:px-7 sm:text-base"
              >
                <Link to="/about">Discover Our Story</Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <a
          href="#welcome"
          aria-label="Scroll to welcome section"
          className="scroll-indicator-pulse hidden sm:flex absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex-col items-center gap-1 text-cream/80 hover:text-golden transition-colors"
        >
          <span className="text-[10px] font-semibold uppercase tracking-[0.24em]">Scroll</span>
          <ChevronDown className="h-5 w-5" aria-hidden="true" />
        </a>
      </section>

      {/* Welcome Band */}
      <section
        id="welcome"
        className="relative overflow-hidden bg-cream surface-editorial py-20 sm:py-24"
      >
        <BotanicalCorner className="absolute -left-6 top-6 h-40 w-40 opacity-70 hidden md:block" />
        <BotanicalCorner className="absolute -right-6 bottom-6 h-40 w-40 rotate-180 opacity-70 hidden md:block" />

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-golden-dark">
              Welcome to Amrutha Nature Foods
            </p>
            <h2 className="mt-3 font-serif text-4xl sm:text-5xl font-medium text-forest leading-tight">
              Simple Ingredients, Honoured with Care
            </h2>
            <BotanicalDivider />
            <p className="text-base sm:text-lg leading-relaxed text-ink-muted">
              From vibrant ruby beetroot and royal-blue butterfly pea petals to aromatic South
              Indian curry leaves and tangy amla, our pantry brings real whole-food powders straight
              from seasonal harvests to your home—without shortcuts or artificial fillers.
            </p>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map((pillar, i) => {
              const Icon = pillar.icon
              return (
                <Reveal key={pillar.title} delayMs={i * 70}>
                  <div className="h-full rounded-[var(--radius-lg)] border border-border-soft bg-white p-6 shadow-botanical card-lift">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-forest/8 text-forest">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 font-serif text-2xl font-semibold text-forest">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted">{pillar.body}</p>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="bg-white py-20 sm:py-24 border-y border-border-soft/70">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-golden-dark">
                Our Collection
              </p>
              <h2 className="mt-2 font-serif text-4xl sm:text-5xl font-medium text-forest">
                Featured Natural Powders
              </h2>
              <p className="mt-2.5 max-w-xl text-base text-ink-muted">
                Choose a pack size and order directly on WhatsApp, or explore each ingredient&apos;s
                story and preparation guide.
              </p>
            </div>
            <Button asChild variant="outline">
              <Link to="/products">
                <span>View All {products.length} Products</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {featured.map((product, i) => (
              <Reveal key={product.slug} delayMs={(i % 3) * 80}>
                <ProductCard product={product} compact />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Curated Combo Packs */}
      <ComboBundlesSection />

      {/* 3-Step WhatsApp Ordering */}
      <HowToOrderSection />

      {/* Amrutha vs Regular Store Powders */}
      <ComparisonSection />

      {/* Nature's Power Teaser */}
      <section className="relative overflow-hidden surface-deep-botanical py-20 sm:py-24 text-cream">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-6 space-y-5">
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-golden">
                Nature&apos;s Power
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl font-medium leading-[1.1] text-cream">
                The Power of Nature in Every Ingredient
              </h2>
              <p className="text-base leading-relaxed text-cream/84 max-w-xl">
                Every colour in our collection comes straight from nature—never a bottle of dye.
                Explore where our fruits, vegetables, leaves, flowers, and roots come from and the
                gentle drying methods that keep their natural aroma alive.
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                {['Sun-Ripened Fruits', 'Shade-Dried Leaves', 'Hand-Picked Petals', 'Aromatic Roots'].map(
                  (chip) => (
                    <Badge key={chip} variant="light">
                      {chip}
                    </Badge>
                  ),
                )}
              </div>
              <div className="pt-4">
                <Button asChild variant="gold" size="lg">
                  <Link to="/natures-power">
                    <span>Explore Nature&apos;s Power</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
              </div>
            </Reveal>

            <Reveal className="lg:col-span-6" delayMs={120}>
              <div className="grid grid-cols-3 gap-3 sm:gap-4">
                {showcaseSlice.map((item, idx) => (
                  <Link
                    key={item.slug}
                    to="/products/$slug"
                    params={{ slug: item.slug }}
                    className={`group overflow-hidden rounded-[var(--radius-lg)] border border-cream/20 shadow-botanical-lg ${
                      idx === 1 ? 'translate-y-4 sm:translate-y-6' : ''
                    }`}
                  >
                    <ProductImage
                      asset={item.image}
                      imgClassName="group-hover:scale-105"
                    />
                  </Link>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Customer Feedback */}
      <section className="bg-cream surface-editorial py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-golden-dark">
              Customer Feedback
            </p>
            <h2 className="mt-2 font-serif text-4xl sm:text-5xl font-medium text-forest">
              Loved in Everyday Indian Kitchens
            </h2>
            <BotanicalDivider />
          </Reveal>

          <Testimonials
            items={testimonials.slice(0, 3)}
            className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3"
          />

          <div className="mt-10 text-center">
            <Button asChild variant="outline">
              <Link to="/feedback">
                <span>Read More Feedback</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <FaqSection />

      {/* Order Band */}
      <section className="relative overflow-hidden surface-order-band pt-16 pb-10 sm:pt-20 sm:pb-12 text-cream">
        <BotanicalLeafBranch className="pointer-events-none absolute -left-8 -top-6 h-[290px] w-[160px] sm:-left-6 sm:h-[340px] sm:w-[190px] text-golden/35" />

        <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <Reveal>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-[3.35rem] font-medium tracking-tight text-cream leading-[1.1]">
              Bring nature&apos;s goodness home
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-cream/85">
              Message us on WhatsApp to place your order, or send us an enquiry and we will get back
              to you.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
              <WhatsAppButton
                label="Order via WhatsApp"
                variant="gold"
                size="lg"
                className="w-full sm:w-auto"
              />
              <Button
                asChild
                variant="outlineLight"
                size="lg"
                className="w-full sm:w-auto border-cream/35 bg-transparent hover:bg-cream hover:text-deep-green"
              >
                <Link to="/contact">Send an Enquiry</Link>
              </Button>
            </div>
          </Reveal>
        </div>

        <NewsletterStrip />
      </section>
    </>
  )
}
