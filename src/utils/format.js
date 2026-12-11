const ars = new Intl.NumberFormat('es-AR', {
  style: 'currency',
  currency: 'ARS',
  maximumFractionDigits: 0,
})

/** 11500 -> "$ 11.500" */
export const formatPrice = (value) => ars.format(Math.round(value || 0))

/** Signed price for deltas: "+$ 2.200" / "−$ 1.600" */
export const formatDelta = (value) =>
  value === 0 ? '' : `${value > 0 ? '+' : '−'}${formatPrice(Math.abs(value))}`

export const generateOrderCode = () =>
  `#PB-${Math.floor(1000 + Math.random() * 9000)}`
