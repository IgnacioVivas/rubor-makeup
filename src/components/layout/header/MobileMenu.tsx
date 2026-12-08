import { InstagramLogo, WhatsappLogo, X } from '@phosphor-icons/react'
import { ButtonLink } from '@/components/ui/Button'
import { navLinks, site } from '@/config/site'
import { useModalDialog } from '@/hooks/useModalDialog'
import { buildWhatsAppUrl } from '@/lib/whatsapp'
import { Logo } from '../Logo'

interface MobileMenuProps {
  open: boolean
  onClose: () => void
}

export function MobileMenu({ open, onClose }: MobileMenuProps) {
  const { ref, close } = useModalDialog(open, onClose)

  return (
    <dialog
      ref={ref}
      id="mobile-menu"
      aria-label="Menú"
      className="m-0 h-dvh max-h-none w-full max-w-none bg-ivory text-ink backdrop:bg-transparent open:flex open:flex-col lg:hidden"
    >
      <div className="flex h-20 shrink-0 items-center justify-between px-5 sm:px-8">
        <Logo onClick={close} />
        <button
          type="button"
          onClick={close}
          aria-label="Cerrar menú"
          className="-mr-2 grid size-11 place-items-center rounded-full transition hover:bg-cream"
        >
          <X size={24} />
        </button>
      </div>

      <nav aria-label="Menú móvil" className="flex flex-1 flex-col justify-center px-5 sm:px-8">
        <ol className="space-y-2">
          {navLinks.map(({ id, label }, index) => (
            <li key={id}>
              <a
                href={`#${id}`}
                onClick={close}
                className="group flex items-baseline gap-4 py-2 font-display text-4xl font-light sm:text-5xl"
              >
                <span className="font-sans text-xs font-bold text-rose tabular-nums">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="transition group-hover:translate-x-1 group-hover:italic">
                  {label}
                </span>
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <div className="space-y-5 border-t border-ink/10 px-5 py-8 sm:px-8">
        <ButtonLink href="#contacto" onClick={close} size="lg" fullWidth>
          Reservá tu fecha
        </ButtonLink>
        <div className="flex justify-center gap-6 text-sm font-medium text-muted">
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2"
          >
            <WhatsappLogo size={20} /> WhatsApp
          </a>
          <a
            href={site.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2"
          >
            <InstagramLogo size={20} /> Instagram
          </a>
        </div>
      </div>
    </dialog>
  )
}
