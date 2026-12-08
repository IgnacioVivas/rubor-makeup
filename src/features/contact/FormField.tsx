import type { ReactNode } from 'react'
import type { ContactField } from './contactFormModel'
import { fieldId } from './fieldStyles'

interface FormFieldProps {
  field: ContactField
  label: string
  error?: string
  optional?: boolean
  className?: string
  children: ReactNode
}

/** Etiqueta + control + mensaje de error, con los ids enlazados. */
export function FormField({ field, label, error, optional, className, children }: FormFieldProps) {
  const id = fieldId(field)

  return (
    <div className={className}>
      <label
        htmlFor={id}
        className="mb-2 flex items-baseline justify-between text-sm font-semibold"
      >
        {label}
        {optional && <span className="text-xs font-normal text-muted">Opcional</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-2 text-sm text-berry">
          {error}
        </p>
      )}
    </div>
  )
}
