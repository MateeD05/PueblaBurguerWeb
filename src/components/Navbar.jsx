import { useEffect, useState } from 'react'
import { Menu, ShoppingBag, X } from 'lucide-react'
import Logo from './Logo'
import { useCart } from '../context/CartContext'
import { useStoreStatus } from '../hooks/useStoreStatus'
import { BUSINESS } from '../data/business'

const LINKS = [
  { href: '#menu', label: 'Menú' },
  { href: '#local', label: 'El Local & Eventos' },
  { href: '#info', label: 'Horarios & Zonas' },
]

function StatusBadge({ compact = false }) {
  const { isOpen, label } = useStoreStatus()
  return (
    <span
      title={label}
      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-bold ${
        isOpen
          ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300'
          : 'border-brasa/40 bg-brasa/10 text-orange-300'
      }`}
    >
      <span className="relative flex size-2">
        {isOpen && <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75" />}
        <span className={`relative inline-flex size-2 rounded-full ${isOpen ? 'bg-emerald-400' : 'bg-brasa'}`} />
      </span>
      {compact ? (isOpen ? 'Abierto' : 'Cerrado') : label}
    </span>
  )
}

export default function Navbar() {
  const { count, openCart } = useCart()
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-colors ${
        scrolled ? 'border-line bg-mate/90 backdrop-blur-md' : 'border-transparent bg-mate/40 backdrop-blur-sm'
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center gap-3 px-4 sm:px-6">
        <a href="#top" className="flex min-w-0 items-center gap-2.5" aria-label="Puebla Burgers, ir al inicio">
          <Logo variant="mark" className="h-9 w-9 shrink-0" />
          <span className="min-w-0 leading-none">
            <span className="block font-display text-2xl tracking-wide text-white">Puebla Burgers</span>
            <span className="hidden truncate text-[11px] font-semibold uppercase tracking-wider text-zinc-400 sm:block">
              Villa Elisa • Desde {BUSINESS.since}
            </span>
          </span>
        </a>

        <ul className="ml-6 hidden items-center gap-1 lg:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="rounded-lg px-3 py-2 text-sm font-semibold text-zinc-300 transition hover:bg-carbon-2 hover:text-cheddar-light"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="ml-auto flex items-center gap-2">
          <span className="hidden md:inline-flex">
            <StatusBadge />
          </span>
          <span className="md:hidden">
            <StatusBadge compact />
          </span>

          <button
            type="button"
            onClick={openCart}
            className="relative inline-flex items-center gap-2 rounded-xl bg-cheddar px-3 py-2 text-sm font-bold text-mate transition hover:bg-cheddar-light active:scale-95 sm:px-4"
            aria-label={`Tu pedido, ${count} ${count === 1 ? 'ítem' : 'ítems'}`}
          >
            <ShoppingBag className="size-5" aria-hidden />
            <span className="hidden sm:inline">Tu Pedido</span>
            <span
              key={count}
              className={`grid min-w-6 place-items-center rounded-full px-1.5 text-xs font-extrabold animate-pop ${
                count ? 'bg-mate text-cheddar-light' : 'bg-mate/20 text-mate'
              }`}
            >
              {count}
            </span>
          </button>

          <button
            type="button"
            className="rounded-lg p-2 text-zinc-300 hover:bg-carbon-2 lg:hidden"
            onClick={() => setMenuOpen((o) => !o)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
          >
            {menuOpen ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <ul className="animate-fade border-t border-line bg-mate/95 px-4 py-3 backdrop-blur-md lg:hidden">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => setMenuOpen(false)}
                className="block rounded-lg px-3 py-3 font-display text-2xl tracking-wide text-zinc-200 hover:bg-carbon-2 hover:text-cheddar-light"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  )
}
