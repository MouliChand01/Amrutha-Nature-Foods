import * as React from 'react'
import { Link } from '@tanstack/react-router'
import { Minus, Plus } from 'lucide-react'
import { Reveal } from './botanicals'
import { cn } from '@/lib/utils'

export interface FaqItem {
  id: string
  question: string
  answer: string
  link?: {
    label: string
    to: '/products' | '/how-to-prepare' | '/contact'
  }
}

export const homeFaqs: FaqItem[] = [
  {
    id: 'uses',
    question: 'What are the uses, and how many ways can I use these powders?',
    answer:
      'Stir into warm or chilled water, milk, smoothies, buttermilk, or herbal teas; mix into dosa batter, chapati dough, pancakes, and bakes; season dals, soups, rasam, and curries; or use rose petal and neem leaf powders in traditional DIY external skincare packs.',
    link: {
      label: 'Explore preparation guides',
      to: '/how-to-prepare',
    },
  },
  {
    id: 'shelf-life',
    question: 'What is the shelf life and how should I store them?',
    answer:
      'Most vegetable, leaf, flower, and root powders keep for 12 months from packing, while delicate fruit and blended powders (Apple, Banana, ABC Apple, and Mixed Fruits) are best within 10 months. Store tightly sealed in a cool, dry place and always use a dry spoon.',
  },
  {
    id: 'additives',
    question: 'Do you add artificial colour, sugar, or preservatives?',
    answer:
      'No. Every powder is crafted solely from real fruits, vegetables, leaves, flowers, or roots with zero added sugar, salt, synthetic dyes, artificial flavourings, or preservatives.',
  },
  {
    id: 'safety',
    question: 'Are they suitable for children, pregnancy, or medical conditions?',
    answer:
      'Our powders are wholesome kitchen foods meant for a balanced diet—not medicines or treatments. For infants, pregnancy, nursing, allergies, or herbs like Ashwagandha and Neem, please consult a qualified doctor or paediatrician before use.',
  },
  {
    id: 'packs-prices',
    question: 'What are the pack sizes and prices?',
    answer:
      'Most powders come in 100 g, 250 g, and 500 g packs (Butterfly Pea starts at 50 g, 100 g, and 250 g). Prices range from ₹165 for 100 g Neem Leaf Powder to ₹1,080 for 500 g Mixed Fruits Powder.',
    link: {
      label: 'Browse all 18 products',
      to: '/products',
    },
  },
  {
    id: 'ordering',
    question: 'How does ordering and delivery work?',
    answer:
      'Click "Order via WhatsApp" on any product to message us directly at +91 9640208444, or use our Contact form. We confirm availability, delivery charges, and payment details on WhatsApp before dispatch across India.',
    link: {
      label: 'Contact our team',
      to: '/contact',
    },
  },
]

export function faqJsonLd(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: homeFaqs.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  }
}

export function FaqSection() {
  const [openId, setOpenId] = React.useState<string | null>(homeFaqs[0]?.id ?? null)

  function handleToggle(id: string) {
    setOpenId((current) => (current === id ? null : id))
  }

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="bg-white py-14 sm:py-20 border-t border-border-soft/70"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="rounded-[var(--radius-xl)] bg-cream/65 px-6 py-10 sm:px-10 sm:py-12 lg:px-14 lg:py-14 border border-border-soft/70">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12 items-start">
              {/* Left editorial heading */}
              <div className="lg:col-span-4 lg:pt-2">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-golden-dark mb-2.5">
                  Frequently Asked Questions
                </p>
                <h2
                  id="faq-heading"
                  className="font-serif text-5xl sm:text-6xl font-medium leading-[1.02] tracking-tight text-forest"
                >
                  Good to
                  <br />
                  know
                </h2>
              </div>

              {/* Right minimalist hairline accordion */}
              <div className="lg:col-span-8 divide-y divide-forest/15 border-b border-forest/15">
                {homeFaqs.map((item) => {
                  const isOpen = openId === item.id
                  const panelId = `faq-panel-${item.id}`
                  const triggerId = `faq-trigger-${item.id}`

                  return (
                    <div key={item.id}>
                      <button
                        id={triggerId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => handleToggle(item.id)}
                        className="group flex w-full cursor-pointer items-center justify-between gap-6 py-5 text-left transition-colors"
                      >
                        <span
                          className={cn(
                            'text-base sm:text-[17px] font-medium leading-snug transition-colors',
                            isOpen ? 'text-deep-green' : 'text-ink group-hover:text-forest',
                          )}
                        >
                          {item.question}
                        </span>
                        <span
                          aria-hidden="true"
                          className="shrink-0 text-ink-muted transition-colors group-hover:text-forest"
                        >
                          {isOpen ? (
                            <Minus className="h-4 w-4 stroke-[1.75]" />
                          ) : (
                            <Plus className="h-4 w-4 stroke-[1.75]" />
                          )}
                        </span>
                      </button>

                      {isOpen && (
                        <div
                          id={panelId}
                          role="region"
                          aria-labelledby={triggerId}
                          className="pb-5 pr-8"
                        >
                          <p className="text-sm leading-relaxed text-ink-muted">{item.answer}</p>
                          {item.link && (
                            <Link
                              to={item.link.to}
                              className="mt-2.5 inline-flex items-center text-xs font-semibold text-forest underline-offset-4 hover:underline"
                            >
                              {item.link.label} →
                            </Link>
                          )}
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
