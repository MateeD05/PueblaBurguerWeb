import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'

const STORAGE_KEY = 'puebla-cart-v1'
const CartContext = createContext(null)

/** Mismo producto + misma personalización = misma línea del carrito. */
const lineKey = ({ productId, patty, extras, notes }) =>
  [productId, patty ?? '', [...(extras ?? [])].map((e) => e.id).sort().join(','), (notes ?? '').trim()].join('|')

function loadCart() {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY))
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(loadCart)
  const [isCartOpen, setCartOpen] = useState(false)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  }, [items])

  /**
   * line: { productId, name, image, unitPrice, qty, patty?, pattyLabel?, extras?: [{id,label,price}], notes? }
   */
  const addItem = useCallback((line) => {
    const key = lineKey(line)
    setItems((prev) => {
      const existing = prev.find((i) => i.key === key)
      if (existing) {
        return prev.map((i) => (i.key === key ? { ...i, qty: i.qty + (line.qty ?? 1) } : i))
      }
      return [...prev, { ...line, key, qty: line.qty ?? 1 }]
    })
  }, [])

  const updateQty = useCallback((key, delta) => {
    setItems((prev) =>
      prev.map((i) => (i.key === key ? { ...i, qty: i.qty + delta } : i)).filter((i) => i.qty > 0),
    )
  }, [])

  const removeItem = useCallback((key) => {
    setItems((prev) => prev.filter((i) => i.key !== key))
  }, [])

  const clearCart = useCallback(() => setItems([]), [])
  const openCart = useCallback(() => setCartOpen(true), [])
  const closeCart = useCallback(() => setCartOpen(false), [])

  const value = useMemo(() => {
    const count = items.reduce((n, i) => n + i.qty, 0)
    const subtotal = items.reduce((sum, i) => sum + i.unitPrice * i.qty, 0)
    return {
      items,
      count,
      subtotal,
      addItem,
      updateQty,
      removeItem,
      clearCart,
      isCartOpen,
      openCart,
      closeCart,
    }
  }, [items, isCartOpen, addItem, updateQty, removeItem, clearCart, openCart, closeCart])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart debe usarse dentro de <CartProvider>')
  return ctx
}
