import { CalendarHeart } from '@phosphor-icons/react'
import blush from '@/assets/images/decor/blush-a.webp'
import heroDetail from '@/assets/images/hero/hero-detail.webp'
import hero1160 from '@/assets/images/hero/hero-1160.webp'
import hero720 from '@/assets/images/hero/hero-720.webp'

/** Composición visual de la portada: foto en arco, detalle flotante y polvo de rubor. */
export function HeroMedia() {
  return (
    <div className="relative mx-auto w-full max-w-md lg:ml-auto lg:max-w-none">
      <img
        src={blush}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute top-0 -right-24 w-[26rem] max-w-none rotate-12 opacity-80 select-none sm:-right-32 lg:w-[34rem]"
      />

      <div className="relative aspect-[4/5] overflow-hidden rounded-tl-[50%_40%] rounded-tr-[50%_40%] rounded-b-[2.5rem] bg-cream shadow-2xl shadow-berry/15 lg:ml-12">
        <img
          src={hero1160}
          srcSet={`${hero720} 720w, ${hero1160} 1160w`}
          sizes="(min-width: 1024px) 40vw, 90vw"
          alt="Rostro con rubor rosado aplicado con un pincel grande"
          width={1160}
          height={1080}
          fetchPriority="high"
          className="size-full object-cover object-[42%_center]"
        />
      </div>

      <img
        src={heroDetail}
        alt=""
        aria-hidden="true"
        width={400}
        height={400}
        className="absolute -bottom-6 -left-3 size-28 animate-float rounded-full border-[6px] border-ivory object-cover shadow-xl sm:size-36 lg:-left-4 lg:size-44"
      />

      <p className="absolute top-[18%] -right-2 flex items-center gap-2 rounded-full bg-ivory/90 px-4 py-2.5 text-sm font-semibold shadow-lg backdrop-blur sm:-right-6 lg:-right-8">
        <CalendarHeart size={20} weight="duotone" className="text-rose" />
        Agenda 2027 abierta
      </p>
    </div>
  )
}
