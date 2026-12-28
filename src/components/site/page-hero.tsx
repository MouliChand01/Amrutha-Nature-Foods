import { BotanicalLeafBranch } from './botanicals'
import { cn } from '@/lib/utils'

interface PageHeroProps {
  eyebrow?: string
  title: string
  subtitle?: string
  className?: string
  children?: React.ReactNode
}

export function PageHero({ eyebrow, title, subtitle, className, children }: PageHeroProps) {
  return (
    <section
      className={cn(
        'relative overflow-hidden surface-order-band pt-32 pb-16 sm:pt-36 sm:pb-20 text-cream',
        className,
      )}
    >
      {/* Delicate golden botanical leaf branch along the right edge */}
      <BotanicalLeafBranch className="pointer-events-none absolute -right-10 top-10 h-[210px] w-[120px] opacity-45 sm:opacity-100 sm:-right-3 sm:top-14 sm:h-[300px] sm:w-[170px] text-golden/35 -scale-x-100" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-left">
        <div className="max-w-2xl lg:max-w-3xl">
          {eyebrow && (
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-golden">
              {eyebrow}
            </p>
          )}
          <h1 className="mt-3 font-serif text-4xl sm:text-5xl lg:text-[3.75rem] font-medium leading-[1.08] tracking-tight text-cream">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-cream/85">
              {subtitle}
            </p>
          )}
          {children && <div className="mt-7">{children}</div>}
        </div>
      </div>
    </section>
  )
}
