import { siteConfig } from '@/data/site'

export interface WhatsAppOrderOptions {
  productName?: string
  packSize?: string
  quantity?: number
  customMessage?: string
}

export function buildWhatsAppMessage(options: WhatsAppOrderOptions = {}): string {
  if (options.customMessage && options.customMessage.trim().length > 0) {
    return options.customMessage.trim()
  }

  if (options.productName) {
    const parts = [
      `Namaste ${siteConfig.name}! I would like to place an order for:`,
      `• Product: ${options.productName}`,
    ]
    if (options.packSize) {
      parts.push(`• Pack size: ${options.packSize}`)
    }
    if (options.quantity && options.quantity > 1) {
      parts.push(`• Quantity: ${options.quantity}`)
    }
    parts.push('Please share availability, delivery charges, and payment details.')
    return parts.join('\n')
  }

  return `Namaste ${siteConfig.name}! I would like to know more about your natural food powders and place an order.`
}

export interface WhatsAppBagItem {
  name: string
  packLabel: string
  quantity: number
  unitPriceINR: number
}

export function buildWhatsAppBagMessage(
  items: WhatsAppBagItem[],
  subtotalINR: number,
): string {
  if (items.length === 0) {
    return buildWhatsAppMessage()
  }

  const lines = [
    `Namaste ${siteConfig.name}! I would like to place an order for:`,
    '',
    ...items.map((item, idx) => {
      const lineTotal = item.unitPriceINR * item.quantity
      return `${idx + 1}. ${item.name} (${item.packLabel}) × ${item.quantity} — ₹${lineTotal}`
    }),
    '',
    `Estimated Subtotal: ₹${subtotalINR}`,
    'Please confirm availability, delivery charges, and payment details.',
  ]
  return lines.join('\n')
}

export function buildWhatsAppBagUrl(
  items: WhatsAppBagItem[],
  subtotalINR: number,
): string {
  const digits = siteConfig.whatsappNumber.replace(/[^\d]/g, '')
  const text = encodeURIComponent(buildWhatsAppBagMessage(items, subtotalINR))
  return `https://wa.me/${digits}?text=${text}`
}

export function buildWhatsAppUrl(options: WhatsAppOrderOptions = {}): string {
  const digits = siteConfig.whatsappNumber.replace(/[^\d]/g, '')
  const text = encodeURIComponent(buildWhatsAppMessage(options))
  return `https://wa.me/${digits}?text=${text}`
}
