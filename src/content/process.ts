import { CalendarHeart, ChatCircleDots, HandHeart, PaintBrush } from '@phosphor-icons/react'
import type { ProcessStep } from '@/types/content'

export const processSteps: ProcessStep[] = [
  {
    title: 'Conversamos',
    description:
      'Me contás sobre tu evento, tu vestuario y cómo te imaginás. Reservamos la fecha con una seña.',
    icon: ChatCircleDots,
  },
  {
    title: 'Prueba de maquillaje',
    description:
      'Probamos el look, ajustamos detalles y elegimos cada producto juntas, sin apuros.',
    icon: PaintBrush,
  },
  {
    title: 'Tu gran día',
    description:
      'Llego puntual a donde estés, con todo listo para que solo te ocupes de disfrutar.',
    icon: CalendarHeart,
  },
  {
    title: 'Retoque y kit',
    description:
      'Te dejo un kit de retoque pensado para tu piel, para que el look dure hasta el final.',
    icon: HandHeart,
  },
]
