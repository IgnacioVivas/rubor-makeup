import { List } from '@phosphor-icons/react'
import { useCallback, useState } from 'react'
import { ButtonLink } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { navLinks } from '@/config/site'
import { useActiveSection } from '@/hooks/useActiveSection'
import { useScrolledPast } from '@/hooks/useScrolledPast'
import { cn } from '@/lib/cn'
import { Logo } from '../Logo'
import { DesktopNav } from './DesktopNav'
import { MobileMenu } from './MobileMenu'

const trackedSections = ['inicio', ...navLinks.map((link) => link.id), 'contacto']

export function Header() {
  const scrolled = useScrolledPast(24)
  const activeId = useActiveSection(trackedSections)
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = useCallback(() => setMenuOpen(false), [])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-soft',
        scrolled
          ? 'bg-ivory/85 shadow-[0_1px_0_rgb(43_30_28/0.08)] backdrop-blur-lg'
          : 'bg-transparent',
      )}
    >
      <Container
        className={cn(
          'flex items-center justify-between transition-all duration-500',
          scrolled ? 'h-16' : 'h-20',
        )}
      >
        <Logo />
        <DesktopNav activeId={activeId} />

        <div className="flex items-center gap-2">
          <div className="hidden sm:block">
            <ButtonLink href="#contacto" size="sm">
              Reservar turno
            </ButtonLink>
          </div>
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Abrir menú"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className="-mr-2 grid size-11 place-items-center rounded-full transition hover:bg-cream lg:hidden"
          >
            <List size={26} />
          </button>
        </div>
      </Container>

      <MobileMenu open={menuOpen} onClose={closeMenu} />
    </header>
  )
}
