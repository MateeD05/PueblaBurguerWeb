import { useCallback, useState } from 'react'
import { ShoppingBag } from 'lucide-react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import MenuSection from './components/MenuSection'
import ProductModal from './components/ProductModal'
import CartDrawer from './components/CartDrawer'
import WhatsappModal from './components/WhatsappModal'
import ExperienceSection from './components/ExperienceSection'
import InfoSection from './components/InfoSection'
import Footer from './components/Footer'
import { useCart } from './context/CartContext'
import { formatPrice } from './utils/format'

/** Barra flotante en mobile para llegar al carrito sin subir hasta la navbar. */
function MobileCartBar() {
  const { count, subtotal, openCart, isCartOpen } = useCart()
  if (!count || isCartOpen) return null
  return (
    <div className="fixed inset-x-3 bottom-3 z-30 pb-[env(safe-area-inset-bottom)] md:hidden">
      <button
        type="button"
        onClick={openCart}
        className="animate-pop flex w-full items-center justify-between rounded-2xl bg-cheddar px-5 py-4 font-bold text-mate shadow-2xl shadow-black/60"
      >
        <span className="flex items-center gap-2">
          <ShoppingBag className="size-5" aria-hidden /> Ver pedido ({count})
        </span>
        <span className="font-display text-2xl leading-none">{formatPrice(subtotal)}</span>
      </button>
    </div>
  )
}

export default function App() {
  const { closeCart } = useCart()
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [confirmedOrder, setConfirmedOrder] = useState(null)

  const closeProduct = useCallback(() => setSelectedProduct(null), [])
  const closeOrder = useCallback(() => setConfirmedOrder(null), [])

  const handleConfirm = useCallback(
    (order) => {
      closeCart()
      setConfirmedOrder(order)
    },
    [closeCart],
  )

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <MenuSection onCustomize={setSelectedProduct} />
        <ExperienceSection />
        <InfoSection />
      </main>
      <Footer />

      <MobileCartBar />
      <CartDrawer onConfirm={handleConfirm} />
      {selectedProduct && <ProductModal key={selectedProduct.id} product={selectedProduct} onClose={closeProduct} />}
      {confirmedOrder && <WhatsappModal order={confirmedOrder} onClose={closeOrder} />}
    </>
  )
}
