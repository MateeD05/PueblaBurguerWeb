import { useState } from 'react'
import { Check, Minus, Plus, X } from 'lucide-react'
import SafeImage from './ui/SafeImage'
import { DEFAULT_PATTY, EXTRAS, PATTY_OPTIONS } from '../data/products'
import { useCart } from '../context/CartContext'
import { useModalBehavior } from '../hooks/useModalBehavior'
import { formatDelta, formatPrice } from '../utils/format'

/** Se monta con key={product.id} para que el estado arranque limpio con cada producto. */
export default function ProductModal({ product, onClose }) {
  const { addItem, openCart } = useCart()
  const [pattyId, setPattyId] = useState(DEFAULT_PATTY)
  const [extraIds, setExtraIds] = useState([])
  const [notes, setNotes] = useState('')
  const [qty, setQty] = useState(1)

  useModalBehavior(true, onClose)

  const patty = PATTY_OPTIONS.find((p) => p.id === pattyId)
  const extras = EXTRAS.filter((e) => extraIds.includes(e.id))
  const unitPrice = product.price + patty.delta + extras.reduce((s, e) => s + e.price, 0)
  const total = unitPrice * qty

  const toggleExtra = (id) =>
    setExtraIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))

  const handleAdd = () => {
    addItem({
      productId: product.id,
      name: product.name,
      image: product.image,
      unitPrice,
      qty,
      patty: patty.id,
      pattyLabel: patty.label,
      extras: extras.map(({ id, label, price }) => ({ id, label, price })),
      notes: notes.trim(),
    })
    onClose()
    openCart()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-4" role="dialog" aria-modal="true" aria-labelledby="pm-title">
      <div className="animate-fade absolute inset-0 bg-black/75 backdrop-blur-sm" onClick={onClose} />

      <div className="animate-pop relative flex max-h-[92dvh] w-full max-w-lg flex-col overflow-hidden rounded-t-3xl border border-line bg-carbon sm:rounded-3xl">
        <div className="relative h-44 shrink-0 sm:h-52">
          <SafeImage src={product.image} alt={product.name} className="size-full" />
          <div className="absolute inset-0 bg-linear-to-t from-carbon via-carbon/30 to-transparent" />
          <button
            type="button"
            onClick={onClose}
            className="absolute right-3 top-3 rounded-full bg-mate/80 p-2 text-zinc-200 backdrop-blur hover:text-white"
            aria-label="Cerrar"
          >
            <X className="size-5" />
          </button>
          <div className="absolute inset-x-5 bottom-3">
            <h2 id="pm-title" className="font-display text-5xl leading-none tracking-wide text-white">{product.name}</h2>
            <p className="chalk mt-1 text-sm text-cheddar-light">{product.tags.join(' · ')}</p>
          </div>
        </div>

        <div className="flex-1 space-y-6 overflow-y-auto px-5 py-5">
          <fieldset>
            <legend className="label">Medallones</legend>
            <div className="grid grid-cols-3 gap-2">
              {PATTY_OPTIONS.map((opt) => {
                const active = opt.id === pattyId
                return (
                  <label
                    key={opt.id}
                    className={`cursor-pointer rounded-xl border p-3 text-center transition ${
                      active ? 'border-cheddar bg-cheddar/10' : 'border-line bg-mate hover:border-zinc-600'
                    }`}
                  >
                    <input
                      type="radio"
                      name="patty"
                      value={opt.id}
                      checked={active}
                      onChange={() => setPattyId(opt.id)}
                      className="sr-only"
                    />
                    <span className={`block font-display text-2xl tracking-wide ${active ? 'text-cheddar-light' : 'text-white'}`}>
                      {opt.label}
                    </span>
                    <span className="block text-xs font-semibold text-zinc-400">{opt.hint ?? formatDelta(opt.delta)}</span>
                  </label>
                )
              })}
            </div>
          </fieldset>

          <fieldset>
            <legend className="label">Extras</legend>
            <div className="space-y-2">
              {EXTRAS.map((extra) => {
                const checked = extraIds.includes(extra.id)
                return (
                  <label
                    key={extra.id}
                    className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 transition ${
                      checked ? 'border-cheddar/70 bg-cheddar/5' : 'border-line bg-mate hover:border-zinc-600'
                    }`}
                  >
                    <input type="checkbox" checked={checked} onChange={() => toggleExtra(extra.id)} className="sr-only" />
                    <span
                      className={`grid size-5 shrink-0 place-items-center rounded-md border transition ${
                        checked ? 'border-cheddar bg-cheddar text-mate' : 'border-zinc-600'
                      }`}
                      aria-hidden
                    >
                      {checked && <Check className="size-3.5" strokeWidth={3} />}
                    </span>
                    <span className="flex-1 text-sm font-semibold text-zinc-200">{extra.label}</span>
                    <span className="text-sm font-bold text-cheddar-light">+{formatPrice(extra.price)}</span>
                  </label>
                )
              })}
            </div>
          </fieldset>

          <div>
            <label htmlFor="pm-notes" className="label">Notas / aclaraciones</label>
            <textarea
              id="pm-notes"
              rows={2}
              maxLength={140}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Ej: sin pepinillos, carne bien cocida…"
              className="field resize-none"
            />
          </div>
        </div>

        <footer className="flex shrink-0 items-center gap-3 border-t border-line bg-carbon-2 px-5 py-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
          <div className="flex items-center rounded-xl border border-line bg-mate">
            <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} className="p-3 text-zinc-300 hover:text-white" aria-label="Restar uno">
              <Minus className="size-4" />
            </button>
            <span className="w-6 text-center font-bold" aria-live="polite">{qty}</span>
            <button type="button" onClick={() => setQty((q) => Math.min(20, q + 1))} className="p-3 text-zinc-300 hover:text-white" aria-label="Sumar uno">
              <Plus className="size-4" />
            </button>
          </div>
          <button type="button" onClick={handleAdd} className="btn-primary flex-1 justify-between py-3.5">
            <span>Agregar</span>
            <span className="font-display text-2xl leading-none">{formatPrice(total)}</span>
          </button>
        </footer>
      </div>
    </div>
  )
}
