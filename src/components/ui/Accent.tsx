import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

interface AccentProps {
  children: ReactNode
  tone?: 'dark' | 'light'
}

/** Resalta palabras de un título con la cursiva de la tipografía display. */
export function Accent({ children, tone = 'dark' }: AccentProps) {
  return (
    <em className={cn('font-display italic', tone === 'dark' ? 'text-rose' : 'text-blush')}>
      {children}
    </em>
  )
}
