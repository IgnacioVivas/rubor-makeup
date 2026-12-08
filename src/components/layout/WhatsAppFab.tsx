import { WhatsappLogo } from '@phosphor-icons/react'
import { useIsElementVisible } from '@/hooks/useIsElementVisible'
import { useScrolledPast } from '@/hooks/useScrolledPast'
import { cn } from '@/lib/cn'
import { buildWhatsAppUrl } from '@/lib/whatsapp'

/**
 * Acceso directo a WhatsApp: aparece al dejar atrás la portada y se oculta
 * en la sección de contacto, donde el formulario ya cumple esa función.
 */
export function WhatsAppFab() {
  const pastHero = useScrolledPast(640)
  const contactVisible = useIsElementVisible('contacto')
  const visible = pastHero && !contactVisible

  return (
    <a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escribir por WhatsApp"
      tabIndex={visible ? undefined : -1}
      aria-hidden={!visible || undefined}
      className={cn(
        'fixed right-4 bottom-4 z-40 grid size-14 place-items-center rounded-full bg-[#25d366] text-white shadow-lg shadow-ink/20 transition duration-500 ease-soft hover:scale-105 sm:right-6 sm:bottom-6',
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-6 opacity-0',
      )}
    >
      <WhatsappLogo size={30} weight="fill" />
    </a>
  )
}
