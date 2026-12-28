import { describe, expect, it } from 'vitest'
import {
  buildWhatsAppBagMessage,
  buildWhatsAppBagUrl,
  buildWhatsAppMessage,
  buildWhatsAppUrl,
} from '@/lib/whatsapp'
import { siteConfig } from '@/data/site'

describe('whatsapp helpers', () => {
  it('builds a clean wa.me URL for a general enquiry', () => {
    const url = buildWhatsAppUrl()
    const digits = siteConfig.whatsappNumber.replace(/[^\d]/g, '')
    expect(url.startsWith(`https://wa.me/${digits}?text=`)).toBe(true)
    expect(decodeURIComponent(url)).toContain(siteConfig.name)
  })

  it('includes product name, pack size, and quantity when specified', () => {
    const msg = buildWhatsAppMessage({
      productName: 'Amla Powder',
      packSize: '250 g',
      quantity: 2,
    })
    expect(msg).toContain('Amla Powder')
    expect(msg).toContain('250 g')
    expect(msg).toContain('2')
  })

  it('uses customMessage verbatim when provided', () => {
    const msg = buildWhatsAppMessage({ customMessage: 'Hello from a customer!' })
    expect(msg).toBe('Hello from a customer!')
  })

  it('formats multi-item WhatsApp Order Bag message and URL with subtotal', () => {
    const items = [
      { name: 'Amla Powder', packLabel: '100 g', quantity: 2, unitPriceINR: 180 },
      { name: 'Beetroot Powder', packLabel: '250 g', quantity: 1, unitPriceINR: 410 },
    ]
    const msg = buildWhatsAppBagMessage(items, 770)
    expect(msg).toContain('1. Amla Powder (100 g) × 2 — ₹360')
    expect(msg).toContain('2. Beetroot Powder (250 g) × 1 — ₹410')
    expect(msg).toContain('Estimated Subtotal: ₹770')

    const url = buildWhatsAppBagUrl(items, 770)
    const digits = siteConfig.whatsappNumber.replace(/[^\d]/g, '')
    expect(url.startsWith(`https://wa.me/${digits}?text=`)).toBe(true)
  })
})
