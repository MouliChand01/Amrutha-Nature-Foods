import { Star, Quote } from 'lucide-react'
import type { Testimonial } from '@/data/testimonials'
import { Reveal } from './botanicals'

interface TestimonialsProps {
  items: Testimonial[]
  className?: string
}

export function Testimonials({ items, className }: TestimonialsProps) {
  return (
    <div className={className ?? 'grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3'}>
      {items.map((review, index) => (
        <Reveal key={review.id} delayMs={(index % 3) * 80}>
          <article className="flex h-full flex-col justify-between rounded-[var(--radius-lg)] border border-border-soft bg-white p-6 shadow-botanical card-lift">
            <div>
              <div className="flex items-center justify-between gap-2">
                <div
                  className="flex items-center gap-1"
                  aria-label={`Rated ${review.rating} out of 5 stars`}
                >
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={
                        i < review.rating
                          ? 'h-4 w-4 fill-golden text-golden'
                          : 'h-4 w-4 text-border-soft'
                      }
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <Quote className="h-5 w-5 text-golden/55" aria-hidden="true" />
              </div>

              <p className="mt-4 text-sm leading-relaxed text-ink">“{review.text}”</p>
            </div>

            <footer className="mt-5 pt-4 border-t border-border-soft/75 flex items-center justify-between gap-2">
              <div>
                <p className="font-serif text-lg font-semibold text-forest leading-tight">
                  {review.name}
                </p>
                <p className="text-xs text-ink-muted">{review.city}</p>
              </div>
              <span className="rounded-full bg-cream-soft px-3 py-1 text-[11px] font-medium text-forest">
                {review.product}
              </span>
            </footer>
          </article>
        </Reveal>
      ))}
    </div>
  )
}
