import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

interface EyebrowProps {
  children: ReactNode
  tone?: 'dark' | 'light'
  className?: string
}

/** Etiqueta pequeña que antecede a los títulos de sección. */
export function Eyebrow({ children, tone = 'dark', className }: EyebrowProps) {
  return (
    <p
      className={cn(
        'flex items-center gap-3 text-xs font-bold tracking-[0.25em] uppercase',
        tone === 'dark' ? 'text-rose' : 'text-blush',
        className,
      )}
    >
      <span aria-hidden="true" className="h-px w-8 bg-current" />
      {children}
    </p>
  )
}
