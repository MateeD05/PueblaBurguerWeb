import { useState } from 'react'
import { Beef } from 'lucide-react'

/** Imagen con fallback oscuro si la foto no carga (sin conexión, link caído, etc.). */
export default function SafeImage({ src, alt, className = '', ...props }) {
  const [failed, setFailed] = useState(false)

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex items-center justify-center bg-linear-to-br from-carbon-2 via-carbon to-mate ${className}`}
      >
        <Beef className="size-10 text-cheddar/40" aria-hidden />
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className={`object-cover ${className}`}
      {...props}
    />
  )
}
