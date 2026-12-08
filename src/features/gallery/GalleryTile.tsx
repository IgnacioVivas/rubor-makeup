import { MagnifyingGlassPlus } from '@phosphor-icons/react'
import { cn } from '@/lib/cn'
import type { GalleryItem } from '@/types/content'

interface GalleryTileProps {
  item: GalleryItem
  onOpen: () => void
}

export function GalleryTile({ item, onOpen }: GalleryTileProps) {
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`Ampliar foto: ${item.caption}`}
      className={cn(
        'group relative block size-full overflow-hidden rounded-3xl bg-nude',
        item.wide ? 'aspect-[2/1] lg:aspect-auto' : 'aspect-square',
      )}
    >
      <img
        src={item.src}
        alt={item.alt}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 size-full object-cover transition duration-700 ease-soft group-hover:scale-105"
      />
      <span
        aria-hidden="true"
        className="absolute inset-0 bg-linear-to-t from-ink/70 via-ink/0 to-ink/0 opacity-80 transition duration-500 group-hover:opacity-100 lg:opacity-0"
      />
      <span className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3 text-left text-ivory transition duration-500 ease-soft lg:translate-y-2 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100">
        <span className="font-display text-lg italic sm:text-xl">{item.caption}</span>
        <MagnifyingGlassPlus size={22} className="hidden shrink-0 sm:block" />
      </span>
    </button>
  )
}
