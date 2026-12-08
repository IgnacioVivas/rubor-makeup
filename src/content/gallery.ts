import img01 from '@/assets/images/gallery/01.webp'
import img02 from '@/assets/images/gallery/02.webp'
import img03 from '@/assets/images/gallery/03.webp'
import img04 from '@/assets/images/gallery/04.webp'
import img05 from '@/assets/images/gallery/05.webp'
import img06 from '@/assets/images/gallery/06.webp'
import img07 from '@/assets/images/gallery/07.webp'
import img08 from '@/assets/images/gallery/08.webp'
import img09 from '@/assets/images/gallery/09.webp'
import type { GalleryItem } from '@/types/content'

/** El orden está pensado para que la grilla cierre en filas completas. */
export const gallery: GalleryItem[] = [
  {
    id: 'glow',
    src: img01,
    caption: 'Glow rosado',
    alt: 'Rubor coral aplicado con pincel sobre piel luminosa',
    wide: true,
  },
  {
    id: 'mirada',
    src: img02,
    caption: 'Mirada satinada',
    alt: 'Primer plano de un ojo con sombra rosa satinada y pestañas',
  },
  {
    id: 'contour',
    src: img03,
    caption: 'Contorno esculpido',
    alt: 'Rostro con líneas de contorno antes de difuminar',
  },
  {
    id: 'coral',
    src: img04,
    caption: 'Labios coral',
    alt: 'Labial coral brillante aplicado con precisión',
  },
  {
    id: 'novia',
    src: img06,
    caption: 'Recogido y piel de novia',
    alt: 'Novia con recogido y maquillaje en tonos tierra',
    wide: true,
  },
  {
    id: 'turquesa',
    src: img05,
    caption: 'Delineado turquesa',
    alt: 'Delineado de color turquesa sobre el párpado',
  },
  {
    id: 'pixie',
    src: img07,
    caption: 'Editorial pixie',
    alt: 'Modelo de pelo corto platinado con mirada ahumada',
  },
  {
    id: 'nude',
    src: img08,
    caption: 'Nude natural',
    alt: 'Labios en tono nude con acabado natural',
  },
  {
    id: 'luz',
    src: img09,
    caption: 'Piel de seda',
    alt: 'Retrato con piel luminosa y pincel de iluminador',
    wide: true,
  },
]
