import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowRight, Compass, HeartHandshake, Leaf, Target } from 'lucide-react'
import { siteConfig } from '@/data/site'
import { pageHead } from '@/lib/seo'
import { PageHero } from '@/components/site/page-hero'
import { BotanicalDivider, Reveal } from '@/components/site/botanicals'
import { Button } from '@/components/ui/button'
import { WhatsAppButton } from '@/components/site/whatsapp-button'

export const Route = createFileRoute('/about')({
  head: () =>
    pageHead({
      title: 'About Us — Rooted in Nature, Inspired by Tradition',
      description:
        'Learn the story, mission, vision, quality commitment, and food philosophy behind Amrutha Nature Foods.',
      path: '/about',
    }),
  component: AboutPage,
})

const values = [
  {
    icon: Target,
    title: 'Our Mission',
    body: 'To make pure, single-ingredient Indian fruit, vegetable, leaf, flower, and root powders easy to enjoy in busy modern kitchens—with complete transparency about what goes into every pouch.',
  },
  {
    icon: Compass,
    title: 'Our Vision',
    body: 'A pantry in every home where real whole foods, natural hues, and time-honoured Indian ingredients replace synthetic colours, artificial flavours, and overly processed mixes.',
  },
  {
    icon: Leaf,
    title: 'Quality Commitment',
    body: 'Careful washing, hand sorting, gentle dehydration, small-batch milling, and airtight packing. No added sugar, salt, preservatives, starches, or flow agents—ever.',
  },
  {
    icon: HeartHandshake,
    title: 'Our Philosophy',
    body: 'Respect the harvest, keep processing minimal, and share food the way we prepare it for our own family—simple, honest, aromatic, and thoughtfully packed.',
  },
]

function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Story"
        title="Rooted in Nature, Inspired by Tradition."
        subtitle="Born from the warmth of traditional Indian homes, Amrutha Nature Foods celebrates real ingredients prepared with patience and honesty."
      />

      <section className="bg-cream surface-editorial py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-5 flex justify-center">
              <div className="relative flex flex-col items-center">
                <div className="h-64 w-64 sm:h-72 sm:w-72 overflow-hidden rounded-full ring-4 ring-golden/55 shadow-botanical-lg bg-deep-green">
                  <picture>
                    <source srcSet={siteConfig.logo.url} type="image/webp" />
                    <img
                      src={siteConfig.logo.fallbackUrl ?? siteConfig.logo.url}
                      alt={siteConfig.logo.alt}
                      width={siteConfig.logo.width}
                      height={siteConfig.logo.height}
                      className="h-full w-full object-cover"
                    />
                  </picture>
                </div>
                <p className="mt-5 font-serif text-xl italic text-forest text-center">
                  “Good food begins with pure, unhurried ingredients.”
                </p>
              </div>
            </Reveal>

            <Reveal className="lg:col-span-7 space-y-5" delayMs={100}>
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-golden-dark">
                How We Began
              </p>
              <h2 className="font-serif text-4xl font-medium text-forest leading-tight">
                From Family Courtyards to Everyday Kitchens
              </h2>
              <p className="text-base leading-relaxed text-ink">
                In traditional Indian homes, drying curry leaves in the shade, slicing ginger for
                sonth, and preserving seasonal gooseberries or rose petals was simply part of daily
                life. Amrutha Nature Foods carries that familiar care forward for today&apos;s pace.
              </p>
              <p className="text-base leading-relaxed text-ink-muted">
                Every powder in our range begins with a single real ingredient. We clean and sort
                carefully, dehydrate gently to preserve natural colour and fragrance, and mill in
                small batches—leaving out added sugars, synthetic dyes, fillers, and preservatives.
              </p>
              <p className="text-base leading-relaxed text-ink-muted">
                We make no exaggerated promises—just honest, aromatic kitchen ingredients you can
                see, smell, and enjoy in drinks, dals, breads, sweets, chutneys, and festive meals.
              </p>
            </Reveal>
          </div>

          <BotanicalDivider className="my-16" />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {values.map((item, i) => {
              const Icon = item.icon
              return (
                <Reveal key={item.title} delayMs={(i % 2) * 80}>
                  <div className="h-full rounded-[var(--radius-lg)] border border-border-soft bg-white p-8 shadow-botanical card-lift">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-forest/8 text-forest">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-5 font-serif text-3xl font-medium text-forest">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm sm:text-base leading-relaxed text-ink-muted">
                      {item.body}
                    </p>
                  </div>
                </Reveal>
              )
            })}
          </div>

          <div className="mt-16 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button asChild size="lg">
              <Link to="/products">
                <span>Explore Our Products</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
            <WhatsAppButton label="Talk to Us on WhatsApp" variant="gold" size="lg" />
          </div>
        </div>
      </section>
    </>
  )
}
