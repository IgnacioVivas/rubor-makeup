import { Sparkle } from '@phosphor-icons/react'
import { Marquee } from '@/components/ui/Marquee'
import { specialties } from '@/content/about'

export function SpecialtiesStrip() {
  return (
    <div className="bg-ink py-6 font-display text-2xl font-light text-ivory italic sm:py-8 sm:text-3xl">
      <h2 className="sr-only">Especialidades</h2>
      <Marquee
        items={specialties}
        separator={<Sparkle size={18} weight="fill" className="text-blush" />}
      />
    </div>
  )
}
