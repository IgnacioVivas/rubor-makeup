import { cn } from '@/lib/cn'

interface LogoProps {
  tone?: 'dark' | 'light'
  className?: string
  onClick?: () => void
}

export function Logo({ tone = 'dark', className, onClick }: LogoProps) {
  return (
    <a
      href="#inicio"
      aria-label="Rubor Makeup, volver al inicio"
      onClick={onClick}
      className={cn(
        'inline-flex items-baseline gap-2',
        tone === 'dark' ? 'text-ink' : 'text-ivory',
        className,
      )}
    >
      <span className="font-display text-3xl leading-none font-light tracking-tight italic">
        rubor<span className="text-rose">.</span>
      </span>
      <span className="text-[0.65rem] font-bold tracking-[0.3em] uppercase opacity-60">makeup</span>
    </a>
  )
}
