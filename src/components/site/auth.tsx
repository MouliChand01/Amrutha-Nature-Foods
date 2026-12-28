import * as React from 'react'
import * as Dialog from '@radix-ui/react-dialog'
import { Link } from '@tanstack/react-router'
import {
  Check,
  Clock,
  Leaf,
  LogIn,
  LogOut,
  MessageCircle,
  Package,
  Pencil,
  Sparkles,
  User,
  X,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Logo } from './logo'
import { BotanicalLeafBranch } from './botanicals'
import { cn } from '@/lib/utils'

export interface AuthUser {
  name: string
  contact: string // e.g. "+91 9876543210"
  signedInAt: string
}

export interface OrderRecordItem {
  id: string
  name: string
  packLabel: string
  quantity: number
  unitPriceINR: number
  imageUrl: string
  imageAlt: string
  href: string
}

export interface OrderRecord {
  id: string
  createdAt: string
  status: 'Sent on WhatsApp'
  subtotalINR: number
  items: OrderRecordItem[]
}

const USER_STORAGE_KEY = 'amrutha-auth-user-v1'
const ORDERS_STORAGE_KEY = 'amrutha-orders-v1'
const PREVIEW_OTP = '1234'

const promoSlides = [
  {
    icon: Leaf,
    title: 'Pure Single-Ingredient Powders',
    subtitle: 'Zero added sugar, colours, or preservatives',
  },
  {
    icon: MessageCircle,
    title: 'One-Tap WhatsApp Reordering',
    subtitle: 'Save orders & view history anytime in My Orders',
  },
  {
    icon: Sparkles,
    title: 'Small-Batch Indian Craft',
    subtitle: 'Gently dried fruits, leaves, flowers & roots',
  },
] as const

interface AuthContextValue {
  user: AuthUser | null
  orders: OrderRecord[]
  signInOpen: boolean
  setSignInOpen: (open: boolean) => void
  signIn: (name: string, contact: string) => void
  signOut: () => void
  recordOrder: (items: OrderRecordItem[], subtotalINR: number) => OrderRecord | null
}

const AuthContext = React.createContext<AuthContextValue | null>(null)

function normalizeContact(value: string): string {
  return value.trim().toLowerCase().replace(/[\s()-]+/g, '')
}

function readAllOrders(): Record<string, OrderRecord[]> {
  try {
    const raw = window.localStorage.getItem(ORDERS_STORAGE_KEY)
    if (!raw) return {}
    const parsed = JSON.parse(raw) as unknown
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
      return parsed as Record<string, OrderRecord[]>
    }
  } catch {
    // Ignore storage read errors
  }
  return {}
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = React.useState<AuthUser | null>(null)
  const [orders, setOrders] = React.useState<OrderRecord[]>([])
  const [signInOpen, setSignInOpen] = React.useState(false)

  // Hydrate saved user & their orders on client mount
  React.useEffect(() => {
    try {
      const raw = window.localStorage.getItem(USER_STORAGE_KEY)
      if (!raw) return
      const parsed = JSON.parse(raw) as Partial<AuthUser>
      if (parsed && typeof parsed.name === 'string' && typeof parsed.contact === 'string') {
        const nextUser: AuthUser = {
          name: parsed.name,
          contact: parsed.contact,
          signedInAt:
            typeof parsed.signedInAt === 'string' ? parsed.signedInAt : new Date().toISOString(),
        }
        setUser(nextUser)
        const store = readAllOrders()
        setOrders(store[normalizeContact(nextUser.contact)] ?? [])
      }
    } catch {
      // Ignore storage errors
    }
  }, [])

  const signIn = React.useCallback((name: string, contact: string) => {
    const nextUser: AuthUser = {
      name: name.trim(),
      contact: contact.trim(),
      signedInAt: new Date().toISOString(),
    }
    setUser(nextUser)
    try {
      window.localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(nextUser))
    } catch {
      // Ignore storage errors
    }
    const store = readAllOrders()
    setOrders(store[normalizeContact(nextUser.contact)] ?? [])
    setSignInOpen(false)
  }, [])

  const signOut = React.useCallback(() => {
    setUser(null)
    setOrders([])
    try {
      window.localStorage.removeItem(USER_STORAGE_KEY)
    } catch {
      // Ignore storage errors
    }
  }, [])

  const recordOrder = React.useCallback(
    (items: OrderRecordItem[], subtotalINR: number): OrderRecord | null => {
      if (!user || items.length === 0) return null
      const order: OrderRecord = {
        id: `ANF-${Date.now().toString(36).toUpperCase().slice(-6)}`,
        createdAt: new Date().toISOString(),
        status: 'Sent on WhatsApp',
        subtotalINR,
        items,
      }
      const key = normalizeContact(user.contact)
      const store = readAllOrders()
      const nextList = [order, ...(store[key] ?? [])].slice(0, 30)
      store[key] = nextList
      setOrders(nextList)
      try {
        window.localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(store))
      } catch {
        // Ignore storage errors
      }
      return order
    },
    [user],
  )

  const value = React.useMemo<AuthContextValue>(
    () => ({ user, orders, signInOpen, setSignInOpen, signIn, signOut, recordOrder }),
    [user, orders, signInOpen, signIn, signOut, recordOrder],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth(): AuthContextValue {
  const ctx = React.useContext(AuthContext)
  if (!ctx) {
    throw new Error('useAuth must be used inside <AuthProvider>.')
  }
  return ctx
}

function GoogleMark() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      />
    </svg>
  )
}

export function SignInDialog() {
  const { signInOpen, setSignInOpen, signIn } = useAuth()
  const [step, setStep] = React.useState<'phone' | 'otp' | 'google'>('phone')
  const [name, setName] = React.useState('')
  const [mobile, setMobile] = React.useState('')
  const [gmail, setGmail] = React.useState('')
  const [agreed, setAgreed] = React.useState(true)
  const [otp, setOtp] = React.useState<string[]>(['', '', '', ''])
  const [error, setError] = React.useState<string | null>(null)
  const [slideIdx, setSlideIdx] = React.useState(0)
  const [secondsLeft, setSecondsLeft] = React.useState(30)
  const otpRefs = React.useRef<Array<HTMLInputElement | null>>([])

  // Auto-rotate left feature card while dialog is open
  React.useEffect(() => {
    if (!signInOpen) return
    const timer = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % promoSlides.length)
    }, 3600)
    return () => window.clearInterval(timer)
  }, [signInOpen])

  // Countdown timer on OTP step
  React.useEffect(() => {
    if (!signInOpen || step !== 'otp' || secondsLeft <= 0) return
    const timer = window.setInterval(() => {
      setSecondsLeft((s) => Math.max(0, s - 1))
    }, 1000)
    return () => window.clearInterval(timer)
  }, [signInOpen, step, secondsLeft])

  // Focus first OTP box on entering step 2
  React.useEffect(() => {
    if (signInOpen && step === 'otp') {
      const id = window.setTimeout(() => otpRefs.current[0]?.focus(), 60)
      return () => window.clearTimeout(id)
    }
    return undefined
  }, [signInOpen, step])

  function resetDialogState() {
    setStep('phone')
    setError(null)
    setOtp(['', '', '', ''])
    setSecondsLeft(30)
  }

  function handleOpenChange(open: boolean) {
    setSignInOpen(open)
    if (!open) {
      resetDialogState()
    }
  }

  function handleSendOtp(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const digits = mobile.replace(/\D/g, '')
    if (digits.length !== 10) {
      setError('Please enter a valid 10-digit Indian mobile number.')
      return
    }
    if (!agreed) {
      setError('Please accept the Privacy Policy and Terms of Use to continue.')
      return
    }
    setError(null)
    setOtp(['', '', '', ''])
    setSecondsLeft(30)
    setStep('otp')
  }

  function handleOtpChange(index: number, value: string) {
    const clean = value.replace(/\D/g, '')
    if (!clean) {
      const next = [...otp]
      next[index] = ''
      setOtp(next)
      return
    }
    if (clean.length > 1) {
      // Handle pasting all 4 digits at once
      const next = ['', '', '', '']
      for (let i = 0; i < 4; i++) {
        next[i] = clean[i] ?? ''
      }
      setOtp(next)
      setError(null)
      const focusIdx = Math.min(3, clean.length - 1)
      otpRefs.current[focusIdx]?.focus()
      return
    }
    const next = [...otp]
    next[index] = clean
    setOtp(next)
    setError(null)
    if (index < 3) {
      otpRefs.current[index + 1]?.focus()
    }
  }

  function handleOtpKeyDown(index: number, e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      otpRefs.current[index - 1]?.focus()
    }
  }

  function handleGoogleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const cleanEmail = gmail.trim().toLowerCase()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setError('Please enter a valid Google / Gmail address.')
      return
    }
    const fallbackName = cleanEmail.split('@')[0]?.replace(/[._-]+/g, ' ') || 'Customer'
    const formattedName =
      name.trim() || fallbackName.replace(/\b\w/g, (ch) => ch.toUpperCase())
    signIn(formattedName, cleanEmail)
    resetDialogState()
    setName('')
    setGmail('')
  }

  function handleVerify(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const code = otp.join('')
    if (code.length !== 4) {
      setError('Please enter the 4-digit verification code.')
      return
    }
    if (code !== PREVIEW_OTP) {
      setError(`Invalid OTP. In preview mode, please enter ${PREVIEW_OTP}.`)
      return
    }
    const digits = mobile.replace(/\D/g, '')
    const displayName = name.trim() || `Customer ${digits.slice(-4)}`
    signIn(displayName, `+91 ${digits}`)
    resetDialogState()
    setName('')
    setMobile('')
  }

  const activeSlide = promoSlides[slideIdx] ?? promoSlides[0]
  const SlideIcon = activeSlide.icon
  const digits = mobile.replace(/\D/g, '')
  const otpComplete = otp.every((d) => d.length === 1)

  return (
    <Dialog.Root open={signInOpen} onOpenChange={handleOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-deep-green/60 backdrop-blur-sm" />
        <Dialog.Content
          aria-describedby={undefined}
          className="fixed left-1/2 top-1/2 z-50 w-[94vw] max-w-[780px] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-[var(--radius-xl)] bg-white shadow-2xl border border-forest/10"
        >
          <Dialog.Close asChild>
            <button
              type="button"
              aria-label="Close sign in dialog"
              className="absolute right-3.5 top-3.5 z-20 inline-flex h-8 w-8 items-center justify-center rounded-full border border-border-soft bg-white text-ink-muted hover:text-forest hover:border-forest/30 transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </Dialog.Close>

          <div className="grid grid-cols-1 md:grid-cols-12">
            {/* Left Emerald Brand Panel */}
            <div className="relative md:col-span-6 overflow-hidden surface-order-band px-6 py-7 sm:px-8 sm:py-10 text-cream flex flex-col items-center justify-center text-center">
              <BotanicalLeafBranch className="pointer-events-none absolute -left-8 -top-6 h-[240px] w-[135px] text-golden/25" />

              <div className="relative z-10 flex flex-col items-center">
                <Logo size="md" inverted className="mb-4 sm:mb-6" />

                <h2 className="font-serif text-2xl sm:text-[1.9rem] font-medium leading-tight text-cream max-w-xs">
                  Welcome! Sign in to track your orders
                </h2>

                {/* Rotating highlight card */}
                <div className="mt-6 w-full max-w-[300px] rounded-2xl border border-cream/25 bg-white/8 px-4 py-3.5 backdrop-blur-xs text-left flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-golden/20 text-golden ring-1 ring-golden/40">
                    <SlideIcon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs sm:text-sm font-semibold text-cream leading-snug">
                      {activeSlide.title}
                    </p>
                    <p className="mt-0.5 text-[11px] text-cream/78 leading-snug">
                      {activeSlide.subtitle}
                    </p>
                  </div>
                </div>

                {/* Slide indicator dots */}
                <div className="mt-4 flex items-center justify-center gap-1.5">
                  {promoSlides.map((slide, idx) => (
                    <button
                      key={slide.title}
                      type="button"
                      aria-label={`Show highlight ${idx + 1}`}
                      onClick={() => setSlideIdx(idx)}
                      className={cn(
                        'h-2 rounded-full transition-all cursor-pointer',
                        idx === slideIdx
                          ? 'w-4 bg-golden'
                          : 'w-2 border border-cream/60 bg-transparent hover:border-cream',
                      )}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Right White Form Panel */}
            <div className="md:col-span-6 flex flex-col justify-center bg-white px-6 py-8 sm:px-8 sm:py-10">
              {step === 'phone' ? (
                <form onSubmit={handleSendOtp} noValidate className="space-y-4">
                  <div className="text-center">
                    <Dialog.Title className="font-serif text-3xl font-semibold text-forest leading-tight">
                      Sign In
                    </Dialog.Title>
                    <p className="mt-1 text-xs text-ink-muted">
                      Enter your mobile number to receive an OTP
                    </p>
                  </div>

                  {/* Optional Name */}
                  <input
                    id="signin-name"
                    type="text"
                    placeholder="Your Name (optional)"
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="h-11 w-full rounded-xl border border-border-soft bg-white px-4 text-sm text-ink placeholder:text-ink-muted/70 focus:border-forest focus:outline-none focus:ring-2 focus:ring-golden/35"
                  />

                  {/* +91 + Mobile Number row */}
                  <div className="flex items-stretch gap-2">
                    <span className="inline-flex h-11 shrink-0 items-center justify-center rounded-xl border border-border-soft bg-cream/60 px-3.5 text-sm font-semibold text-forest">
                      +91
                    </span>
                    <input
                      id="signin-mobile"
                      type="tel"
                      inputMode="numeric"
                      maxLength={10}
                      placeholder="Enter Mobile Number"
                      value={mobile}
                      onChange={(e) => {
                        setMobile(e.target.value.replace(/\D/g, '').slice(0, 10))
                        if (error) setError(null)
                      }}
                      className="h-11 w-full rounded-xl border border-border-soft bg-white px-4 text-sm text-ink placeholder:text-ink-muted/70 focus:border-forest focus:outline-none focus:ring-2 focus:ring-golden/35"
                      required
                    />
                  </div>

                  {error && <p className="text-xs text-destructive text-center">{error}</p>}

                  <Button
                    type="submit"
                    variant="default"
                    size="lg"
                    className="w-full h-11 rounded-xl"
                  >
                    Submit
                  </Button>

                  <div className="relative flex items-center py-0.5">
                    <span className="h-px flex-1 bg-border-soft" />
                    <span className="px-3 text-[11px] font-medium uppercase tracking-wider text-ink-muted">
                      or
                    </span>
                    <span className="h-px flex-1 bg-border-soft" />
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setError(null)
                      setStep('google')
                    }}
                    className="inline-flex h-11 w-full items-center justify-center gap-2.5 rounded-xl border border-border-soft bg-white px-4 text-sm font-medium text-ink shadow-xs transition-colors hover:border-forest/35 hover:bg-cream/50 cursor-pointer"
                  >
                    <GoogleMark />
                    <span>Continue with Google</span>
                  </button>

                  <label className="flex items-start gap-2.5 pt-1 text-[11px] leading-relaxed text-ink-muted cursor-pointer">
                    <button
                      type="button"
                      role="checkbox"
                      aria-checked={agreed}
                      onClick={() => {
                        setAgreed((v) => !v)
                        if (error) setError(null)
                      }}
                      className={cn(
                        'mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors cursor-pointer',
                        agreed
                          ? 'border-forest bg-forest text-cream'
                          : 'border-border-soft bg-white',
                      )}
                    >
                      {agreed && <Check className="h-3 w-3" aria-hidden="true" />}
                    </button>
                    <span>
                      I agree to Amrutha Nature Foods&apos;{' '}
                      <Link
                        to="/privacy"
                        onClick={() => setSignInOpen(false)}
                        className="font-medium text-forest underline underline-offset-2"
                      >
                        Privacy Policy
                      </Link>{' '}
                      and{' '}
                      <Link
                        to="/terms"
                        onClick={() => setSignInOpen(false)}
                        className="font-medium text-forest underline underline-offset-2"
                      >
                        Terms of Use
                      </Link>
                      .
                    </span>
                  </label>
                </form>
              ) : step === 'google' ? (
                <form onSubmit={handleGoogleSubmit} noValidate className="space-y-4">
                  <div className="text-center">
                    <div className="mx-auto mb-2.5 inline-flex h-10 w-10 items-center justify-center rounded-full border border-border-soft bg-cream/60">
                      <GoogleMark />
                    </div>
                    <Dialog.Title className="font-serif text-3xl font-semibold text-forest leading-tight">
                      Sign in with Google
                    </Dialog.Title>
                    <p className="mt-1 text-xs text-ink-muted">
                      Enter your Gmail address to continue
                    </p>
                  </div>

                  <input
                    id="signin-google-name"
                    type="text"
                    placeholder="Your Name (optional)"
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="h-11 w-full rounded-xl border border-border-soft bg-white px-4 text-sm text-ink placeholder:text-ink-muted/70 focus:border-forest focus:outline-none focus:ring-2 focus:ring-golden/35"
                  />

                  <input
                    id="signin-google-email"
                    type="email"
                    placeholder="you@gmail.com"
                    autoComplete="email"
                    value={gmail}
                    onChange={(e) => {
                      setGmail(e.target.value)
                      if (error) setError(null)
                    }}
                    className="h-11 w-full rounded-xl border border-border-soft bg-white px-4 text-sm text-ink placeholder:text-ink-muted/70 focus:border-forest focus:outline-none focus:ring-2 focus:ring-golden/35"
                    required
                  />

                  {error && <p className="text-xs text-destructive text-center">{error}</p>}

                  <Button type="submit" variant="default" size="lg" className="w-full h-11 rounded-xl">
                    Continue with Google
                  </Button>

                  <button
                    type="button"
                    onClick={() => {
                      setError(null)
                      setStep('phone')
                    }}
                    className="w-full text-center text-xs font-medium text-forest hover:underline underline-offset-2 cursor-pointer"
                  >
                    ← Back to Mobile OTP
                  </button>

                  <p className="rounded-lg bg-cream px-3 py-2 text-center text-[11px] text-ink-muted border border-golden/30">
                    Preview mode — connect Google OAuth / Supabase Auth for live Google login.
                  </p>
                </form>
              ) : (
                <form onSubmit={handleVerify} noValidate className="space-y-4">
                  <div className="text-center">
                    <Dialog.Title className="font-serif text-3xl font-semibold text-forest leading-tight">
                      OTP Verification
                    </Dialog.Title>
                    <p className="mt-1.5 text-xs text-ink-muted">
                      We have sent a verification code to
                    </p>
                    <div className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-ink">
                      <span>+91 {digits}</span>
                      <button
                        type="button"
                        aria-label="Edit mobile number"
                        onClick={() => {
                          setStep('phone')
                          setError(null)
                        }}
                        className="inline-flex h-6 w-6 items-center justify-center rounded-full text-forest hover:bg-forest/10 cursor-pointer"
                      >
                        <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  {/* 4 Individual OTP Boxes */}
                  <div className="flex items-center justify-center gap-3 pt-1">
                    {otp.map((digit, idx) => (
                      <input
                        key={idx}
                        ref={(el) => {
                          otpRefs.current[idx] = el
                        }}
                        type="text"
                        inputMode="numeric"
                        maxLength={4}
                        aria-label={`OTP digit ${idx + 1}`}
                        value={digit}
                        onChange={(e) => handleOtpChange(idx, e.target.value)}
                        onKeyDown={(e) => handleOtpKeyDown(idx, e)}
                        className={cn(
                          'h-12 w-12 rounded-xl border text-center text-lg font-semibold text-forest transition-colors focus:outline-none focus:ring-2 focus:ring-golden/40',
                          digit
                            ? 'border-forest bg-forest/[0.04]'
                            : 'border-border-soft bg-white focus:border-forest',
                        )}
                      />
                    ))}
                  </div>

                  {/* Resend countdown */}
                  <div className="flex items-center justify-center gap-1.5 text-xs text-ink-muted">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    {secondsLeft > 0 ? (
                      <span>Resend OTP in {secondsLeft} Sec</span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          setSecondsLeft(30)
                          setOtp(['', '', '', ''])
                          setError(null)
                          otpRefs.current[0]?.focus()
                        }}
                        className="font-semibold text-forest underline underline-offset-2 cursor-pointer"
                      >
                        Resend OTP
                      </button>
                    )}
                  </div>

                  {error && <p className="text-xs text-destructive text-center">{error}</p>}

                  <Button
                    type="submit"
                    variant={otpComplete ? 'default' : 'secondary'}
                    size="lg"
                    className={cn(
                      'w-full h-11 rounded-xl',
                      !otpComplete && 'bg-forest/45 text-white hover:bg-forest/60',
                    )}
                  >
                    Verify
                  </Button>

                  <p className="rounded-lg bg-cream px-3 py-2 text-center text-[11px] text-ink-muted border border-golden/30">
                    Preview mode (no live SMS gateway yet) — enter OTP{' '}
                    <strong className="text-forest">{PREVIEW_OTP}</strong> to sign in.
                  </p>
                </form>
              )}
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}

export function AuthHeaderButton({ inverted = false }: { inverted?: boolean }) {
  const { user, setSignInOpen, signOut } = useAuth()
  const [menuOpen, setMenuOpen] = React.useState(false)
  const containerRef = React.useRef<HTMLDivElement | null>(null)

  React.useEffect(() => {
    if (!menuOpen) return
    const onDocClick = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setMenuOpen(false)
      }
    }
    document.addEventListener('mousedown', onDocClick)
    return () => document.removeEventListener('mousedown', onDocClick)
  }, [menuOpen])

  if (!user) {
    return (
      <button
        type="button"
        onClick={() => setSignInOpen(true)}
        className={cn(
          'hidden sm:inline-flex h-10 items-center gap-1.5 rounded-full border px-4 text-xs font-semibold tracking-wide transition-colors cursor-pointer shrink-0',
          inverted
            ? 'border-cream/45 bg-deep-green/35 text-cream hover:bg-cream hover:text-deep-green'
            : 'border-forest/25 bg-white/85 text-forest hover:bg-forest hover:text-cream',
        )}
      >
        <LogIn className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span>Sign In</span>
      </button>
    )
  }

  const firstName = user.name.split(/\s+/)[0] ?? user.name

  return (
    <div ref={containerRef} className="relative hidden sm:block">
      <button
        type="button"
        onClick={() => setMenuOpen((o) => !o)}
        aria-expanded={menuOpen}
        aria-label={`Account menu for ${user.name}`}
        className={cn(
          'inline-flex h-10 items-center gap-1.5 rounded-full border px-3.5 text-xs font-semibold transition-colors cursor-pointer shrink-0',
          inverted
            ? 'border-golden/60 bg-deep-green/45 text-cream hover:bg-golden hover:text-deep-green'
            : 'border-forest/25 bg-white text-forest hover:bg-forest/5',
        )}
      >
        <User className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span className="max-w-[90px] truncate">{firstName}</span>
      </button>

      {menuOpen && (
        <div className="absolute right-0 mt-2 w-52 overflow-hidden rounded-xl border border-border-soft bg-white p-1.5 shadow-botanical-lg z-50">
          <div className="px-3 py-2 border-b border-border-soft/70">
            <p className="text-xs font-semibold text-forest truncate">{user.name}</p>
            <p className="text-[11px] text-ink-muted truncate">{user.contact}</p>
          </div>
          <Link
            to="/my-orders"
            onClick={() => setMenuOpen(false)}
            className="mt-1 flex w-full items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-ink hover:bg-forest/8 hover:text-forest transition-colors"
          >
            <Package className="h-3.5 w-3.5 text-forest" aria-hidden="true" />
            <span>My Orders</span>
          </Link>
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false)
              signOut()
            }}
            className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-destructive hover:bg-destructive/8 transition-colors cursor-pointer"
          >
            <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Sign Out</span>
          </button>
        </div>
      )}
    </div>
  )
}
