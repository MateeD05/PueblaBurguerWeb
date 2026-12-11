import { useMemo } from 'react'
import { Check, CircleCheckBig, Clock, Copy, MessageCircle, X } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { useCopy } from '../hooks/useCopy'
import { useModalBehavior } from '../hooks/useModalBehavior'
import { buildTicket, whatsappLink } from '../utils/ticket'
import { formatPrice } from '../utils/format'

function paymentStatus(order) {
  switch (order.payment) {
    case 'mercadopago':
      return { tone: 'pending', text: 'Pago pendiente · transferí y mandá el comprobante' }
    case 'cash':
      return {
        tone: 'ok',
        text:
          order.cashAmount > 0
            ? `Efectivo · abonás ${formatPrice(order.cashAmount)} (vuelto ${formatPrice(order.cashAmount - order.total)})`
            : 'Efectivo · pagás al recibir/retirar',
      }
    default:
      return { tone: 'ok', text: order.mode === 'delivery' ? 'Tarjeta · posnet al recibir' : 'Tarjeta · pagás en el local' }
  }
}

export default function WhatsappModal({ order, onClose }) {
  const { clearCart } = useCart()
  const [copied, copy] = useCopy()
  const ticket = useMemo(() => buildTicket(order), [order])
  const status = paymentStatus(order)

  useModalBehavior(true, onClose)

  const handleSend = () => {
    // El link abre WhatsApp; damos el pedido por enviado y vaciamos el carrito.
    clearCart()
    setTimeout(onClose, 300)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-4" role="dialog" aria-modal="true" aria-labelledby="wa-title">
      <div className="animate-fade absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} />

      <div className="animate-pop relative flex max-h-[94dvh] w-full max-w-md flex-col overflow-hidden rounded-t-3xl border border-line bg-carbon sm:rounded-3xl">
        <header className="relative border-b border-line px-5 pb-4 pt-5 text-center">
          <button type="button" onClick={onClose} className="absolute right-3 top-3 rounded-full p-2 text-zinc-400 hover:bg-carbon-2 hover:text-white" aria-label="Cerrar">
            <X className="size-5" />
          </button>
          <CircleCheckBig className="mx-auto size-10 text-cheddar-light" aria-hidden />
          <p className="mt-2 text-xs font-bold uppercase tracking-widest text-zinc-400">Pedido listo para enviar</p>
          <h2 id="wa-title" className="font-display text-5xl leading-none tracking-wide text-white">{order.code}</h2>
          <p
            className={`mx-auto mt-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${
              status.tone === 'pending' ? 'bg-mp/15 text-sky-300' : 'bg-emerald-500/10 text-emerald-300'
            }`}
          >
            {status.tone === 'pending' ? <Clock className="size-3.5" /> : <Check className="size-3.5" />}
            {status.text}
          </p>
        </header>

        <div className="flex-1 overflow-y-auto p-5">
          <p className="label">Vista previa del ticket</p>
          <pre className="whitespace-pre-wrap break-words rounded-2xl border border-dashed border-zinc-700 bg-mate p-4 font-mono text-[12.5px] leading-relaxed text-zinc-300">
            {ticket}
          </pre>
          <p className="mt-3 text-center text-xs text-zinc-500">
            El pedido se confirma cuando te respondemos por WhatsApp.
          </p>
        </div>

        <footer className="grid gap-2 border-t border-line bg-carbon-2 p-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:grid-cols-[auto_1fr]">
          <button type="button" onClick={() => copy(ticket)} className="btn-ghost">
            {copied ? <Check className="size-4 text-emerald-300" /> : <Copy className="size-4" />}
            {copied ? 'Copiado' : 'Copiar texto'}
          </button>
          <a
            href={whatsappLink(ticket)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleSend}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-5 py-3 font-bold text-mate transition hover:brightness-110 active:scale-[0.98]"
          >
            <MessageCircle className="size-5" aria-hidden /> Enviar por WhatsApp
          </a>
        </footer>
      </div>
    </div>
  )
}
