import { useState } from 'react'
import { Check, Plus, SlidersHorizontal } from 'lucide-react'
import SafeImage from './ui/SafeImage'
import { CATEGORIES, PRODUCTS, isCustomizable } from '../data/products'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../utils/format'

function ProductCard({ product, onCustomize }) {
  const { addItem } = useCart()
  const [added, setAdded] = useState(false)
  const customizable = isCustomizable(product)

  const handleClick = () => {
    if (customizable) return onCustomize(product)
    addItem({ productId: product.id, name: product.name, image: product.image, unitPrice: product.price, extras: [], notes: '' })
    setAdded(true)
    setTimeout(() => setAdded(false), 1200)
  }

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-carbon transition hover:-translate-y-0.5 hover:border-cheddar/50 hover:shadow-xl hover:shadow-black/50">
      <div className="relative aspect-[4/3] overflow-hidden">
        <SafeImage
          src={product.image}
          alt={product.name}
          className="size-full transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-linear-to-t from-carbon via-carbon/10 to-transparent" />
        {product.badge && (
          <span className="absolute left-3 top-3 rounded-full bg-brasa px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-white">
            {product.badge}
          </span>
        )}
        {product.tags.length > 0 && (
          <ul className="absolute inset-x-3 bottom-2 flex flex-wrap gap-x-3 gap-y-0.5">
            {product.tags.map((t, i) => (
              <li key={t} className={`chalk text-[13px] ${i % 2 ? 'text-white' : 'text-cheddar-light'}`}>
                {t}
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4 pt-3">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-3xl leading-none tracking-wide text-white">{product.name}</h3>
          <p className="shrink-0 font-display text-3xl leading-none text-cheddar-light">{formatPrice(product.price)}</p>
        </div>
        <p className="mt-2 flex-1 text-sm text-zinc-400">{product.description}</p>

        <button
          type="button"
          onClick={handleClick}
          className={`mt-4 w-full ${added ? 'btn-ghost border-emerald-500/50 text-emerald-300' : customizable ? 'btn-primary' : 'btn-ghost'}`}
        >
          {added ? (
            <><Check className="size-4" aria-hidden /> Agregado</>
          ) : customizable ? (
            <><SlidersHorizontal className="size-4" aria-hidden /> Armala y agregá</>
          ) : (
            <><Plus className="size-4" aria-hidden /> Agregar</>
          )}
        </button>
      </div>
    </article>
  )
}

export default function MenuSection({ onCustomize }) {
  const [category, setCategory] = useState('all')
  const visible = category === 'all' ? PRODUCTS : PRODUCTS.filter((p) => p.category === category)

  return (
    <section id="menu" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
      <header className="mb-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="chalk text-lg text-cheddar-light">elegí la tuya</p>
          <h2 className="font-display text-6xl leading-none tracking-wide text-white sm:text-7xl">El Menú</h2>
          <p className="mt-2 max-w-md text-sm text-zinc-400">
            Todas las burgers vienen dobles por defecto. Podés pasarla a simple o triple y sumarle extras.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Filtrar por categoría"
          className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 md:mx-0 md:px-0"
        >
          {CATEGORIES.map((c) => {
            const active = c.id === category
            return (
              <button
                key={c.id}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => setCategory(c.id)}
                className={`shrink-0 rounded-full border px-4 py-2 text-sm font-bold transition ${
                  active
                    ? 'border-cheddar bg-cheddar text-mate'
                    : 'border-line bg-carbon text-zinc-300 hover:border-cheddar/50 hover:text-cheddar-light'
                }`}
              >
                {c.label}
              </button>
            )
          })}
        </div>
      </header>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {visible.map((p) => (
          <ProductCard key={p.id} product={p} onCustomize={onCustomize} />
        ))}
      </div>
    </section>
  )
}
