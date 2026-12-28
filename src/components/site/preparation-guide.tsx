import { Clock, Users, Sparkles, UtensilsCrossed, Lightbulb } from 'lucide-react'
import type { PreparationGuide } from '@/data/products'
import { cn } from '@/lib/utils'

interface PreparationGuideViewProps {
  productName: string
  guide: PreparationGuide
  className?: string
}

export function PreparationGuideView({
  productName,
  guide,
  className,
}: PreparationGuideViewProps) {
  return (
    <div
      className={cn(
        'rounded-[var(--radius-lg)] border border-border-soft bg-white p-6 sm:p-8 shadow-botanical',
        className,
      )}
    >
      <div className="flex flex-wrap items-center gap-3 pb-5 border-b border-border-soft/80">
        <span className="inline-flex items-center gap-2 rounded-full bg-cream-soft px-3.5 py-1.5 text-xs font-semibold text-forest">
          <Clock className="h-3.5 w-3.5 text-golden-dark" aria-hidden="true" />
          Prep time: {guide.prepTime}
        </span>
        <span className="inline-flex items-center gap-2 rounded-full bg-cream-soft px-3.5 py-1.5 text-xs font-semibold text-forest">
          <Users className="h-3.5 w-3.5 text-golden-dark" aria-hidden="true" />
          Servings: {guide.servings}
        </span>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-8 md:grid-cols-12">
        <div className="md:col-span-5">
          <h3 className="flex items-center gap-2 font-serif text-2xl font-semibold text-forest">
            <UtensilsCrossed className="h-4 w-4 text-golden-dark" aria-hidden="true" />
            What You Need
          </h3>
          <ul className="mt-3.5 space-y-2.5 text-sm text-ink">
            {guide.whatYouNeed.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-golden"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-7">
          <h3 className="font-serif text-2xl font-semibold text-forest">
            How to Prepare {productName}
          </h3>
          <ol className="mt-3.5 space-y-3.5">
            {guide.steps.map((step, index) => (
              <li key={step} className="flex items-start gap-3.5">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-forest text-xs font-semibold text-cream">
                  {index + 1}
                </span>
                <p className="pt-0.5 text-sm leading-relaxed text-ink">{step}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <div className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="rounded-2xl bg-cream p-5 border border-golden/30">
          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-forest">
            <Sparkles className="h-3.5 w-3.5 text-golden-dark" aria-hidden="true" />
            Serving Suggestion
          </p>
          <p className="mt-2 text-sm leading-relaxed text-ink">{guide.servingSuggestion}</p>
        </div>

        <div className="rounded-2xl bg-forest/[0.04] p-5 border border-forest/12">
          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-forest">
            <Lightbulb className="h-3.5 w-3.5 text-golden-dark" aria-hidden="true" />
            Helpful Kitchen Tips
          </p>
          <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-ink">
            {guide.tips.map((tip) => (
              <li key={tip}>• {tip}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
