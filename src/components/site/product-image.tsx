import type { AssetPointer } from '@/data/products'
import { cn } from '@/lib/utils'

interface ProductImageProps {
  asset: AssetPointer
  className?: string
  imgClassName?: string
  priority?: boolean
}

export function ProductImage({
  asset,
  className,
  imgClassName,
  priority = false,
}: ProductImageProps) {
  return (
    <div className={cn('relative overflow-hidden bg-cream-soft aspect-square', className)}>
      <picture>
        <source srcSet={asset.url} type="image/webp" />
        <img
          src={asset.fallbackUrl ?? asset.url}
          alt={asset.alt}
          width={asset.width}
          height={asset.height}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          className={cn(
            'h-full w-full object-cover transition-transform duration-500 ease-out',
            imgClassName,
          )}
        />
      </picture>
    </div>
  )
}
