import { ArrowRight } from '@phosphor-icons/react'
import { Accent } from '@/components/ui/Accent'
import { Container } from '@/components/ui/Container'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { faq } from '@/content/faq'
import { buildWhatsAppUrl } from '@/lib/whatsapp'
import { FaqItem } from './FaqItem'

export function FaqSection() {
  return (
    <Section id="preguntas">
      <Container className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            id="preguntas-title"
            eyebrow="Preguntas frecuentes"
            title={
              <>
                Todo lo que <Accent>querés saber</Accent>
              </>
            }
            description="Si tu duda no está acá, escribime y te respondo personalmente."
          />
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-8 inline-flex items-center gap-2 font-semibold text-berry"
          >
            Hacer una consulta
            <ArrowRight size={18} className="transition group-hover:translate-x-1" />
          </a>
        </Reveal>

        <Reveal delay={150} className="border-t border-ink/10">
          {faq.map((entry) => (
            <FaqItem key={entry.question} entry={entry} group="faq" />
          ))}
        </Reveal>
      </Container>
    </Section>
  )
}
