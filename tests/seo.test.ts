import { describe, expect, it } from 'vitest'
import { pageHead, organizationJsonLd } from '@/lib/seo'
import { siteConfig } from '@/data/site'

describe('SEO helpers', () => {
  it('builds canonical, Open Graph, Twitter, and JSON-LD head tags', () => {
    const head = pageHead({
      title: 'Amla Powder',
      description: 'Pure single-ingredient Indian gooseberry powder.',
      path: '/products/amla-powder',
      image: '/media/products/amla-powder.webp',
      type: 'product',
      jsonLd: { '@type': 'Product', name: 'Amla Powder' },
    })

    expect(head.meta.find((m) => m.title)?.title).toContain(siteConfig.name)
    expect(head.links.find((l) => l.rel === 'canonical')?.href).toBe(
      `${siteConfig.siteUrl}/products/amla-powder`,
    )
    expect(head.meta.find((m) => m.property === 'og:type')?.content).toBe('product')
    expect(head.scripts).toHaveLength(1)
  })

  it('generates Organization schema with brand name and URL', () => {
    const org = organizationJsonLd()
    expect(org['@type']).toBe('Organization')
    expect(org['name']).toBe(siteConfig.name)
    expect(org['url']).toBe(siteConfig.siteUrl)
  })
})
