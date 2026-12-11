// Datos del local: todo lo editable del negocio vive acá.

export const BUSINESS = {
  name: 'Puebla Burgers',
  tagline: 'Burgers y algo más',
  since: 2018,
  address: 'Calle 52 N° 585 esq. Camino Centenario',
  locality: 'Villa Elisa, La Plata, Buenos Aires',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=' +
    encodeURIComponent('Puebla Burgers, Calle 52 585, Villa Elisa, Buenos Aires'),
  // TODO: reemplazar por el número real (formato internacional, sin + ni espacios)
  whatsapp: '5492210000000',
  instagram: 'pueblaburgerss',
  instagramUrl: 'https://www.instagram.com/pueblaburgerss/',
  mpAlias: 'puebla.burgers.mp',
}

// Horarios. day: 0 = domingo ... 6 = sábado. Turnos en formato "HH:MM".
// "00:00" como cierre significa medianoche.
export const SCHEDULE = [
  { day: 1, label: 'Lunes', shifts: [] },
  { day: 2, label: 'Martes', shifts: [['12:00', '14:45'], ['19:30', '00:00']] },
  { day: 3, label: 'Miércoles', shifts: [['12:00', '14:45'], ['19:30', '00:00']] },
  { day: 4, label: 'Jueves', shifts: [['12:00', '14:45'], ['19:30', '00:00']] },
  { day: 5, label: 'Viernes', shifts: [['12:00', '14:45'], ['19:30', '00:00']] },
  { day: 6, label: 'Sábado', shifts: [['12:00', '14:45'], ['19:30', '00:00']] },
  { day: 0, label: 'Domingo', shifts: [['19:30', '00:00']] },
]

export const DELIVERY_ZONES = [
  { id: 've-centro', name: 'Villa Elisa Centro', fee: 1200 },
  { id: 've-norte-sur', name: 'Villa Elisa Norte / Sur', fee: 1600 },
  { id: 'cb-segui', name: 'City Bell / Arturo Seguí', fee: 2200 },
]

export const ORDER_MODES = [
  { id: 'delivery', label: 'Delivery' },
  { id: 'takeaway', label: 'Take Away' },
  { id: 'dinein', label: 'En el Local' },
]

export const PAYMENT_METHODS = [
  { id: 'mercadopago', label: 'Mercado Pago' },
  { id: 'cash', label: 'Efectivo' },
  { id: 'card', label: 'Tarjeta' },
]
