import { describe, expect, it } from 'vitest'
import { enquirySchema } from '@/lib/enquiry'

describe('enquirySchema', () => {
  it('accepts a valid enquiry without optional email or product', () => {
    const result = enquirySchema.safeParse({
      name: 'Priya Sharma',
      phone: '+91 9640208444',
      email: '',
      product: '',
      message: 'Please share combo pack pricing for 100 g pouches.',
      website: '',
    })
    expect(result.success).toBe(true)
  })

  it('rejects short names, invalid phone numbers, and invalid emails', () => {
    const result = enquirySchema.safeParse({
      name: 'A',
      phone: 'abc',
      email: 'not-an-email',
      message: 'Hi',
    })
    expect(result.success).toBe(false)
    if (!result.success) {
      const fields = result.error.issues.map((i) => i.path[0])
      expect(fields).toContain('name')
      expect(fields).toContain('phone')
      expect(fields).toContain('email')
      expect(fields).toContain('message')
    }
  })
})
