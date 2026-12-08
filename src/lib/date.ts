/** Fecha local de hoy en formato `YYYY-MM-DD` (el que usa <input type="date">). */
export const todayIsoDate = () => new Date().toLocaleDateString('en-CA')

const displayFormatter = new Intl.DateTimeFormat('es-AR', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  year: 'numeric',
})

/** Convierte `YYYY-MM-DD` en un texto legible, p. ej. "sábado, 20 de marzo de 2027". */
export function formatIsoDate(isoDate: string) {
  const [year, month, day] = isoDate.split('-').map(Number)
  return displayFormatter.format(new Date(year, month - 1, day))
}
