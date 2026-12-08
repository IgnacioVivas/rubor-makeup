import type { NavLink } from '@/types/content'

/** Datos del negocio: editar acá para actualizar todo el sitio. */
export const site = {
  brand: 'Rubor',
  artist: 'Julieta Moreno',
  role: 'Maquilladora profesional',
  city: 'Córdoba',
  serviceArea: 'Estudio en Nueva Córdoba y atención a domicilio',
  hours: 'Lunes a sábado, de 9 a 20 h',
  /** Número en formato internacional, sin "+" ni espacios (lo usa wa.me). */
  whatsapp: '5493510000000',
  phoneDisplay: '+54 9 351 000-0000',
  email: 'hola@rubormakeup.com.ar',
  instagram: {
    handle: '@rubor.makeup',
    url: 'https://www.instagram.com/rubor.makeup',
  },
} as const

export const navLinks: NavLink[] = [
  { id: 'sobre-mi', label: 'Sobre mí' },
  { id: 'servicios', label: 'Servicios' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'proceso', label: 'Proceso' },
  { id: 'preguntas', label: 'Preguntas' },
]
