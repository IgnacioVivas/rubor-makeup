import { Check, Timer } from '@phosphor-icons/react'
import { ButtonLink } from '@/components/ui/Button'
import { cn } from '@/lib/cn'
import { formatPrice } from '@/lib/format'
import { useBookingStore } from '@/store/bookingStore'
import type { Service } from '@/types/content'

interface ServiceCardProps {
  service: Service
  className?: string
}

export function ServiceCard({ service, className }: ServiceCardProps) {
  const setServiceId = useBookingStore((state) => state.setServiceId)
  const { id, title, summary, includes, duration, priceFrom, image, imageAlt, featured } = service

  return (
    <article
      className={cn(
        'group flex h-full flex-col overflow-hidden rounded-[2rem] bg-ivory ring-1 ring-ink/5 transition duration-500 ease-soft hover:-translate-y-1 hover:shadow-2xl hover:shadow-berry/10',
        className,
      )}
    >
      <div className="relative aspect-[5/4] overflow-hidden bg-nude">
        <img
          src={image}
          alt={imageAlt}
          width={640}
          height={800}
          loading="lazy"
          decoding="async"
          className="size-full object-cover transition duration-700 ease-soft group-hover:scale-105"
        />
        {featured && (
          <span className="absolute top-4 left-4 rounded-full bg-ivory/90 px-3 py-1.5 text-xs font-bold tracking-wider text-berry uppercase backdrop-blur">
            Más elegido
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <h3 className="font-display text-2xl font-normal">{title}</h3>
        <p className="mt-3 leading-relaxed text-pretty text-muted">{summary}</p>

        <ul className="mt-5 space-y-2.5 text-sm">
          {includes.map((item) => (
            <li key={item} className="flex gap-2.5">
              <Check size={16} weight="bold" className="mt-0.5 shrink-0 text-rose" />
              {item}
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-7">
          <div className="flex items-end justify-between gap-3 border-t border-ink/10 pt-5">
            <p className="flex items-center gap-1.5 text-sm text-muted">
              <Timer size={16} className="shrink-0" />
              {duration}
            </p>
            <p className="text-right">
              <span className="block text-xs text-muted">desde</span>
              <span className="font-display text-xl">{formatPrice(priceFrom)}</span>
            </p>
          </div>
          <ButtonLink
            href="#contacto"
            onClick={() => setServiceId(id)}
            aria-label={`Reservar ${title}`}
            variant={featured ? 'primary' : 'outline'}
            fullWidth
            className="mt-5"
          >
            Reservar
          </ButtonLink>
        </div>
      </div>
    </article>
  )
}
