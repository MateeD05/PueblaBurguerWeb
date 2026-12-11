import { useEffect, useState } from 'react'
import {
  AlertCircle, Banknote, Bike, Check, Copy, CreditCard, Minus, Plus, ShoppingBag, Store, Trash2, UtensilsCrossed, Wallet, X,
} from 'lucide-react'
import SafeImage from './ui/SafeImage'
import { useCart } from '../context/CartContext'
import { useModalBehavior } from '../hooks/useModalBehavior'
import { useCopy } from '../hooks/useCopy'
import { BUSINESS, DELIVERY_ZONES, ORDER_MODES, PAYMENT_METHODS } from '../data/business'
import { MP_CHECKOUT_ENABLED, handleMercadoPagoCheckout } from '../lib/mercadopago'
import { formatPrice, generateOrderCode } from '../utils/format'

const MODE_ICONS = { delivery: Bike, takeaway: ShoppingBag, dinein: UtensilsCrossed }
const PAY_ICONS = { mercadopago: Wallet, cash: Banknote, card: CreditCard }
const CUSTOMER_KEY = 'puebla-customer-v1'

function loadCustomer() {
  try {
    return JSON.parse(localStorage.getItem(CUSTOMER_KEY)) ?? {}
  } catch {
    return {}
  }
}

function Segmented({ options, value, onChange, icons, name }) {
  return (
    <div className="grid grid-cols-3 gap-2" role="radiogroup" aria-label={name}>
      {options.map((opt) => {
        const Icon = icons[opt.id]
        const active = value === opt.id
        return (
          <button
            key={opt.id}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(opt.id)}
            className={`flex flex-col items-center gap-1.5 rounded-xl border px-2 py-3 text-xs font-bold transition ${
              active ? 'border-cheddar bg-cheddar/10 text-cheddar-light' : 'border-line bg-mate text-zinc-300 hover:border-zinc-600'
            }`}
          >
            <Icon className="size-5" aria-hidden />
            {opt.label}
          </button>
        )
      })}
    </div>
  )
}

function CartLine({ item }) {
  const { updateQty, removeItem } = useCart()
  return (
    <li className="flex gap-3 py-4">
      <SafeImage src={item.image} alt="" className="size-16 shrink-0 rounded-xl" />
      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-2">
          <p className="font-display text-xl leading-tight tracking-wide text-white">
            {item.name}
            {item.pattyLabel && <span className="ml-1.5 text-base text-cheddar-light">· {item.pattyLabel}</span>}
          </p>
          <button
            type="button"
            onClick={() => removeItem(item.key)}
            className="rounded-md p-1 text-zinc-500 hover:text-brasa"
            aria-label={`Eliminar ${item.name}`}
          >
            <Trash2 className="size-4" />
          </button>
        </div>
        {item.extras?.length > 0 && (
          <p className="text-xs text-zinc-400">+ {item.extras.map((e) => e.label).join(', ')}</p>
        )}
        {item.notes && <p className="text-xs italic text-zinc-500">“{item.notes}”</p>}
        <div className="mt-2 flex items-center justify-between">
          <div className="flex items-center rounded-lg border border-line bg-mate">
            <button type="button" onClick={() => updateQty(item.key, -1)} className="p-1.5 text-zinc-300 hover:text-white" aria-label="Restar uno">
              <Minus className="size-3.5" />
            </button>
            <span className="w-6 text-center text-sm font-bold">{item.qty}</span>
            <button type="button" onClick={() => updateQty(item.key, 1)} className="p-1.5 text-zinc-300 hover:text-white" aria-label="Sumar uno">
              <Plus className="size-3.5" />
            </button>
          </div>
          <p className="font-bold text-zinc-100">{formatPrice(item.unitPrice * item.qty)}</p>
        </div>
      </div>
    </li>
  )
}

function MercadoPagoCard({ total }) {
  const [copied, copy] = useCopy()
  return (
    <div className="rounded-2xl bg-mp p-4 text-white shadow-lg shadow-mp/20">
      <p className="text-xs font-bold uppercase tracking-wider text-white/80">Transferí a este alias</p>
      <div className="mt-1 flex items-center justify-between gap-2">
        <p className="truncate font-mono text-lg font-bold">{BUSINESS.mpAlias}</p>
        <button
          type="button"
          onClick={() => copy(BUSINESS.mpAlias)}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-xs font-bold text-mp transition active:scale-95"
        >
          {copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
          {copied ? 'Copiado' : 'Copiar'}
        </button>
      </div>
      <div className="mt-3 flex items-baseline justify-between border-t border-white/25 pt-3">
        <span className="text-sm text-white/85">Monto exacto</span>
        <span className="font-display text-3xl leading-none">{formatPrice(total)}</span>
      </div>
      <p className="mt-3 flex gap-2 rounded-lg bg-white/15 p-2.5 text-xs leading-snug">
        <AlertCircle className="size-4 shrink-0" aria-hidden />
        Al enviar el pedido por WhatsApp, adjuntá el comprobante de la transferencia.
      </p>
    </div>
  )
}

export default function CartDrawer({ onConfirm }) {
  const { items, subtotal, isCartOpen, closeCart } = useCart()
  const [saved] = useState(loadCustomer)

  const [mode, setMode] = useState('delivery')
  const [zoneId, setZoneId] = useState(saved.zoneId ?? '')
  const [address, setAddress] = useState(saved.address ?? '')
  const [name, setName] = useState(saved.name ?? '')
  const [payment, setPayment] = useState('mercadopago')
  const [cashAmount, setCashAmount] = useState('')
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [mpError, setMpError] = useState('')

  useModalBehavior(isCartOpen, closeCart)

  useEffect(() => {
    localStorage.setItem(CUSTOMER_KEY, JSON.stringify({ name, address, zoneId }))
  }, [name, address, zoneId])

  if (!isCartOpen) return null

  const zone = DELIVERY_ZONES.find((z) => z.id === zoneId)
  const deliveryFee = mode === 'delivery' && zone ? zone.fee : 0
  const total = subtotal + deliveryFee
  const cash = Number(String(cashAmount).replace(/\D/g, '')) || 0
  const change = cash - total

  const validate = () => {
    const e = {}
    if (!name.trim()) e.name = 'Contanos tu nombre.'
    if (mode === 'delivery') {
      if (!zone) e.zone = 'Elegí tu zona de envío.'
      if (!address.trim()) e.address = 'Necesitamos la dirección para el cadete.'
    }
    if (payment === 'cash' && cash > 0 && change < 0) e.cash = 'El monto es menor al total.'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleConfirm = async () => {
    if (!items.length || !validate()) return
    const order = {
      code: generateOrderCode(),
      items,
      customerName: name.trim(),
      mode,
      zone: mode === 'delivery' ? zone : null,
      address: mode === 'delivery' ? address.trim() : '',
      payment,
      cashAmount: payment === 'cash' ? cash : 0,
      subtotal,
      deliveryFee,
      total,
    }

    if (payment === 'mercadopago' && MP_CHECKOUT_ENABLED) {
      setSubmitting(true)
      setMpError('')
      try {
        await handleMercadoPagoCheckout(order)
        return
      } catch (err) {
        console.error(err)
        setMpError('No pudimos abrir Mercado Pago. Podés pagar por alias igual.')
      } finally {
        setSubmitting(false)
      }
    }

    onConfirm(order)
  }

  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-labelledby="cart-title">
      <div className="animate-fade absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={closeCart} />

      <aside className="animate-drawer absolute inset-y-0 right-0 flex w-full max-w-md flex-col border-l border-line bg-carbon">
        <header className="flex items-center justify-between border-b border-line px-5 py-4">
          <h2 id="cart-title" className="font-display text-4xl leading-none tracking-wide text-white">Tu Pedido</h2>
          <button type="button" onClick={closeCart} className="rounded-full p-2 text-zinc-400 hover:bg-carbon-2 hover:text-white" aria-label="Cerrar">
            <X className="size-6" />
          </button>
        </header>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center">
            <ShoppingBag className="size-14 text-zinc-700" aria-hidden />
            <p className="font-display text-3xl tracking-wide text-zinc-300">Todavía no hay nada acá</p>
            <p className="text-sm text-zinc-500">Elegí tu burger del menú y armamos el pedido.</p>
            <a href="#menu" onClick={closeCart} className="btn-primary mt-2">Ver el menú</a>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-5">
              <ul className="divide-y divide-line">
                {items.map((item) => <CartLine key={item.key} item={item} />)}
              </ul>

              <div className="space-y-6 border-t border-line py-6">
                <section>
                  <h3 className="label">¿Cómo lo querés?</h3>
                  <Segmented name="Modalidad de entrega" options={ORDER_MODES} value={mode} onChange={setMode} icons={MODE_ICONS} />
                </section>

                {mode === 'delivery' && (
                  <section className="space-y-3">
                    <div>
                      <label htmlFor="cd-zone" className="label">Zona de envío</label>
                      <select
                        id="cd-zone"
                        value={zoneId}
                        onChange={(e) => setZoneId(e.target.value)}
                        className={`field ${errors.zone ? 'border-brasa' : ''}`}
                      >
                        <option value="" disabled>Elegí tu zona…</option>
                        {DELIVERY_ZONES.map((z) => (
                          <option key={z.id} value={z.id}>{z.name} (+{formatPrice(z.fee)})</option>
                        ))}
                      </select>
                      {errors.zone && <p className="mt-1 text-xs text-orange-400">{errors.zone}</p>}
                    </div>
                    <div>
                      <label htmlFor="cd-address" className="label">Dirección *</label>
                      <input
                        id="cd-address"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        placeholder="Calle, número, entre calles, timbre…"
                        autoComplete="street-address"
                        className={`field ${errors.address ? 'border-brasa' : ''}`}
                      />
                      {errors.address && <p className="mt-1 text-xs text-orange-400">{errors.address}</p>}
                    </div>
                  </section>
                )}

                {mode === 'takeaway' && (
                  <p className="flex gap-2 rounded-xl border border-line bg-mate p-3 text-sm text-zinc-300">
                    <Store className="size-5 shrink-0 text-cheddar" aria-hidden />
                    Retirás en {BUSINESS.address}. Te avisamos por WhatsApp cuando esté listo.
                  </p>
                )}

                <section>
                  <label htmlFor="cd-name" className="label">Tu nombre *</label>
                  <input
                    id="cd-name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="¿A nombre de quién?"
                    autoComplete="given-name"
                    className={`field ${errors.name ? 'border-brasa' : ''}`}
                  />
                  {errors.name && <p className="mt-1 text-xs text-orange-400">{errors.name}</p>}
                </section>

                <section className="space-y-3">
                  <h3 className="label">Método de pago</h3>
                  <Segmented name="Método de pago" options={PAYMENT_METHODS} value={payment} onChange={setPayment} icons={PAY_ICONS} />

                  {payment === 'mercadopago' && <MercadoPagoCard total={total} />}

                  {payment === 'cash' && (
                    <div className="rounded-xl border border-line bg-mate p-4">
                      <label htmlFor="cd-cash" className="label">¿Con cuánto abonás? (opcional)</label>
                      <div className="relative">
                        <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500">$</span>
                        <input
                          id="cd-cash"
                          inputMode="numeric"
                          value={cash ? cash.toLocaleString('es-AR') : ''}
                          onChange={(e) => setCashAmount(e.target.value)}
                          placeholder={total.toLocaleString('es-AR')}
                          className={`field pl-8 ${errors.cash ? 'border-brasa' : ''}`}
                        />
                      </div>
                      {cash > 0 && (
                        <p className={`mt-2 text-sm font-semibold ${change >= 0 ? 'text-emerald-300' : 'text-orange-400'}`}>
                          {change >= 0
                            ? `Vuelto para el cadete: ${formatPrice(change)}`
                            : `Faltan ${formatPrice(-change)} para cubrir el total`}
                        </p>
                      )}
                    </div>
                  )}

                  {payment === 'card' && (
                    <p className="flex gap-2 rounded-xl border border-line bg-mate p-3 text-sm text-zinc-300">
                      <CreditCard className="size-5 shrink-0 text-cheddar" aria-hidden />
                      {mode === 'delivery'
                        ? 'Débito o crédito: el cadete lleva posnet inalámbrico.'
                        : 'Débito o crédito: pagás en el local con posnet.'}
                    </p>
                  )}
                </section>
              </div>
            </div>

            <footer className="border-t border-line bg-carbon-2 px-5 py-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
              <dl className="space-y-1 text-sm">
                <div className="flex justify-between text-zinc-400">
                  <dt>Subtotal</dt><dd>{formatPrice(subtotal)}</dd>
                </div>
                {mode === 'delivery' && (
                  <div className="flex justify-between text-zinc-400">
                    <dt>Envío{zone ? ` · ${zone.name}` : ''}</dt>
                    <dd>{zone ? formatPrice(deliveryFee) : '—'}</dd>
                  </div>
                )}
                <div className="flex items-baseline justify-between pt-1">
                  <dt className="font-bold text-white">Total</dt>
                  <dd className="font-display text-4xl leading-none text-cheddar-light">{formatPrice(total)}</dd>
                </div>
              </dl>
              {mpError && <p className="mt-2 text-xs text-orange-400">{mpError}</p>}
              <button type="button" onClick={handleConfirm} disabled={submitting} className="btn-primary mt-3 w-full py-4 text-base">
                {submitting ? 'Abriendo Mercado Pago…' : 'Confirmar pedido'}
              </button>
            </footer>
          </>
        )}
      </aside>
    </div>
  )
}
