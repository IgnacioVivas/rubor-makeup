import { useEffect, useState } from 'react'

/** Indica si el elemento con el id dado está, aunque sea en parte, en pantalla. */
export function useIsElementVisible(id: string) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const element = document.getElementById(id)
    if (!element) return

    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting))
    observer.observe(element)
    return () => observer.disconnect()
  }, [id])

  return visible
}
