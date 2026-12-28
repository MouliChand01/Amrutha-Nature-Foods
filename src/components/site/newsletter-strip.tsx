import * as React from 'react'
import { CheckCircle2 } from 'lucide-react'
import { z } from 'zod'
import { Button } from '@/components/ui/button'

const emailSchema = z.string().trim().email('Please enter a valid email address.')
const STORAGE_KEY = 'amrutha-newsletter-subscribers-v1'

export function NewsletterStrip() {
  const [email, setEmail] = React.useState('')
  const [error, setError] = React.useState<string | null>(null)
  const [subscribed, setSubscribed] = React.useState(false)

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const parsed = emailSchema.safeParse(email)
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? 'Please enter a valid email address.')
      return
    }

    const clean = parsed.data.toLowerCase()
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY)
      const list = raw ? (JSON.parse(raw) as string[]) : []
      if (!list.includes(clean)) {
        list.push(clean)
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(list))
      }
    } catch {
      // Ignore storage access errors in private browsing
    }

    setError(null)
    setEmail('')
    setSubscribed(true)
  }

  return (
    <div className="relative z-10 mx-auto mt-14 max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="border-t border-cream/18 pt-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
          <h3 className="font-serif text-2xl sm:text-[1.75rem] font-medium tracking-tight text-cream whitespace-nowrap shrink-0">
            Sign Up To Get Updates
          </h3>

          {subscribed ? (
            <div
              role="status"
              className="flex flex-1 items-center gap-2.5 rounded-full border border-golden/45 bg-golden/15 px-5 py-3 text-sm text-cream lg:max-w-2xl"
            >
              <CheckCircle2 className="h-4 w-4 shrink-0 text-golden" aria-hidden="true" />
              <span>Thank you! You&apos;re subscribed for seasonal launches and recipe ideas.</span>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="flex w-full flex-col gap-3 sm:flex-row sm:items-center lg:max-w-3xl"
            >
              <div className="flex-1">
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  placeholder="Enter Your Email Address..."
                  autoComplete="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value)
                    if (error) setError(null)
                  }}
                  aria-invalid={Boolean(error)}
                  className="h-12 w-full rounded-full border border-cream/22 bg-white/10 px-6 text-sm text-cream placeholder:text-cream/62 backdrop-blur-xs transition-colors focus:border-golden focus:outline-none focus:ring-2 focus:ring-golden/35"
                />
                {error && (
                  <p className="mt-1.5 pl-4 text-xs text-golden">{error}</p>
                )}
              </div>

              <Button
                type="submit"
                variant="gold"
                size="lg"
                className="h-12 shrink-0 px-8 font-semibold text-deep-green sm:self-start"
              >
                Subscribe
              </Button>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
