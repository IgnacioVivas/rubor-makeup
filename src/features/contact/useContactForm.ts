import { useState, type FormEvent } from 'react'
import { buildWhatsAppUrl } from '@/lib/whatsapp'
import { useBookingStore } from '@/store/bookingStore'
import {
  buildBookingMessage,
  readContactForm,
  validateContactForm,
  type ContactField,
  type ContactFormErrors,
} from './contactFormModel'

export function useContactForm() {
  const serviceId = useBookingStore((state) => state.serviceId)
  const setServiceId = useBookingStore((state) => state.setServiceId)
  const [errors, setErrors] = useState<ContactFormErrors>({})
  const [sent, setSent] = useState(false)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    const values = readContactForm(form)
    const nextErrors = validateContactForm(values)
    setErrors(nextErrors)

    const firstInvalid = Object.keys(nextErrors)[0]
    if (firstInvalid) {
      setSent(false)
      ;(form.elements.namedItem(firstInvalid) as HTMLElement | null)?.focus()
      return
    }

    window.open(buildWhatsAppUrl(buildBookingMessage(values)), '_blank', 'noopener,noreferrer')
    setSent(true)
  }

  /** Borra el error de un campo en cuanto la persona lo corrige. */
  const clearError = (field: ContactField) => {
    if (!errors[field]) return
    setErrors(({ [field]: _removed, ...rest }) => rest)
  }

  return { serviceId, setServiceId, errors, sent, handleSubmit, clearError }
}
