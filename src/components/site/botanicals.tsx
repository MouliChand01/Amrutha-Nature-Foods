import * as React from 'react'
import { cn } from '@/lib/utils'

export function BotanicalSprig({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 40"
      fill="none"
      aria-hidden="true"
      className={cn('w-28 h-10 text-golden', className)}
    >
      <path
        d="M8 20C32 20 56 20 112 20"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
        opacity="0.7"
      />
      <path
        d="M60 20C54 10 44 7 38 11C44 16 52 19 60 20Z"
        stroke="currentColor"
        strokeWidth="1.1"
        fill="currentColor"
        fillOpacity="0.14"
      />
      <path
        d="M60 20C66 10 76 7 82 11C76 16 68 19 60 20Z"
        stroke="currentColor"
        strokeWidth="1.1"
        fill="currentColor"
        fillOpacity="0.14"
      />
      <path
        d="M60 20C54 30 44 33 38 29C44 24 52 21 60 20Z"
        stroke="currentColor"
        strokeWidth="1.1"
        fill="currentColor"
        fillOpacity="0.14"
      />
      <path
        d="M60 20C66 30 76 33 82 29C76 24 68 21 60 20Z"
        stroke="currentColor"
        strokeWidth="1.1"
        fill="currentColor"
        fillOpacity="0.14"
      />
      <circle cx="60" cy="20" r="2.2" fill="currentColor" />
    </svg>
  )
}

export function BotanicalCorner({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 180 180"
      fill="none"
      aria-hidden="true"
      className={cn('pointer-events-none select-none text-forest/10', className)}
    >
      <path
        d="M12 168C44 126 88 86 164 26"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M52 126C36 108 32 82 48 68C58 84 60 108 52 126Z"
        stroke="currentColor"
        strokeWidth="1.1"
      />
      <path
        d="M84 94C76 70 84 44 106 38C108 60 100 82 84 94Z"
        stroke="currentColor"
        strokeWidth="1.1"
      />
      <path
        d="M72 114C94 114 118 106 130 88C110 86 88 94 72 114Z"
        stroke="currentColor"
        strokeWidth="1.1"
      />
      <path
        d="M112 74C132 76 154 68 164 52C146 50 126 58 112 74Z"
        stroke="currentColor"
        strokeWidth="1.1"
      />
    </svg>
  )
}

export function BotanicalDivider({ className }: { className?: string }) {
  return (
    <div className={cn('flex items-center justify-center gap-4 my-6', className)} aria-hidden="true">
      <span className="h-px w-14 sm:w-24 bg-gradient-to-r from-transparent to-golden/60" />
      <BotanicalSprig className="w-20 h-7 text-golden" />
      <span className="h-px w-14 sm:w-24 bg-gradient-to-l from-transparent to-golden/60" />
    </div>
  )
}

export function BotanicalLeafBranch({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 180 340"
      fill="none"
      aria-hidden="true"
      className={cn('pointer-events-none select-none text-golden/35', className)}
    >
      {/* Central upright stem */}
      <path
        d="M84 332C82 252 84 148 92 14"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      {/* Left leaves (bottom to top) */}
      <path
        d="M83 272C52 268 24 244 20 218C48 218 74 236 83 272Z"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinejoin="round"
      />
      <path d="M83 272C60 250 40 236 22 220" stroke="currentColor" strokeWidth="0.7" opacity="0.65" />

      <path
        d="M84 222C50 216 18 190 14 162C46 164 74 184 84 222Z"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinejoin="round"
      />
      <path d="M84 222C58 198 38 182 16 164" stroke="currentColor" strokeWidth="0.7" opacity="0.65" />

      <path
        d="M86 170C52 164 22 138 18 110C48 112 76 132 86 170Z"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinejoin="round"
      />
      <path d="M86 170C60 146 40 130 20 112" stroke="currentColor" strokeWidth="0.7" opacity="0.65" />

      <path
        d="M88 118C56 112 28 88 26 60C54 62 78 82 88 118Z"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinejoin="round"
      />
      <path d="M88 118C64 94 46 78 28 62" stroke="currentColor" strokeWidth="0.7" opacity="0.65" />

      <path
        d="M90 66C66 60 44 38 44 12C66 16 84 36 90 66Z"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinejoin="round"
      />
      <path d="M90 66C74 44 58 28 45 14" stroke="currentColor" strokeWidth="0.7" opacity="0.65" />

      {/* Right leaves (bottom to top) */}
      <path
        d="M83 252C116 246 144 222 150 194C120 196 94 216 83 252Z"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinejoin="round"
      />
      <path d="M83 252C108 228 128 212 148 196" stroke="currentColor" strokeWidth="0.7" opacity="0.65" />

      <path
        d="M85 200C120 194 150 168 156 140C124 142 96 162 85 200Z"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinejoin="round"
      />
      <path d="M85 200C112 176 132 160 154 142" stroke="currentColor" strokeWidth="0.7" opacity="0.65" />

      <path
        d="M87 148C120 142 148 116 154 88C124 90 98 110 87 148Z"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinejoin="round"
      />
      <path d="M87 148C112 124 132 108 152 90" stroke="currentColor" strokeWidth="0.7" opacity="0.65" />

      <path
        d="M89 96C120 90 144 66 148 40C120 42 98 62 89 96Z"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinejoin="round"
      />
      <path d="M89 96C112 72 130 56 146 42" stroke="currentColor" strokeWidth="0.7" opacity="0.65" />

      <path
        d="M91 46C114 40 134 22 138 2C116 4 98 20 91 46Z"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinejoin="round"
      />
    </svg>
  )
}

interface RevealProps {
  children: React.ReactNode
  className?: string
  delayMs?: number
}

export function Reveal({ children, className, delayMs = 0 }: RevealProps) {
  const ref = React.useRef<HTMLDivElement | null>(null)
  const [visible, setVisible] = React.useState(false)

  React.useEffect(() => {
    const el = ref.current
    if (!el) return

    if (
      typeof window === 'undefined' ||
      typeof IntersectionObserver === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setVisible(true)
      return
    }

    const rect = el.getBoundingClientRect()
    if (rect.top < window.innerHeight * 1.05) {
      setVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true)
            observer.disconnect()
          }
        }
      },
      { threshold: 0.05, rootMargin: '0px 0px -10px 0px' },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      style={delayMs > 0 ? { transitionDelay: `${delayMs}ms` } : undefined}
      className={cn('reveal', visible && 'is-visible', className)}
    >
      {children}
    </div>
  )
}
