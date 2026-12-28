import { z } from 'zod'

export const enquirySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Please enter your full name.')
    .max(120, 'Name must be under 120 characters.'),
  phone: z
    .string()
    .trim()
    .min(7, 'Please enter a valid phone or WhatsApp number.')
    .max(20, 'Phone number looks too long.')
    .regex(/^[+\d\s()-]{7,20}$/, 'Please enter digits only (optional + and spaces).'),
  email: z
    .string()
    .trim()
    .max(160, 'Email must be under 160 characters.')
    .refine(
      (val) => val === '' || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val),
      'Please enter a valid email address or leave it blank.',
    )
    .optional()
    .default(''),
  product: z.string().trim().max(120).optional().default(''),
  message: z
    .string()
    .trim()
    .min(5, 'Please share a short message or enquiry.')
    .max(2000, 'Message must be under 2,000 characters.'),
  // Hidden honeypot field — humans leave it empty; bots fill it out
  website: z.string().max(200).optional().default(''),
})

export type EnquiryInput = z.infer<typeof enquirySchema>

export interface EnquiryResponse {
  ok: boolean
  message: string
  referenceId?: string
  stored?: boolean
  emailed?: boolean
}
