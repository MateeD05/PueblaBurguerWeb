# Puebla Burgers · Web de pedidos

React + Vite + Tailwind CSS v4. Catálogo, personalización de burgers, carrito y pedido por WhatsApp.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # genera /dist para subir a Netlify, Vercel, etc.
```

## Dónde se edita cada cosa

| Qué | Archivo |
| --- | --- |
| Productos, precios, tags, fotos, extras y medallones | `src/data/products.js` |
| Dirección, WhatsApp, alias MP, Instagram, horarios, zonas de envío | `src/data/business.js` |
| Texto del ticket de WhatsApp | `src/utils/ticket.js` |
| Lógica abierto/cerrado (usa hora de Argentina) | `src/utils/schedule.js` |
| Mercado Pago Checkout Pro | `src/lib/mercadopago.js` |

## Pendientes antes de publicar

- **WhatsApp:** `BUSINESS.whatsapp` en `src/data/business.js` tiene un número de ejemplo (`5492210000000`).
- **Fotos:** son de stock (Unsplash). Poné las propias en `public/img/` y cambiá `image: '/img/archivo.jpg'`.
- **Mercado Pago Checkout Pro:** el frontend ya llama a `POST /api/crear-preferencia` desde `handleMercadoPagoCheckout()`.
  Falta el backend (con el Access Token, nunca en el frontend) y poner `MP_CHECKOUT_ENABLED = true`.
  Mientras tanto se usa el flujo manual: alias + comprobante por WhatsApp.

## Estructura

```
src/
  components/   Navbar, Hero, MenuSection, ProductModal, CartDrawer, WhatsappModal,
                ExperienceSection, InfoSection, Footer, Logo, ui/
  context/      CartContext (carrito persistido en localStorage)
  data/         products.js, business.js
  hooks/        useStoreStatus, useModalBehavior, useCopy
  lib/          mercadopago.js
  utils/        format, schedule, ticket
```
