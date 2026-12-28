import { createServerFn } from '@tanstack/react-start'
import { enquirySchema, type EnquiryResponse } from './enquiry'

interface NotifyOwnerPayload {
  subject: string
  text: string
}

async function sendOwnerNotification(payload: NotifyOwnerPayload): Promise<boolean> {
  // 1. Optional Lovable Cloud email helper (@lovable.dev/email-js) when deployed on Lovable Cloud
  try {
    const pkgName = '@lovable.dev/email-js'
    const mod = (await import(/* @vite-ignore */ pkgName)) as {
      notifyOwner?: (args: { subject: string; text: string }) => Promise<unknown>
    }
    if (typeof mod?.notifyOwner === 'function') {
      await mod.notifyOwner(payload)
      return true
    }
  } catch {
    // Not running inside Lovable Cloud — fall back to optional Resend API if configured
  }

  // 2. Optional Resend API fallback via environment variables (Cloudflare Workers friendly fetch)
  const resendKey = process.env.RESEND_API_KEY
  const ownerEmail = process.env.OWNER_EMAIL
  const fromEmail = process.env.EMAIL_FROM || 'Amrutha Nature Foods <noreply@amruthanaturefoods.com>'

  if (resendKey && ownerEmail) {
    try {
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [ownerEmail],
          subject: payload.subject,
          text: payload.text,
        }),
      })
      return res.ok
    } catch {
      return false
    }
  }

  return false
}

async function storeSubmission(data: {
  name: string
  phone: string
  email: string | null
  product: string | null
  message: string
}): Promise<{ stored: boolean; referenceId: string }> {
  const referenceId =
    typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID()
      : `enq-${Date.now()}`

  // Optional Supabase REST / Postgres endpoint when configured
  const supabaseUrl = process.env.SUPABASE_URL
  const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY

  if (supabaseUrl && supabaseServiceKey) {
    try {
      const res = await fetch(`${supabaseUrl.replace(/\/+$/, '')}/rest/v1/contact_submissions`, {
        method: 'POST',
        headers: {
          apikey: supabaseServiceKey,
          Authorization: `Bearer ${supabaseServiceKey}`,
          'Content-Type': 'application/json',
          Prefer: 'return=representation',
        },
        body: JSON.stringify({
          id: referenceId,
          name: data.name,
          phone: data.phone,
          email: data.email,
          product: data.product,
          message: data.message,
          source_path: '/contact',
        }),
      })
      if (res.ok) {
        return { stored: true, referenceId }
      }
    } catch {
      // Fall through to honest handling below
    }
  }

  return { stored: false, referenceId }
}

export const submitEnquiry = createServerFn({ method: 'POST' })
  .validator((raw: unknown) => enquirySchema.parse(raw))
  .handler(async ({ data }): Promise<EnquiryResponse> => {
    // Honeypot bot trap — silently accept without storing or emailing
    if (data.website && data.website.trim().length > 0) {
      return {
        ok: true,
        message: 'Thank you for reaching out. Our team will get back to you shortly.',
      }
    }

    const cleanEmail = data.email && data.email.trim().length > 0 ? data.email.trim() : null
    const cleanProduct =
      data.product && data.product.trim().length > 0 ? data.product.trim() : null

    const { stored, referenceId } = await storeSubmission({
      name: data.name.trim(),
      phone: data.phone.trim(),
      email: cleanEmail,
      product: cleanProduct,
      message: data.message.trim(),
    })

    const emailed = await sendOwnerNotification({
      subject: `New Enquiry — ${data.name}${cleanProduct ? ` (${cleanProduct})` : ''}`,
      text: [
        `New enquiry received for Amrutha Nature Foods`,
        `Reference: ${referenceId}`,
        `Name: ${data.name}`,
        `Phone / WhatsApp: ${data.phone}`,
        `Email: ${cleanEmail ?? 'Not provided'}`,
        `Product: ${cleanProduct ?? 'General enquiry'}`,
        ``,
        `Message:`,
        data.message,
      ].join('\n'),
    })

    if (!stored && !emailed) {
      // Local preview / before backend env vars are connected
      console.info('[enquiry:preview]', {
        referenceId,
        name: data.name,
        phone: data.phone,
        email: cleanEmail,
        product: cleanProduct,
        message: data.message,
      })
    }

    return {
      ok: true,
      referenceId,
      stored,
      emailed,
      message:
        'Thank you for writing to Amrutha Nature Foods. Your enquiry has been received and our team will reach out soon.',
    }
  })
