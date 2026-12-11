import { BUSINESS } from '../data/business'
import { formatPrice } from './format'

const MODE_LABEL = { delivery: '🛵 Delivery', takeaway: '🥡 Take Away (retiro en local)', dinein: '🍽️ En el Local' }
const PAYMENT_LABEL = { mercadopago: 'Mercado Pago (transferencia)', cash: 'Efectivo', card: 'Tarjeta (débito/crédito)' }

/** Texto plano del pedido, listo para WhatsApp. */
export function buildTicket(order) {
  const lines = []
  lines.push(`🍔 *PEDIDO ${order.code}* · ${BUSINESS.name}`)
  lines.push('')
  lines.push(`👤 *Cliente:* ${order.customerName}`)
  lines.push(`📦 *Modalidad:* ${MODE_LABEL[order.mode]}`)
  if (order.mode === 'delivery') {
    lines.push(`📍 *Dirección:* ${order.address}`)
    lines.push(`🗺️ *Zona:* ${order.zone.name}`)
  }
  lines.push('')
  lines.push('*DETALLE*')
  for (const item of order.items) {
    lines.push(`• ${item.qty}x ${item.name}${item.pattyLabel ? ` (${item.pattyLabel})` : ''} — ${formatPrice(item.unitPrice * item.qty)}`)
    if (item.extras?.length) lines.push(`   + ${item.extras.map((e) => e.label).join(', ')}`)
    if (item.notes) lines.push(`   📝 ${item.notes}`)
  }
  lines.push('')
  lines.push(`Subtotal: ${formatPrice(order.subtotal)}`)
  if (order.deliveryFee) lines.push(`Envío: ${formatPrice(order.deliveryFee)}`)
  lines.push(`*TOTAL: ${formatPrice(order.total)}*`)
  lines.push('')
  lines.push(`💳 *Pago:* ${PAYMENT_LABEL[order.payment]}`)
  if (order.payment === 'mercadopago') {
    lines.push(`Alias: ${BUSINESS.mpAlias} · Monto: ${formatPrice(order.total)}`)
    lines.push('Adjunto el comprobante en este chat.')
  }
  if (order.payment === 'cash' && order.cashAmount > 0) {
    lines.push(`Abono con: ${formatPrice(order.cashAmount)} · Vuelto: ${formatPrice(order.cashAmount - order.total)}`)
  }
  if (order.payment === 'card') {
    lines.push(order.mode === 'delivery' ? 'Pago con posnet inalámbrico al recibir.' : 'Pago con tarjeta en el local.')
  }
  return lines.join('\n')
}

export const whatsappLink = (text) =>
  `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(text)}`
