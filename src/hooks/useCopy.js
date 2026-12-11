import { useCallback, useRef, useState } from 'react'

/** Copia al portapapeles con fallback para navegadores in-app (Instagram) sin Clipboard API. */
async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    const ta = document.createElement('textarea')
    ta.value = text
    ta.setAttribute('readonly', '')
    ta.style.position = 'fixed'
    ta.style.opacity = '0'
    document.body.appendChild(ta)
    ta.select()
    const ok = document.execCommand('copy')
    document.body.removeChild(ta)
    return ok
  }
}

/** const [copied, copy] = useCopy(); copy('texto') → copied queda true 2s. */
export function useCopy() {
  const [copied, setCopied] = useState(false)
  const timer = useRef()

  const copy = useCallback(async (text) => {
    const ok = await copyText(text)
    if (ok) {
      setCopied(true)
      clearTimeout(timer.current)
      timer.current = setTimeout(() => setCopied(false), 2000)
    }
    return ok
  }, [])

  return [copied, copy]
}
