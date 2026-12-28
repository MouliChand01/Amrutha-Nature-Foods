import { createFileRoute } from '@tanstack/react-router'
import { siteConfig } from '@/data/site'
import { pageHead } from '@/lib/seo'
import { PageHero } from '@/components/site/page-hero'

export const Route = createFileRoute('/privacy')({
  head: () =>
    pageHead({
      title: 'Privacy Policy',
      description: `Read how ${siteConfig.name} handles enquiry details and protects visitor privacy.`,
      path: '/privacy',
    }),
  component: PrivacyPage,
})

function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        subtitle="Last updated: December 2026"
      />

      <article className="bg-cream py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-8 rounded-[var(--radius-lg)] border border-border-soft bg-white p-8 sm:p-12 shadow-botanical text-sm sm:text-base leading-relaxed text-ink">
          <section className="space-y-3">
            <h2 className="font-serif text-3xl font-medium text-forest">1. Information We Collect</h2>
            <p className="text-ink-muted">
              When you submit our contact enquiry form, we collect the details you voluntarily
              provide: your name, phone or WhatsApp number, optional email address, product of
              interest, and message. We do not require account sign-ups or store payment card
              details on this website.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-3xl font-medium text-forest">2. How We Use Your Details</h2>
            <p className="text-ink-muted">
              Your enquiry information is used solely to reply to your questions, share product
              availability, or coordinate orders you request. We never sell, rent, or trade personal
              information to third parties.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-3xl font-medium text-forest">3. Storage &amp; Access Control</h2>
            <p className="text-ink-muted">
              Submitted enquiries are stored securely in our backend database with access strictly
              restricted to the {siteConfig.name} team. Public visitors cannot view or read any
              submitted enquiry records.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-3xl font-medium text-forest">4. External Links &amp; WhatsApp</h2>
            <p className="text-ink-muted">
              Buttons linking to WhatsApp or social media platforms open external services governed
              by their own privacy policies.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-3xl font-medium text-forest">5. Contact for Privacy Questions</h2>
            <p className="text-ink-muted">
              To request deletion of your enquiry details or ask a question about this policy,
              please write to{' '}
              <a href={`mailto:${siteConfig.email}`} className="text-forest font-medium underline">
                {siteConfig.email}
              </a>
              .
            </p>
          </section>
        </div>
      </article>
    </>
  )
}
