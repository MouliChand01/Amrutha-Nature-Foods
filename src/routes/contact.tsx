import { createFileRoute } from '@tanstack/react-router'
import { Clock, Facebook, Instagram, Mail, MapPin, Phone, Youtube } from 'lucide-react'
import { siteConfig } from '@/data/site'
import { pageHead } from '@/lib/seo'
import { PageHero } from '@/components/site/page-hero'
import { EnquiryForm } from '@/components/site/enquiry-form'
import { ShippingPolicyCard } from '@/components/site/high-priority-sections'
import { WhatsAppButton } from '@/components/site/whatsapp-button'
import { Reveal } from '@/components/site/botanicals'

export const Route = createFileRoute('/contact')({
  head: () =>
    pageHead({
      title: 'Contact Us & Order Enquiries',
      description:
        'Reach Amrutha Nature Foods by phone, email, WhatsApp, or our enquiry form for product questions, combo packs, and bulk orders.',
      path: '/contact',
    }),
  component: ContactPage,
})

function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Say Namaste"
        title="Contact Amrutha Nature Foods"
        subtitle="Have a question about our ingredients, pack sizes, gifting hampers, or orders? Write to us anytime."
      />

      <section className="bg-cream surface-editorial py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
            {/* Contact details column */}
            <Reveal className="lg:col-span-5 space-y-6">
              <div className="rounded-[var(--radius-lg)] surface-deep-botanical p-8 text-cream shadow-botanical-lg space-y-6">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-golden">
                    Direct Reach
                  </p>
                  <h2 className="mt-2 font-serif text-3xl font-medium text-cream">
                    We&apos;d Love to Hear From You
                  </h2>
                  <p className="mt-2 text-sm text-cream/82 leading-relaxed">
                    For the fastest order confirmation, send us a WhatsApp message with the products
                    and pack sizes you&apos;d like.
                  </p>
                </div>

                <ul className="space-y-4 text-sm">
                  <li className="flex items-start gap-3">
                    <Phone className="h-4 w-4 shrink-0 mt-1 text-golden" aria-hidden="true" />
                    <div>
                      <p className="text-xs uppercase tracking-wider text-cream/65">Phone</p>
                      <a
                        href={`tel:${siteConfig.phone.replace(/\s+/g, '')}`}
                        className="font-medium text-cream hover:text-golden transition-colors"
                      >
                        {siteConfig.phone}
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Mail className="h-4 w-4 shrink-0 mt-1 text-golden" aria-hidden="true" />
                    <div>
                      <p className="text-xs uppercase tracking-wider text-cream/65">Email</p>
                      <a
                        href={`mailto:${siteConfig.email}`}
                        className="font-medium text-cream hover:text-golden transition-colors break-all"
                      >
                        {siteConfig.email}
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <MapPin className="h-4 w-4 shrink-0 mt-1 text-golden" aria-hidden="true" />
                    <div>
                      <p className="text-xs uppercase tracking-wider text-cream/65">Location</p>
                      <p className="font-medium text-cream">{siteConfig.location}</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Clock className="h-4 w-4 shrink-0 mt-1 text-golden" aria-hidden="true" />
                    <div>
                      <p className="text-xs uppercase tracking-wider text-cream/65">Hours</p>
                      <p className="font-medium text-cream">{siteConfig.hours}</p>
                    </div>
                  </li>
                </ul>

                <WhatsAppButton
                  label="Chat on WhatsApp"
                  variant="gold"
                  size="lg"
                  className="w-full"
                />

                <div className="pt-2 border-t border-cream/15">
                  <p className="text-xs uppercase tracking-[0.2em] text-cream/65 mb-3">
                    Follow Us
                  </p>
                  <div className="flex items-center gap-3">
                    <a
                      href={siteConfig.socials.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Instagram"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-cream/25 text-cream/90 hover:border-golden hover:text-golden transition-colors"
                    >
                      <Instagram className="h-4 w-4" aria-hidden="true" />
                    </a>
                    <a
                      href={siteConfig.socials.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Facebook"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-cream/25 text-cream/90 hover:border-golden hover:text-golden transition-colors"
                    >
                      <Facebook className="h-4 w-4" aria-hidden="true" />
                    </a>
                    <a
                      href={siteConfig.socials.youtube}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="YouTube"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-cream/25 text-cream/90 hover:border-golden hover:text-golden transition-colors"
                    >
                      <Youtube className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Enquiry form column */}
            <Reveal className="lg:col-span-7" delayMs={100}>
              <div className="rounded-[var(--radius-lg)] border border-border-soft bg-white p-6 sm:p-10 shadow-botanical">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-golden-dark">
                  Send an Enquiry
                </p>
                <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-medium text-forest">
                  Write to Our Team
                </h2>
                <p className="mt-2 mb-8 text-sm text-ink-muted">
                  Share your details and message below. We typically reply within one business day.
                </p>
                <EnquiryForm />
              </div>
            </Reveal>
          </div>

          <Reveal delayMs={120}>
            <ShippingPolicyCard />
          </Reveal>
        </div>
      </section>
    </>
  )
}
