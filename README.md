# Amrutha Nature Foods Website

A responsive, SEO-friendly website for **Amrutha Nature Foods**, built with **TanStack Start v1** (React 19 + TanStack Router SSR), **Tailwind CSS v4**, **TanStack Query**, **Zod**, **Vitest**, and **Cloudflare Workers**.

## Quick Start

Install dependencies (works with either Bun or npm):

```bash
bun install
# or
npm install
```

Optimize uploaded images into WebP and generate `src/assets/*.asset.json` pointers:

```bash
npm run optimize:media
```

Run development server, typecheck, tests, and production build:

```bash
npm run dev
npm run typecheck
npm test
npm run build
```

## Updating Your Details

1. **Business contact, WhatsApp, socials, analytics**: edit `src/data/site.ts`.
   - Placeholder values currently set: phone `+91 9640208444`, WhatsApp `919640208444`, email `hello@amruthanaturefoods.com`, location `Hyderabad, Telangana, India`, and empty Google Analytics / Search Console codes.
2. **Products, prices, pack sizes, and preparation guides**: edit `src/data/products.ts`. Each entry powers the product card, `/products/$slug` detail page, and `/how-to-prepare` guide.
3. **Customer feedback**: edit `src/data/testimonials.ts` to replace the sample feedback with verified customer reviews.
4. **Canonical domain & sitemap**: update `VITE_SITE_URL`, `public/robots.txt`, and `public/sitemap.xml`.

## Compressing the Hero Video & Extracting a Video Frame Poster (Optional)

The site currently serves your uploaded `public/media/brand/hero-video-no-text.mp4` and uses a Deep Green poster featuring your logo. Once `ffmpeg` is available locally, run:

```bash
ffmpeg -i public/media/brand/hero-video-no-text.mp4 -vcodec libx264 -crf 28 -preset slow -an -movflags +faststart public/media/brand/hero-video-compressed.mp4
ffmpeg -i public/media/brand/hero-video-no-text.mp4 -ss 00:00:01 -vframes 1 public/media/brand/hero-poster.webp
```

## Enquiry Form Backend (Postgres & Owner Email)

- SQL migration for `contact_submissions` with Row-Level Security (visitors cannot read rows): `supabase/migrations/0001_create_contact_submissions.sql`.
- Server handler: `src/lib/enquiry.functions.ts`.
  - Automatically calls `@lovable.dev/email-js` `notifyOwner` when deployed on Lovable Cloud, or falls back to Resend (`RESEND_API_KEY` + `OWNER_EMAIL`) when configured.
  - Stores rows via `SUPABASE_URL` + `SUPABASE_SERVICE_ROLE_KEY` when configured.
  - See `.env.example` for required environment variables.

## Deployment to Cloudflare Workers

Configured with `cloudflare.config.ts` (`@cloudflare/vite-plugin` v2). Build outputs to `.cloudflare/output/v1/workers/default/`:

```bash
npm run build
```

Deploy via Cloudflare CLI (`npx cf deploy`) or Wrangler once authenticated.
