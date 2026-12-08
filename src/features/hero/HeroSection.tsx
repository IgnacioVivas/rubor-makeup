import { ArrowDown, Check } from '@phosphor-icons/react'
import { Accent } from '@/components/ui/Accent'
import { ButtonLink } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { site } from '@/config/site'
import { HeroMedia } from './HeroMedia'

const highlights = ['Prueba previa', 'A domicilio', 'Larga duración']

export function HeroSection() {
  return (
    <section
      id="inicio"
      aria-labelledby="inicio-title"
      className="relative overflow-hidden pt-28 pb-20 sm:pt-32 lg:flex lg:min-h-svh lg:items-center lg:pt-24 lg:pb-16"
    >
      <Container className="grid items-center gap-16 lg:grid-cols-[1.1fr_1fr] lg:gap-10">
        <div className="animate-fade-up">
          <Eyebrow>
            {site.role} · {site.city}
          </Eyebrow>

          <h1
            id="inicio-title"
            className="mt-6 font-display text-[3.4rem] leading-[0.95] font-light tracking-tight text-balance sm:text-7xl xl:text-[5.75rem]"
          >
            Tu piel, tu luz, <Accent>tu momento.</Accent>
          </h1>

          <p className="mt-7 max-w-lg text-lg leading-relaxed text-pretty text-muted">
            Maquillaje para novias, eventos y producciones con mirada editorial: luminoso, duradero
            y pensado para que te reconozcas en cada foto.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="#contacto" size="lg">
              Reservá tu fecha
            </ButtonLink>
            <ButtonLink href="#portfolio" size="lg" variant="outline">
              Ver portfolio
              <ArrowDown size={18} />
            </ButtonLink>
          </div>

          <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium text-muted">
            {highlights.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="grid size-5 place-items-center rounded-full bg-blush/40 text-berry">
                  <Check size={12} weight="bold" />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="animate-fade-up [animation-delay:200ms]">
          <HeroMedia />
        </div>
      </Container>
    </section>
  )
}
