import { ArrowRight } from '@phosphor-icons/react'
import portrait from '@/assets/images/about/portrait.webp'
import blush from '@/assets/images/decor/blush-b.webp'
import { Accent } from '@/components/ui/Accent'
import { Container } from '@/components/ui/Container'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { site } from '@/config/site'
import { aboutParagraphs } from '@/content/about'
import { AboutStats } from './AboutStats'

const firstName = site.artist.split(' ')[0]

export function AboutSection() {
  return (
    <Section id="sobre-mi" className="overflow-hidden">
      <Container className="grid items-center gap-16 lg:grid-cols-2 lg:gap-20">
        <Reveal className="relative mx-auto w-full max-w-md lg:max-w-none">
          <img
            src={blush}
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="pointer-events-none absolute -bottom-20 -left-24 w-[24rem] max-w-none -rotate-12 opacity-80 select-none lg:w-[30rem]"
          />
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem] bg-cream">
            <img
              src={portrait}
              alt={`${site.artist}, maquilladora profesional`}
              width={800}
              height={693}
              loading="lazy"
              decoding="async"
              className="size-full object-cover object-[50%_20%]"
            />
          </div>
          <p className="absolute -right-3 bottom-8 rounded-2xl bg-ivory px-5 py-4 shadow-xl sm:-right-6">
            <span className="block font-display text-xl italic">{site.artist}</span>
            <span className="text-sm text-muted">{site.role}</span>
          </p>
        </Reveal>

        <Reveal delay={150}>
          <SectionHeading
            id="sobre-mi-title"
            eyebrow="Sobre mí"
            title={
              <>
                Hola, soy {firstName}. <Accent>Maquillo para que te reconozcas.</Accent>
              </>
            }
          />
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-pretty text-muted">
            {aboutParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <AboutStats />

          <a
            href="#servicios"
            className="group mt-8 inline-flex items-center gap-2 font-semibold text-berry"
          >
            Conocé los servicios
            <ArrowRight size={18} className="transition group-hover:translate-x-1" />
          </a>
        </Reveal>
      </Container>
    </Section>
  )
}
