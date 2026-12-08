import { useEffect, useRef, type MouseEvent } from 'react'

/**
 * Sincroniza un <dialog> nativo con un estado de React.
 * El navegador se encarga del foco, de la tecla Escape y del fondo inerte.
 */
export function useModalDialog(open: boolean, onClose: () => void) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    dialog.addEventListener('close', onClose)
    return () => dialog.removeEventListener('close', onClose)
  }, [onClose])

  /**
   * Cierra el diálogo en el acto (sin esperar al render), para que un enlace
   * de ancla pueda desplazar la página apenas se libera el bloqueo de scroll.
   */
  const close = () => ref.current?.close()

  /** Cierra al hacer clic en el fondo (fuera del contenido). */
  const handleBackdropClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget) close()
  }

  return { ref, close, handleBackdropClick }
}
