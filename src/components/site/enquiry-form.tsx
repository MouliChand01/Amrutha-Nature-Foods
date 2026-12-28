import * as React from 'react'
import { useMutation } from '@tanstack/react-query'
import { CheckCircle2, Loader2, Send } from 'lucide-react'
import { products } from '@/data/products'
import { enquirySchema, type EnquiryInput } from '@/lib/enquiry'
import { submitEnquiry } from '@/lib/enquiry.functions'
import { Button } from '@/components/ui/button'
import { Input, Label, Textarea } from '@/components/ui/form-controls'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

type FieldErrors = Partial<Record<keyof EnquiryInput, string>>

const initialValues: EnquiryInput = {
  name: '',
  phone: '',
  email: '',
  product: '',
  message: '',
  website: '',
}

export function EnquiryForm({ defaultProduct = '' }: { defaultProduct?: string }) {
  const [values, setValues] = React.useState<EnquiryInput>({
    ...initialValues,
    product: defaultProduct,
  })
  const [errors, setErrors] = React.useState<FieldErrors>({})
  const [successMessage, setSuccessMessage] = React.useState<string | null>(null)
  const [submitError, setSubmitError] = React.useState<string | null>(null)

  const mutation = useMutation({
    mutationFn: (payload: EnquiryInput) => submitEnquiry({ data: payload }),
    onSuccess: (res) => {
      setSuccessMessage(res.message)
      setSubmitError(null)
      setErrors({})
      setValues(initialValues)
    },
    onError: (err: unknown) => {
      const msg =
        err instanceof Error
          ? err.message
          : 'Could not send your enquiry right now. Please try WhatsApp instead.'
      setSubmitError(msg)
    },
  })

  function handleChange<K extends keyof EnquiryInput>(field: K, value: EnquiryInput[K]) {
    setValues((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSubmitError(null)
    setSuccessMessage(null)

    const parsed = enquirySchema.safeParse(values)
    if (!parsed.success) {
      const nextErrors: FieldErrors = {}
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof EnquiryInput | undefined
        if (key && !nextErrors[key]) {
          nextErrors[key] = issue.message
        }
      }
      setErrors(nextErrors)
      return
    }

    mutation.mutate(parsed.data)
  }

  if (successMessage) {
    return (
      <div
        role="status"
        className="rounded-[var(--radius-lg)] border border-forest/20 bg-forest/[0.04] p-8 text-center"
      >
        <CheckCircle2 className="mx-auto h-12 w-12 text-forest" aria-hidden="true" />
        <h3 className="mt-4 font-serif text-3xl font-semibold text-forest">Enquiry Received</h3>
        <p className="mt-2.5 text-sm leading-relaxed text-ink max-w-md mx-auto">
          {successMessage}
        </p>
        <Button
          type="button"
          variant="outline"
          className="mt-6"
          onClick={() => setSuccessMessage(null)}
        >
          Send another message
        </Button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {/* Hidden honeypot bot trap */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="enquiry-website">Leave this field blank</label>
        <input
          id="enquiry-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={(e) => handleChange('website', e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="enquiry-name">
            Full Name <span className="text-destructive">*</span>
          </Label>
          <Input
            id="enquiry-name"
            name="name"
            placeholder="Your name"
            autoComplete="name"
            value={values.name}
            onChange={(e) => handleChange('name', e.target.value)}
            aria-invalid={Boolean(errors.name)}
            required
          />
          {errors.name && <p className="text-xs text-destructive">{errors.name}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="enquiry-phone">
            Phone / WhatsApp <span className="text-destructive">*</span>
          </Label>
          <Input
            id="enquiry-phone"
            name="phone"
            type="tel"
            placeholder="+91 98765 43210"
            autoComplete="tel"
            value={values.phone}
            onChange={(e) => handleChange('phone', e.target.value)}
            aria-invalid={Boolean(errors.phone)}
            required
          />
          {errors.phone && <p className="text-xs text-destructive">{errors.phone}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="enquiry-email">Email (optional)</Label>
          <Input
            id="enquiry-email"
            name="email"
            type="email"
            placeholder="you@example.com"
            autoComplete="email"
            value={values.email}
            onChange={(e) => handleChange('email', e.target.value)}
            aria-invalid={Boolean(errors.email)}
          />
          {errors.email && <p className="text-xs text-destructive">{errors.email}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="enquiry-product">Product of Interest (optional)</Label>
          <Select
            value={values.product || undefined}
            onValueChange={(val) =>
              handleChange('product', val === '__general__' ? '' : val)
            }
          >
            <SelectTrigger id="enquiry-product" aria-label="Product of Interest">
              <SelectValue placeholder="Choose a product" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="__general__">General enquiry</SelectItem>
              {products.map((p) => (
                <SelectItem key={p.slug} value={p.name}>
                  {p.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="enquiry-message">
          Message <span className="text-destructive">*</span>
        </Label>
        <Textarea
          id="enquiry-message"
          name="message"
          placeholder="Tell us about pack sizes, bulk or festive gifting enquiries, or any questions..."
          value={values.message}
          onChange={(e) => handleChange('message', e.target.value)}
          aria-invalid={Boolean(errors.message)}
          required
        />
        {errors.message && <p className="text-xs text-destructive">{errors.message}</p>}
      </div>

      {submitError && (
        <div
          role="alert"
          className="rounded-xl border border-destructive/30 bg-destructive/8 px-4 py-3 text-sm text-destructive"
        >
          {submitError}
        </div>
      )}

      <Button type="submit" size="lg" className="w-full sm:w-auto" disabled={mutation.isPending}>
        {mutation.isPending ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            Sending Enquiry...
          </>
        ) : (
          <>
            <Send className="h-4 w-4" aria-hidden="true" />
            Send Enquiry
          </>
        )}
      </Button>
    </form>
  )
}
