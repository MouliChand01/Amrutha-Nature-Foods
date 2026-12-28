import { siteConfig } from '@/data/site'
import { cn } from '@/lib/utils'

interface LogoProps {
  size?: 'sm' | 'md' | 'lg'
  showWordmark?: boolean
  inverted?: boolean
  className?: string
}

const sizeMap = {
  sm: 'h-10 w-10',
  md: 'h-12 w-12',
  lg: 'h-16 w-16',
}

export function Logo({ size = 'md', showWordmark = true, inverted = false, className }: LogoProps) {
  return (
    <div className={cn('inline-flex items-center gap-3', className)}>
      <div
        className={cn(
          'relative shrink-0 overflow-hidden rounded-full ring-2 transition-transform duration-300',
          inverted ? 'ring-golden/70' : 'ring-golden/60',
          sizeMap[size],
        )}
      >
        <picture>
          <source srcSet={siteConfig.logo.url} type="image/webp" />
          <img
            src={siteConfig.logo.fallbackUrl ?? siteConfig.logo.url}
            alt={siteConfig.logo.alt}
            width={siteConfig.logo.width}
            height={siteConfig.logo.height}
            loading="eager"
            decoding="async"
            className="h-full w-full object-cover"
          />
        </picture>
      </div>
      {showWordmark && (
        <div className="flex flex-col leading-tight">
          <span
            className={cn(
              'font-serif text-lg sm:text-xl font-semibold tracking-wide',
              inverted ? 'text-cream' : 'text-forest',
            )}
          >
            Amrutha
          </span>
          <span
            className={cn(
              'text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.22em]',
              inverted ? 'text-golden' : 'text-ink-muted',
            )}
          >
            Nature Foods
          </span>
        </div>
      )}
    </div>
  )
}
