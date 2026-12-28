import * as React from 'react'
import { Link } from '@tanstack/react-router'
import { ArrowRight, Check, ShoppingBag } from 'lucide-react'
import type { Product } from '@/data/products'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { ProductImage } from './product-image'
import { useOrderBag } from './order-bag'
import { formatINR, cn } from '@/lib/utils'

interface ProductCardProps {
  product: Product
  compact?: boolean
  priority?: boolean
}

export function ProductCard({ product, compact = false, priority = false }: ProductCardProps) {
  const [selectedIdx, setSelectedIdx] = React.useState(0)
  const [justAdded, setJustAdded] = React.useState(false)
  const { addItem } = useOrderBag()
  const activePack = product.packSizes[selectedIdx] ?? product.packSizes[0]

  function handleAddToBag() {
    if (!activePack) return
    addItem({
      id: `${product.slug}::${activePack.label}`,
      name: product.name,
      packLabel: activePack.label,
      unitPriceINR: activePack.priceINR,
      imageUrl: product.image.url,
      imageAlt: product.image.alt,
      href: `/products/${product.slug}`,
    })
    setJustAdded(true)
    window.setTimeout(() => setJustAdded(false), 1200)
  }

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[var(--radius-lg)] border border-border-soft bg-white shadow-botanical card-lift">
      <Link
        to="/products/$slug"
        params={{ slug: product.slug }}
        className="relative block overflow-hidden"
        aria-label={`View details for ${product.name}`}
      >
        <ProductImage
          asset={product.image}
          priority={priority}
          className="aspect-[16/10] sm:aspect-[4/3]"
          imgClassName="object-[50%_72%] group-hover:scale-105"
        />
        <div className="absolute left-3 top-3">
          <Badge variant="gold" className="bg-cream/92 backdrop-blur-sm text-deep-green shadow-sm">
            {product.category}
          </Badge>
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="font-serif text-[1.45rem] font-semibold text-forest leading-tight">
            <Link
              to="/products/$slug"
              params={{ slug: product.slug }}
              className="hover:text-deep-green transition-colors"
            >
              {product.name}
            </Link>
          </h3>
          {activePack && (
            <span className="shrink-0 text-base font-semibold text-ink">
              {formatINR(activePack.priceINR)}
            </span>
          )}
        </div>

        <p className="mt-1.5 text-sm leading-snug text-ink-muted line-clamp-2">
          {product.description}
        </p>

        {/* Shopper routine / goal tags */}
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {product.goalTags.slice(0, 2).map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center rounded-full bg-forest/[0.07] px-2.5 py-0.5 text-[11px] font-medium text-forest"
            >
              {tag}
            </span>
          ))}
        </div>

        {!compact && (
          <>
            <p className="mt-2.5 text-xs text-ink-muted line-clamp-1">
              <span className="font-semibold text-forest">Ingredients:</span>{' '}
              {product.ingredients.join(', ')}
            </p>

            <ul className="mt-2 space-y-1">
              {product.highlights.slice(0, 2).map((item) => (
                <li key={item} className="flex items-start gap-2 text-xs text-ink">
                  <Check className="h-3.5 w-3.5 shrink-0 mt-0.5 text-forest" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </>
        )}

        {/* Pack size selector */}
        <div className="mt-3 pt-3 border-t border-border-soft/70">
          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label={`Pack sizes for ${product.name}`}>
            {product.packSizes.map((pack, idx) => (
              <button
                key={pack.label}
                type="button"
                onClick={() => setSelectedIdx(idx)}
                className={cn(
                  'rounded-full px-2.5 py-0.5 text-xs font-medium transition-colors cursor-pointer border',
                  idx === selectedIdx
                    ? 'border-forest bg-forest text-cream'
                    : 'border-border-soft bg-cream/60 text-ink-muted hover:border-forest/40 hover:text-forest',
                )}
              >
                {pack.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-auto flex flex-row gap-2 pt-3.5">
          <Button asChild variant="outline" size="sm" className="flex-1 px-3">
            <Link to="/products/$slug" params={{ slug: product.slug }}>
              <span>View Details</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </Button>
          <Button
            type="button"
            variant="gold"
            size="sm"
            onClick={handleAddToBag}
            className="flex-1 px-3"
          >
            {justAdded ? (
              <>
                <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Added</span>
              </>
            ) : (
              <>
                <ShoppingBag className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Add to Bag</span>
              </>
            )}
          </Button>
        </div>
      </div>
    </article>
  )
}
