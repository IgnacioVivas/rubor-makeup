import { CaretLeft, CaretRight, X } from '@phosphor-icons/react'
import type { KeyboardEvent } from 'react'
import { useModalDialog } from '@/hooks/useModalDialog'
import { useSwipe } from '@/hooks/useSwipe'
import type { GalleryItem } from '@/types/content'

interface GalleryLightboxProps {
  items: GalleryItem[]
  index: number | null
  onIndexChange: (index: number) => void
  onClose: () => void
}

const navButtonClass =
  'grid size-12 place-items-center rounded-full bg-ivory/10 text-ivory backdrop-blur transition hover:bg-ivory hover:text-ink'

export function GalleryLightbox({ items, index, onIndexChange, onClose }: GalleryLightboxProps) {
  const { ref, close, handleBackdropClick } = useModalDialog(index !== null, onClose)

  const total = items.length
  const showPrevious = () => index !== null && onIndexChange((index - 1 + total) % total)
  const showNext = () => index !== null && onIndexChange((index + 1) % total)
  const swipe = useSwipe(showNext, showPrevious)

  const handleKeyDown = (event: KeyboardEvent<HTMLDialogElement>) => {
    if (event.key === 'ArrowLeft') showPrevious()
    if (event.key === 'ArrowRight') showNext()
  }

  const item = index === null ? null : items[index]
  const position = (index ?? 0) + 1

  return (
    <dialog
      ref={ref}
      aria-label="Galería ampliada"
      onClick={handleBackdropClick}
      onKeyDown={handleKeyDown}
      className="m-0 h-dvh max-h-none w-full max-w-none bg-transparent px-4 py-20 text-ivory open:flex open:items-center open:justify-center sm:px-24"
      {...swipe}
    >
      {item && (
        <>
          <figure className="flex max-h-full flex-col items-center">
            <img
              key={item.id}
              src={item.src}
              alt={item.alt}
              className="max-h-[75dvh] w-auto max-w-full animate-fade-in rounded-2xl object-contain shadow-2xl"
            />
            <figcaption className="mt-5 flex items-baseline gap-4">
              <span className="font-display text-xl italic">{item.caption}</span>
              <span className="text-sm text-ivory/60 tabular-nums">
                {position} / {total}
              </span>
            </figcaption>
          </figure>

          <button
            type="button"
            onClick={close}
            aria-label="Cerrar galería"
            className={`${navButtonClass} absolute top-4 right-4`}
          >
            <X size={22} />
          </button>
          <button
            type="button"
            onClick={showPrevious}
            aria-label="Foto anterior"
            className={`${navButtonClass} absolute bottom-6 left-1/2 -translate-x-[calc(100%+0.5rem)] sm:top-1/2 sm:bottom-auto sm:left-6 sm:translate-x-0 sm:-translate-y-1/2`}
          >
            <CaretLeft size={22} />
          </button>
          <button
            type="button"
            onClick={showNext}
            aria-label="Foto siguiente"
            className={`${navButtonClass} absolute right-1/2 bottom-6 translate-x-[calc(100%+0.5rem)] sm:top-1/2 sm:right-6 sm:bottom-auto sm:translate-x-0 sm:-translate-y-1/2`}
          >
            <CaretRight size={22} />
          </button>
        </>
      )}
    </dialog>
  )
}
