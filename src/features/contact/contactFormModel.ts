import { services } from '@/content/services'
import { formatIsoDate, todayIsoDate } from '@/lib/date'

export const OTHER_SERVICE = 'otro'

export const serviceOptions = [
  ...services.map(({ id, title }) => ({ value: id, label: title })),
  { value: OTHER_SERVICE, label: 'Otro / todavía no sé' },
]

export interface ContactFormValues {
  name: string
  serviceId: string
  date: string
  place: string
  message: string
}

export type ContactField = keyof ContactFormValues
export type ContactFormErrors = Partial<Record<ContactField, string>>

export const MESSAGE_MAX_LENGTH = 500

export function readContactForm(form: HTMLFormElement): ContactFormValues {
  const data = new FormData(form)
  const read = (field: ContactField) => String(data.get(field) ?? '').trim()

  return {
    name: read('name'),
    serviceId: read('serviceId'),
    date: read('date'),
    place: read('place'),
    message: read('message'),
  }
}

export function validateContactForm(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {}

  if (values.name.length < 2) errors.name = 'Contame tu nombre para poder responderte.'
  if (!values.serviceId) errors.serviceId = 'Elegí el servicio que te interesa.'
  if (values.date && values.date < todayIsoDate())
    errors.date = 'La fecha no puede ser anterior a hoy.'
  if (values.message.length > MESSAGE_MAX_LENGTH) {
    errors.message = `El mensaje puede tener hasta ${MESSAGE_MAX_LENGTH} caracteres.`
  }

  return errors
}

/** Arma el texto que se envía por WhatsApp. */
export function buildBookingMessage(values: ContactFormValues) {
  const service = serviceOptions.find((option) => option.value === values.serviceId)

  const details = [
    `• Servicio: ${service?.label ?? 'A definir'}`,
    values.date && `• Fecha: ${formatIsoDate(values.date)}`,
    values.place && `• Lugar: ${values.place}`,
  ].filter(Boolean)

  return [
    `¡Hola! Soy ${values.name} y quiero consultar por un turno.`,
    '',
    ...details,
    ...(values.message ? ['', values.message] : []),
  ].join('\n')
}
