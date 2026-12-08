import { useEffect, useState } from 'react'

/** Indica si la página se desplazó más allá de `offset` píxeles. */
export function useScrolledPast(offset: number) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > offset)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [offset])

  return scrolled
}
