import { Accent } from '@/components/ui/Accent'
import { Container } from '@/components/ui/Container'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { processSteps } from '@/content/process'
import { ProcessStepCard } from './ProcessStepCard'

export function ProcessSection() {
  return (
    <Section id="proceso" className="bg-ink text-ivory">
      <Container>
        <Reveal>
          <SectionHeading
            id="proceso-title"
            eyebrow="Cómo trabajo"
            tone="light"
            title={
              <>
                Del primer mensaje <Accent tone="light">al último baile</Accent>
              </>
            }
            description="Un proceso simple y acompañado, para que llegues al día de tu evento tranquila y segura."
          />
        </Reveal>

        <ol className="mt-16 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step, index) => (
            <li key={step.title}>
              <Reveal delay={index * 120}>
                <ProcessStepCard step={step} number={index + 1} />
              </Reveal>
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  )
}
