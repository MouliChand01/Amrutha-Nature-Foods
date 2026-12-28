import { createFileRoute, Link } from '@tanstack/react-router'
import { MessageSquarePlus } from 'lucide-react'
import { testimonials } from '@/data/testimonials'
import { pageHead } from '@/lib/seo'
import { PageHero } from '@/components/site/page-hero'
import { Testimonials } from '@/components/site/testimonials'
import { Button } from '@/components/ui/button'
import { WhatsAppButton } from '@/components/site/whatsapp-button'

export const Route = createFileRoute('/feedback')({
  head: () =>
    pageHead({
      title: 'Customer Feedback & Reviews',
      description:
        'Read what home cooks and families share about using Amrutha Nature Foods powders in everyday recipes.',
      path: '/feedback',
    }),
  component: FeedbackPage,
})

function FeedbackPage() {
  return (
    <>
      <PageHero
        eyebrow="Customer Stories"
        title="What our customers say"
        subtitle="Words from the families who have made our foods part of their table."
      />

      <section className="bg-cream surface-editorial py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Testimonials items={testimonials} />

          <div className="mt-16 rounded-[var(--radius-xl)] border border-golden/35 bg-white p-8 sm:p-12 text-center shadow-botanical">
            <MessageSquarePlus className="mx-auto h-10 w-10 text-forest" aria-hidden="true" />
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl font-medium text-forest">
              Have You Tried Our Powders?
            </h2>
            <p className="mx-auto mt-2.5 max-w-xl text-sm sm:text-base text-ink-muted">
              We love hearing how you use Amrutha Nature Foods in your recipes—from pink beetroot
              chapatis to morning amla drinks. Send us a note on WhatsApp or via our enquiry form.
            </p>
            <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3.5">
              <WhatsAppButton
                label="Share Feedback on WhatsApp"
                customMessage="Namaste Amrutha Nature Foods! I would like to share feedback about your products."
              />
              <Button asChild variant="outline">
                <Link to="/contact">Write Through Contact Form</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
