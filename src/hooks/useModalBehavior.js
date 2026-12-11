import { useEffect } from 'react'

/** Bloquea el scroll del body y cierra con Escape mientras el modal/drawer está abierto. */
export function useModalBehavior(open, onClose) {
  useEffect(() => {
    if (!open) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])
}
