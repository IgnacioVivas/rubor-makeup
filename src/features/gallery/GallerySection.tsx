import { InstagramLogo } from '@phosphor-icons/react'
import { useCallback, useState } from 'react'
import { Accent } from '@/components/ui/Accent'
import { ButtonLink } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { site } from '@/config/site'
import { gallery } from '@/content/gallery'
import { cn } from '@/lib/cn'
import { GalleryLightbox } from './GalleryLightbox'
import { GalleryTile } from './GalleryTile'

export function GallerySection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const closeLightbox = useCallback(() => setOpenIndex(null), [])

  return (
    <Section id="portfolio">
      <Container>
        <Reveal className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading
            id="portfolio-title"
            eyebrow="Portfolio"
            title={
              <>
                Trabajos <Accent>recientes</Accent>
              </>
            }
            description="Pieles luminosas, miradas con intención y color en su justa medida."
          />
          <ButtonLink
            href={site.instagram.url}
            external
            variant="outline"
            className="self-start md:self-auto"
          >
            <InstagramLogo size={20} />
            Más en Instagram
          </ButtonLink>
        </Reveal>

        <ul className="mt-12 grid grid-flow-dense grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {gallery.map((item, index) => (
            <li key={item.id} className={cn(item.wide && 'col-span-2')}>
              <Reveal delay={(index % 4) * 80} className="h-full">
                <GalleryTile item={item} onOpen={() => setOpenIndex(index)} />
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>

      <GalleryLightbox
        items={gallery}
        index={openIndex}
        onIndexChange={setOpenIndex}
        onClose={closeLightbox}
      />
    </Section>
  )
}
