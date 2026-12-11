import { useMemo, useState } from 'react'
import { CartContext } from './CartContext.js'

export function CartProvider({ children }) {
  const [items, setItems] = useState([])
  const [isOpen, setIsOpen] = useState(false)

  const addItem = (model, tier) => {
    setItems((current) => {
      const existing = current.find((item) => item.model.id === model.id && item.tier.size === tier.size)
      if (existing) {
        return current.map((item) => item === existing ? { ...item, quantity: item.quantity + 1 } : item)
      }
      return [...current, { model, tier, quantity: 1 }]
    })
    setIsOpen(true)
  }

  const changeQuantity = (target, delta) => {
    setItems((current) => current.flatMap((item) => {
      if (item !== target) return [item]
      const quantity = item.quantity + delta
      return quantity > 0 ? [{ ...item, quantity }] : []
    }))
  }

  const removeItem = (target) => setItems((current) => current.filter((item) => item !== target))
  const clear = () => setItems([])
  const count = items.reduce((sum, item) => sum + item.quantity, 0)
  const subtotal = items.reduce((sum, item) => sum + item.tier.price * item.quantity, 0)
  const value = useMemo(() => ({
    items, count, subtotal, isOpen,
    open: () => setIsOpen(true),
    close: () => setIsOpen(false),
    addItem, changeQuantity, removeItem, clear,
  }), [items, count, subtotal, isOpen])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export default CartProvider
