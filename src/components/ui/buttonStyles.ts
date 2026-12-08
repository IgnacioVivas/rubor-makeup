import { cn } from '@/lib/cn'

const variants = {
  primary: 'bg-ink text-ivory hover:bg-berry',
  outline: 'border border-ink/20 text-ink hover:border-ink hover:bg-ink hover:text-ivory',
  light: 'bg-ivory text-ink hover:bg-blush',
  outlineLight:
    'border border-ivory/40 text-ivory hover:border-ivory hover:bg-ivory hover:text-ink',
} as const

const sizes = {
  sm: 'h-10 px-5 text-sm',
  md: 'h-12 px-7 text-sm',
  lg: 'h-14 px-8 text-base',
} as const

export interface ButtonStyleProps {
  variant?: keyof typeof variants
  size?: keyof typeof sizes
  fullWidth?: boolean
}

export function buttonStyles({
  variant = 'primary',
  size = 'md',
  fullWidth,
}: ButtonStyleProps = {}) {
  return cn(
    'inline-flex shrink-0 items-center justify-center gap-2 rounded-full font-semibold tracking-wide transition duration-300 ease-soft active:scale-[0.98]',
    variants[variant],
    sizes[size],
    fullWidth && 'w-full',
  )
}
