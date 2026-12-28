import { siteConfig } from '@/data/site'

export interface PageHeadOptions {
  title: string
  description: string
  path: string
  image?: string
  type?: 'website' | 'product' | 'article'
  noindex?: boolean
  jsonLd?: Record<string, unknown> | Array<Record<string, unknown>>
}

function toAbsoluteUrl(pathOrUrl: string): string {
  if (pathOrUrl.startsWith('http://') || pathOrUrl.startsWith('https://')) {
    return pathOrUrl
  }
  const base = siteConfig.siteUrl.replace(/\/+$/, '')
  const normalized = pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`
  return `${base}${normalized}`
}

export function pageHead({
  title,
  description,
  path,
  image = siteConfig.ogImage,
  type = 'website',
  noindex = false,
  jsonLd,
}: PageHeadOptions) {
  const fullTitle =
    title.toLowerCase().includes(siteConfig.name.toLowerCase()) || path === '/'
      ? title
      : `${title} | ${siteConfig.name}`
  const canonicalUrl = toAbsoluteUrl(path)
  const imageUrl = toAbsoluteUrl(image)

  const scripts: Array<{ type: string; children: string }> = []
  if (jsonLd) {
    const items = Array.isArray(jsonLd) ? jsonLd : [jsonLd]
    for (const item of items) {
      scripts.push({
        type: 'application/ld+json',
        children: JSON.stringify(item),
      })
    }
  }

  return {
    meta: [
      { title: fullTitle },
      { name: 'description', content: description },
      {
        name: 'robots',
        content: noindex ? 'noindex, nofollow' : 'index, follow',
      },
      { property: 'og:site_name', content: siteConfig.name },
      { property: 'og:title', content: fullTitle },
      { property: 'og:description', content: description },
      { property: 'og:type', content: type },
      { property: 'og:url', content: canonicalUrl },
      { property: 'og:image', content: imageUrl },
      { property: 'og:locale', content: 'en_IN' },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: fullTitle },
      { name: 'twitter:description', content: description },
      { name: 'twitter:image', content: imageUrl },
    ],
    links: [{ rel: 'canonical', href: canonicalUrl }],
    scripts,
  }
}

export function organizationJsonLd(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: siteConfig.name,
    url: siteConfig.siteUrl,
    logo: toAbsoluteUrl(siteConfig.logo.url),
    email: siteConfig.email,
    telephone: siteConfig.phone,
    description: siteConfig.description,
    address: {
      '@type': 'PostalAddress',
      addressLocality: siteConfig.locationShort,
      addressCountry: 'IN',
    },
    sameAs: [
      siteConfig.socials.instagram,
      siteConfig.socials.facebook,
      siteConfig.socials.youtube,
    ].filter((u) => u && u.startsWith('http')),
  }
}
