/**
 * Etiqueta manuscrita estilo tiza (como los flyers de Instagram).
 * arrow: dirección de la flechita dibujada ('left' | 'right' | 'down' | 'up' | null).
 */
const ARROWS = {
  right: { path: 'M2 14C14 4 28 4 40 12m0 0l-8-1m8 1l-4 7', className: 'ml-1' },
  left: { path: 'M40 14C28 4 14 4 2 12m0 0l8-1m-8 1l4 7', className: 'mr-1 order-first' },
  down: { path: 'M10 2C2 14 4 26 12 38m0 0l-1-8m1 8l6-5', className: 'mt-0.5' },
  up: { path: 'M10 38C2 26 4 14 12 2m0 0l-1 8m1-8l6 5', className: 'mb-0.5 order-first' },
}

export default function ChalkTag({ children, arrow = null, color = 'white', className = '', style }) {
  const tone = color === 'cheddar' ? 'text-cheddar-light' : 'text-white'
  const vertical = arrow === 'up' || arrow === 'down'
  const a = arrow && ARROWS[arrow]

  return (
    <span
      className={`chalk pointer-events-none absolute flex items-center leading-none ${vertical ? 'flex-col' : ''} ${tone} ${className}`}
      style={style}
    >
      <span className="whitespace-nowrap text-[13px] sm:text-[15px]">{children}</span>
      {a && (
        <svg
          viewBox={vertical ? '0 0 20 40' : '0 0 42 22'}
          className={`${vertical ? 'h-7 w-3.5' : 'h-3.5 w-7'} shrink-0 drop-shadow-[0_2px_0_rgba(0,0,0,0.85)] ${a.className}`}
          fill="none"
          stroke="currentColor"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
        >
          <path d={a.path} />
        </svg>
      )}
    </span>
  )
}
