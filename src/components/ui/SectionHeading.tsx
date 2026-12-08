import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'
import { Eyebrow } from './Eyebrow'

interface SectionHeadingProps {
  /** Id del <h2>; debe ser `${sectionId}-title` para enlazarlo con su sección. */
  id: string
  eyebrow: string
  title: ReactNode
  description?: ReactNode
  align?: 'left' | 'center'
  tone?: 'dark' | 'light'
  className?: string
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  align = 'left',
  tone = 'dark',
  className,
}: SectionHeadingProps) {
  const centered = align === 'center'

  return (
    <header className={cn('max-w-2xl', centered && 'mx-auto text-center', className)}>
      <Eyebrow tone={tone} className={cn(centered && 'justify-center')}>
        {eyebrow}
      </Eyebrow>
      <h2
        id={id}
        className="mt-5 font-display text-4xl leading-[1.05] font-light tracking-tight text-balance sm:text-5xl lg:text-6xl"
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            'mt-5 text-base leading-relaxed text-pretty sm:text-lg',
            tone === 'dark' ? 'text-muted' : 'text-ivory/75',
          )}
        >
          {description}
        </p>
      )}
    </header>
  )
}
