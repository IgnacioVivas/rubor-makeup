import { ArrowUpRight } from '@phosphor-icons/react'
import { Container } from '@/components/ui/Container'
import { navLinks, site } from '@/config/site'
import { contactChannels } from '@/content/contact'
import { Logo } from './Logo'

const currentYear = new Date().getFullYear()
const linkClass = 'text-ivory/70 transition-colors hover:text-ivory'

export function Footer() {
  return (
    <footer className="bg-ink text-ivory">
      <Container className="grid gap-12 py-16 sm:py-20 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.4fr]">
        <div className="max-w-sm">
          <Logo tone="light" />
          <p className="mt-5 leading-relaxed text-ivory/70">
            {site.role} en {site.city}. Novias, eventos y producciones con una mirada editorial.
          </p>
        </div>

        <nav aria-label="Secciones">
          <h2 className="text-xs font-bold tracking-[0.25em] text-blush uppercase">Explorar</h2>
          <ul className="mt-5 space-y-3">
            {navLinks.map(({ id, label }) => (
              <li key={id}>
                <a href={`#${id}`} className={linkClass}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-xs font-bold tracking-[0.25em] text-blush uppercase">Contacto</h2>
          <ul className="mt-5 space-y-3">
            {contactChannels.map(({ label, value, href }) => (
              <li key={label}>
                {href ? (
                  <a
                    href={href}
                    {...(href.startsWith('http') && {
                      target: '_blank',
                      rel: 'noopener noreferrer',
                    })}
                    className={`group inline-flex items-center gap-1 ${linkClass}`}
                  >
                    {value}
                    <ArrowUpRight
                      size={14}
                      className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </a>
                ) : (
                  <span className="text-ivory/70">{value}</span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </Container>

      <div className="border-t border-ivory/10">
        <Container className="flex flex-col items-center justify-between gap-3 py-6 text-sm text-ivory/50 sm:flex-row">
          <p>
            © {currentYear} {site.brand} Makeup · {site.city}, Argentina
          </p>
          <a href="#inicio" className="transition-colors hover:text-ivory">
            Volver arriba ↑
          </a>
        </Container>
      </div>
    </footer>
  )
}
