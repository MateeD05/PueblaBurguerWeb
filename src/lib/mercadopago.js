/**
 * Integración con Mercado Pago Checkout Pro (estructura lista, backend pendiente).
 *
 * El backend debe exponer POST /api/crear-preferencia que:
 *   1. Reciba { orderCode, items, payer, deliveryFee }.
 *   2. Cree la preferencia con el SDK oficial usando el ACCESS_TOKEN (nunca en el frontend).
 *   3. Devuelva { id, init_point }.
 *
 * Hasta que exista ese endpoint, el sitio usa el flujo manual (alias + comprobante por WhatsApp).
 */
export const MP_CHECKOUT_ENABLED = false

export async function handleMercadoPagoCheckout(order) {
  const response = await fetch('/api/crear-preferencia', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      orderCode: order.code,
      payer: { name: order.customerName },
      deliveryFee: order.deliveryFee,
      items: order.items.map((item) => ({
        id: item.productId,
        title: [item.name, item.pattyLabel, ...(item.extras ?? []).map((e) => e.label)]
          .filter(Boolean)
          .join(' · '),
        quantity: item.qty,
        unit_price: item.unitPrice,
        currency_id: 'ARS',
      })),
    }),
  })

  if (!response.ok) throw new Error(`No se pudo crear la preferencia (HTTP ${response.status})`)

  const { init_point: initPoint } = await response.json()
  if (!initPoint) throw new Error('La respuesta no trae init_point')
  window.location.href = initPoint
}
