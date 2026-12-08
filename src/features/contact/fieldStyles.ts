import { cn } from '@/lib/cn'
import type { ContactField } from './contactFormModel'

export const fieldClass = cn(
  'w-full rounded-2xl border border-ink/10 bg-white/70 px-4 py-3.5 text-base text-ink transition',
  'placeholder:text-muted/60 hover:border-ink/25 focus:border-rose focus:bg-white focus:ring-4 focus:ring-blush/30 focus:outline-none',
  'aria-invalid:border-rose aria-invalid:ring-4 aria-invalid:ring-rose/10',
)

export const fieldId = (field: ContactField) => `contact-${field}`

/** Atributos que identifican un control y lo conectan con su mensaje de error. */
export function fieldProps(field: ContactField, error?: string) {
  const id = fieldId(field)
  return {
    id,
    name: field,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': error ? `${id}-error` : undefined,
  }
}
