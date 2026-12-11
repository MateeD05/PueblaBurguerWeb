import { MapPin, Plus, UtensilsCrossed } from 'lucide-react'
import ChalkTag from './ui/ChalkTag'
import SafeImage from './ui/SafeImage'
import { BUSINESS } from '../data/business'
import { DEFAULT_PATTY, FEATURED_ID, PATTY_OPTIONS, PRODUCTS } from '../data/products'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../utils/format'

const HERO_BG =
  'https://images.unsplash.com/photo-1607013251379-e6eecfffe234?auto=format&fit=crop&w=1800&q=70'

function FeaturedFlyer() {
  const { addItem, openCart } = useCart()
  const product = PRODUCTS.find((p) => p.id === FEATURED_ID)
  const patty = PATTY_OPTIONS.find((p) => p.id === DEFAULT_PATTY)

  const quickOrder = () => {
    addItem({
      productId: product.id,
      name: product.name,
      image: product.image,
      unitPrice: product.price,
      patty: patty.id,
      pattyLabel: patty.label,
      extras: [],
      notes: '',
    })
    openCart()
  }

  return (
    <article className="relative mx-auto w-full max-w-sm rotate-[1.5deg] overflow-hidden rounded-3xl border border-line bg-carbon shadow-2xl shadow-black/60 transition hover:rotate-0">
      <div className="relative aspect-[4/5]">
        <SafeImage src={product.image} alt={`Hamburguesa ${product.name}`} className="absolute inset-0 size-full" />
        <div className="absolute inset-0 bg-linear-to-t from-mate via-mate/10 to-mate/50" />

        <span className="absolute left-4 top-4 rounded-full bg-brasa px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-white">
          {product.badge}
        </span>

        {/* Etiquetas de tiza señalando ingredientes */}
        <ChalkTag arrow="down" color="cheddar" className="right-5 top-5">CEBOLLA CRISPY</ChalkTag>
        <ChalkTag arrow="right" className="left-3 top-[40%]">PANCETA</ChalkTag>
        <ChalkTag arrow="left" className="right-3 top-[52%]">ALIOLI CASERO</ChalkTag>
        <ChalkTag arrow="up" color="cheddar" className="bottom-[24%] left-[18%]">DOBLE CHEDDAR</ChalkTag>

        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5">
          <div>
            <p className="chalk text-sm text-cheddar-light">la más pedida →</p>
            <h3 className="font-display text-5xl leading-none tracking-wide text-white">{product.name}</h3>
          </div>
          <p className="font-display text-4xl leading-none text-cheddar-light">{formatPrice(product.price)}</p>
        </div>
      </div>
      <button type="button" onClick={quickOrder} className="btn-primary w-full rounded-none py-4 text-base">
        <Plus className="size-5" aria-hidden /> Pedila ahora
      </button>
    </article>
  )
}

export default function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <SafeImage
          src={HERO_BG}
          alt=""
          aria-hidden
          loading="eager"
          fetchPriority="high"
          className="size-full scale-105 opacity-45"
        />
        <div className="absolute inset-0 bg-linear-to-r from-mate via-mate/85 to-mate/40" />
        <div className="absolute inset-0 bg-linear-to-t from-mate via-transparent to-mate/60" />
        <div className="absolute -left-32 top-1/3 size-96 rounded-full bg-brasa/20 blur-3xl" />
      </div>

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 pb-16 pt-10 sm:px-6 md:pt-16 lg:grid-cols-[1.15fr_1fr] lg:pb-24">
        <div>
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-line bg-carbon/80 px-3 py-1.5 text-xs font-bold uppercase tracking-widest text-zinc-300">
            <span className="size-1.5 rounded-full bg-brasa" />
            Villa Elisa · La Plata · Desde {BUSINESS.since}
          </p>

          <h1 className="font-display text-[clamp(3.4rem,11vw,7.5rem)] leading-[0.88] tracking-wide text-white">
            Burgers caseras,
            <br />
            <span className="text-cheddar-light">cremosas</span> y{' '}
            <span className="relative inline-block">
              sin vueltas.
              <svg viewBox="0 0 300 20" className="absolute -bottom-2 left-0 h-3 w-full text-brasa" aria-hidden>
                <path d="M4 14C80 4 200 2 296 10" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
              </svg>
            </span>
          </h1>

          <p className="mt-7 max-w-xl text-base text-zinc-300 sm:text-lg">
            Smash burgers con pan de papa, cheddar que chorrea y salsas hechas por nosotros. Pedí por WhatsApp
            en dos minutos: delivery, take away o vení al local.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#menu" className="btn-primary px-7 py-4 text-base">
              <UtensilsCrossed className="size-5" aria-hidden /> Ver Menú y Pedir
            </a>
            <a href={BUSINESS.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost px-7 py-4 text-base">
              <MapPin className="size-5" aria-hidden /> Cómo llegar (Cno. Centenario y 52)
            </a>
          </div>
        </div>

        <FeaturedFlyer />
      </div>
    </section>
  )
}
