import type { HTMLAttributes } from 'react'
import { cn } from '@/lib/cn'
import type { SectionId } from '@/types/content'

interface SectionProps extends HTMLAttributes<HTMLElement> {
  id: SectionId
}

/** Sección de página con id de anclaje y espaciado vertical consistente. */
export function Section({ id, className, ...props }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={cn('relative py-20 sm:py-28 lg:py-32', className)}
      {...props}
    />
  )
}
