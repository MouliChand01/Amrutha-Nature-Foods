import { createFileRoute } from '@tanstack/react-router'
import { siteConfig } from '@/data/site'
import { pageHead } from '@/lib/seo'
import { PageHero } from '@/components/site/page-hero'

export const Route = createFileRoute('/terms')({
  head: () =>
    pageHead({
      title: 'Terms of Use',
      description: `Terms of use for browsing and ordering products from ${siteConfig.name}.`,
      path: '/terms',
    }),
  component: TermsPage,
})

function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Terms of Use"
        subtitle="Last updated: December 2026"
      />

      <article className="bg-cream py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-8 rounded-[var(--radius-lg)] border border-border-soft bg-white p-8 sm:p-12 shadow-botanical text-sm sm:text-base leading-relaxed text-ink">
          <section className="space-y-3">
            <h2 className="font-serif text-3xl font-medium text-forest">1. Culinary Information Only</h2>
            <p className="text-ink-muted">
              Content on this website describes everyday culinary uses, origins, and traditional
              preparation methods for {siteConfig.name} food powders. Nothing on this site is
              intended as medical advice or a substitute for guidance from a qualified healthcare
              professional.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-3xl font-medium text-forest">2. Natural Variation</h2>
            <p className="text-ink-muted">
              Because our powders are single-ingredient products made from seasonal agricultural
              produce without artificial dyes, subtle variations in shade, aroma, and flavour may
              occur between batches.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-3xl font-medium text-forest">3. Orders &amp; Pricing</h2>
            <p className="text-ink-muted">
              Prices displayed on the website are indicative retail prices in INR and may change
              without prior notice. Final availability, shipping charges, and order confirmation are
              shared directly via WhatsApp or email before dispatch.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-3xl font-medium text-forest">4. Allergies &amp; Sensitivities</h2>
            <p className="text-ink-muted">
              Please review the ingredient listing on each product page carefully before use. If you
              have known food allergies or sensitivities, consult a qualified professional before
              introducing any new food ingredient.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-3xl font-medium text-forest">5. Intellectual Property</h2>
            <p className="text-ink-muted">
              The {siteConfig.name} name, logo, photography, video, and written content belong to{' '}
              {siteConfig.name} and may not be reproduced without written permission.
            </p>
          </section>
        </div>
      </article>
    </>
  )
}
