import { site } from '@/config/site'

const DEFAULT_MESSAGE = `¡Hola ${site.artist.split(' ')[0]}! Quiero consultar por un turno de maquillaje.`

export function buildWhatsAppUrl(message: string = DEFAULT_MESSAGE) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`
}
