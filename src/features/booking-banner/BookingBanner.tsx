import { WhatsappLogo } from '@phosphor-icons/react'
import contour from '@/assets/images/cta/contour.webp'
import { Accent } from '@/components/ui/Accent'
import { ButtonLink } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { Reveal } from '@/components/ui/Reveal'
import { buildWhatsAppUrl } from '@/lib/whatsapp'

export function BookingBanner() {
  return (
    <aside aria-labelledby="agenda-title" className="py-6 sm:py-10">
      <Container>
        <Reveal>
          <div className="relative isolate overflow-hidden rounded-[2.5rem] bg-ink px-6 py-16 text-ivory sm:px-12 sm:py-20 lg:px-16 lg:py-24">
            <img
              src={contour}
              alt=""
              aria-hidden="true"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 -z-10 size-full object-cover object-[70%_center] opacity-60 sm:opacity-100"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 -z-10 bg-linear-to-r from-ink via-ink/85 to-ink/10"
            />

            <div className="max-w-xl">
              <Eyebrow tone="light">Agenda 2027</Eyebrow>
              <h2
                id="agenda-title"
                className="mt-5 font-display text-4xl leading-[1.05] font-light text-balance sm:text-5xl"
              >
                Las fechas de temporada <Accent tone="light">vuelan.</Accent>
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-ivory/75">
                Novias y eventos de septiembre a diciembre se reservan con meses de anticipación.
                Consultá disponibilidad sin compromiso.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <ButtonLink href={buildWhatsAppUrl()} external variant="light" size="lg">
                  <WhatsappLogo size={22} />
                  Consultar por WhatsApp
                </ButtonLink>
                <ButtonLink href="#contacto" variant="outlineLight" size="lg">
                  Completar formulario
                </ButtonLink>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </aside>
  )
}
