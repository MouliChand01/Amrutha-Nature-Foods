import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-semibold tracking-wide transition-all duration-200 disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-golden cursor-pointer',
  {
    variants: {
      variant: {
        default:
          'bg-forest text-cream hover:bg-deep-green shadow-botanical hover:-translate-y-0.5',
        gold:
          'bg-golden text-deep-green hover:bg-golden-dark shadow-botanical hover:-translate-y-0.5',
        outline:
          'border border-forest/30 bg-transparent text-forest hover:border-forest hover:bg-forest/5',
        outlineLight:
          'border border-cream/65 bg-cream/10 text-cream backdrop-blur-sm hover:bg-cream hover:text-deep-green',
        secondary:
          'bg-cream-soft text-forest hover:bg-golden/25',
        ghost:
          'text-ink hover:bg-forest/8 hover:text-forest',
      },
      size: {
        default: 'h-11 px-6 py-2',
        sm: 'h-9 px-4 text-xs',
        lg: 'h-12 px-7 text-base',
        icon: 'h-10 w-10',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button'
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  },
)
Button.displayName = 'Button'

export { buttonVariants }
