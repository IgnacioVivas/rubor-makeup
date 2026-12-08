import bridal from '@/assets/images/services/bridal.webp'
import classImage from '@/assets/images/services/class.webp'
import editorial from '@/assets/images/services/editorial.webp'
import social from '@/assets/images/services/social.webp'
import type { Service } from '@/types/content'

export const services: Service[] = [
  {
    id: 'novias',
    title: 'Novias',
    summary:
      'Un look que se siente tuyo, de la ceremonia al último baile. Incluye prueba previa para ajustar cada detalle.',
    includes: [
      'Prueba de maquillaje con anticipación',
      'Piel de larga duración, a prueba de lágrimas',
      'Pestañas postizas incluidas',
      'Kit de retoque para la noche',
    ],
    duration: 'Prueba + día del evento',
    priceFrom: 180000,
    image: bridal,
    imageAlt: 'Maquilladora preparando a una novia antes de la ceremonia',
    featured: true,
  },
  {
    id: 'social',
    title: 'Eventos sociales',
    summary:
      'Fiestas, quinceañeras, graduaciones e invitadas. Maquillaje pensado para tu vestuario y para la luz del lugar.',
    includes: [
      'Asesoramiento según vestuario e iluminación',
      'Pestañas incluidas',
      'Fijación de larga duración',
    ],
    duration: '60 a 75 min',
    priceFrom: 65000,
    image: social,
    imageAlt: 'Retrato con maquillaje social de piel luminosa',
  },
  {
    id: 'editorial',
    title: 'Producciones y editorial',
    summary:
      'Sesiones de fotos, campañas, video y alfombra roja. Trabajo junto a fotógrafos y estilistas.',
    includes: [
      'Look a medida del concepto',
      'Asistencia durante toda la sesión',
      'Cambios de look en el set',
    ],
    duration: 'Media jornada o jornada completa',
    priceFrom: 120000,
    image: editorial,
    imageAlt: 'Modelo de pelo corto con maquillaje editorial',
  },
  {
    id: 'clases',
    title: 'Clases de automaquillaje',
    summary:
      'Una clase personalizada para aprender a sacarle partido a tus productos y lucirte todos los días.',
    includes: [
      'Análisis de piel y colorimetría',
      'Rutina de día y de noche paso a paso',
      'Lista de productos según tu presupuesto',
    ],
    duration: '2 h 30 min',
    priceFrom: 90000,
    image: classImage,
    imageAlt: 'Pinceles, sombras y productos de maquillaje sobre fondo rosa',
  },
]
