import { describe, expect, it } from 'vitest'
import { products, getProductBySlug, getRelatedProducts } from '@/data/products'

describe('product catalogue', () => {
  it('contains all 18 uploaded products with unique slugs, guides, and goal tags', () => {
    expect(products.length).toBe(18)
    const slugs = new Set(products.map((p) => p.slug))
    expect(slugs.size).toBe(18)

    for (const product of products) {
      expect(product.ingredients.length).toBeGreaterThan(0)
      expect(product.packSizes.length).toBeGreaterThan(0)
      expect(product.goalTags.length).toBeGreaterThan(0)
      expect(product.bestForNote.length).toBeGreaterThan(10)
      expect(product.preparation.steps.length).toBeGreaterThan(0)
      expect(product.image.url).toMatch(/^\/media\/products\/.+\.webp$/)
    }
  })

  it('finds a product by slug and returns distinct related products', () => {
    const amla = getProductBySlug('amla-powder')
    expect(amla?.name).toBe('Amla Powder')

    const abc = getProductBySlug('abc-apple-beetroot-carrot-powder')
    expect(abc?.category).toBe('Blends')

    const related = getRelatedProducts('amla-powder', 3)
    expect(related).toHaveLength(3)
    expect(related.some((p) => p.slug === 'amla-powder')).toBe(false)
  })
})
