import { Accent } from '@/components/ui/Accent'
import { Container } from '@/components/ui/Container'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { ContactDetails } from './ContactDetails'
import { ContactForm } from './ContactForm'

export function ContactSection() {
  return (
    <Section id="contacto" className="bg-cream">
      <Container className="grid gap-14 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
        <Reveal>
          <SectionHeading
            id="contacto-title"
            eyebrow="Contacto"
            title={
              <>
                Reservá tu <Accent>fecha</Accent>
              </>
            }
            description="Contame qué estás planeando y te respondo con disponibilidad y presupuesto, normalmente en el día."
          />
          <ContactDetails />
        </Reveal>

        <Reveal delay={150}>
          <ContactForm />
        </Reveal>
      </Container>
    </Section>
  )
}
