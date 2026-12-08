import { useRef, type TouchEvent } from 'react'

const MIN_DISTANCE = 50

/** Detecta deslizamientos horizontales en pantallas táctiles. */
export function useSwipe(onSwipeLeft: () => void, onSwipeRight: () => void) {
  const startX = useRef<number | null>(null)

  const onTouchStart = (event: TouchEvent) => {
    startX.current = event.touches[0].clientX
  }

  const onTouchEnd = (event: TouchEvent) => {
    if (startX.current === null) return
    const distance = event.changedTouches[0].clientX - startX.current
    startX.current = null
    if (distance <= -MIN_DISTANCE) onSwipeLeft()
    if (distance >= MIN_DISTANCE) onSwipeRight()
  }

  return { onTouchStart, onTouchEnd }
}
