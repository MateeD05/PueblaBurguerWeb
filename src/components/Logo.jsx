/** Pan superior con sésamo: compartido por el logo completo y el isotipo. */
function TopBun({ stroke }) {
  return (
    <>
      <path
        d="M38 72C38 34 76 14 120 14s82 20 82 58z"
        fill="none"
        stroke={stroke}
        strokeWidth="6"
        strokeLinejoin="round"
      />
      <g fill={stroke}>
        <ellipse cx="88" cy="44" rx="6" ry="3" transform="rotate(-25 88 44)" />
        <ellipse cx="118" cy="32" rx="6" ry="3" transform="rotate(-5 118 32)" />
        <ellipse cx="150" cy="42" rx="6" ry="3" transform="rotate(20 150 42)" />
        <ellipse cx="104" cy="58" rx="6" ry="3" transform="rotate(10 104 58)" />
        <ellipse cx="138" cy="58" rx="6" ry="3" transform="rotate(-15 138 58)" />
        <ellipse cx="170" cy="60" rx="5" ry="2.6" transform="rotate(30 170 60)" />
        <ellipse cx="72" cy="60" rx="5" ry="2.6" transform="rotate(-35 72 60)" />
      </g>
    </>
  )
}

function BottomBun({ stroke }) {
  return (
    <path
      d="M38 184h164c0 14-12 24-26 24H64c-14 0-26-10-26-24z"
      fill="none"
      stroke={stroke}
      strokeWidth="6"
      strokeLinejoin="round"
    />
  )
}

/**
 * Logo de Puebla Burgers.
 * variant="full": pan, PUEBLA, BURGERS Y ALGO MÁS, base.
 * variant="mark": solo el isotipo (pan + líneas), para la navbar en mobile.
 */
export default function Logo({ variant = 'full', className = '', title = 'Puebla Burgers' }) {
  if (variant === 'mark') {
    return (
      <svg viewBox="20 0 200 220" className={className} role="img" aria-label={title}>
        <TopBun stroke="#FAFAFA" />
        <path d="M24 98h192" stroke="#F59E0B" strokeWidth="8" strokeLinecap="round" />
        <path d="M24 126h192" stroke="#EA580C" strokeWidth="8" strokeLinecap="round" />
        <path d="M24 154h192" stroke="#F59E0B" strokeWidth="8" strokeLinecap="round" />
        <BottomBun stroke="#FAFAFA" />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 240 220" className={className} role="img" aria-label={title}>
      <TopBun stroke="#FAFAFA" />
      <path d="M22 88h196" stroke="#FAFAFA" strokeWidth="4" strokeLinecap="round" />
      <text
        x="120"
        y="142"
        textAnchor="middle"
        fill="#FAFAFA"
        style={{ font: '400 64px "Bebas Neue", Impact, sans-serif', letterSpacing: '4px' }}
      >
        PUEBLA
      </text>
      <text
        x="120"
        y="162"
        textAnchor="middle"
        fill="#F59E0B"
        style={{ font: '400 17px "Bebas Neue", Impact, sans-serif', letterSpacing: '3.5px' }}
      >
        BURGERS Y ALGO MÁS
      </text>
      <path d="M22 172h196" stroke="#FAFAFA" strokeWidth="4" strokeLinecap="round" />
      <BottomBun stroke="#FAFAFA" />
    </svg>
  )
}
