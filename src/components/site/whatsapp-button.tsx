import { MessageCircle } from 'lucide-react'
import { Button, type ButtonProps } from '@/components/ui/button'
import { buildWhatsAppUrl, type WhatsAppOrderOptions } from '@/lib/whatsapp'
import { cn } from '@/lib/utils'

interface WhatsAppButtonProps extends WhatsAppOrderOptions {
  label?: string
  variant?: ButtonProps['variant']
  size?: ButtonProps['size']
  className?: string
}

export function WhatsAppButton({
  productName,
  packSize,
  quantity,
  customMessage,
  label = 'Order via WhatsApp',
  variant = 'gold',
  size = 'default',
  className,
}: WhatsAppButtonProps) {
  const href = buildWhatsAppUrl({ productName, packSize, quantity, customMessage })

  return (
    <Button asChild variant={variant} size={size} className={cn(className)}>
      <a href={href} target="_blank" rel="noopener noreferrer">
        <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>{label}</span>
      </a>
    </Button>
  )
}
