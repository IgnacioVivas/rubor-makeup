import { Accent } from '@/components/ui/Accent'
import { Container } from '@/components/ui/Container'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { services } from '@/content/services'
import { ServiceCard } from './ServiceCard'

export function ServicesSection() {
  return (
    <Section id="servicios" className="bg-cream">
      <Container>
        <Reveal>
          <SectionHeading
            id="servicios-title"
            eyebrow="Servicios"
            align="center"
            title={
              <>
                Un look para cada <Accent>ocasión</Accent>
              </>
            }
            description="Cada servicio incluye asesoramiento personalizado y productos profesionales. Elegí el tuyo y reservá tu fecha."
          />
        </Reveal>

        {/* En mobile es un carrusel con scroll-snap; desde tablet, una grilla. */}
        <ul className="-mx-5 mt-14 scrollbar-none flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 xl:grid-cols-4">
          {services.map((service, index) => (
            <li key={service.id} className="w-[82%] shrink-0 snap-center sm:w-auto">
              <Reveal delay={index * 100} className="h-full">
                <ServiceCard service={service} />
              </Reveal>
            </li>
          ))}
        </ul>

        <p className="mt-8 text-center text-sm text-muted">
          Valores de referencia. Pueden variar según la fecha, el horario y el traslado.
        </p>
      </Container>
    </Section>
  )
}
