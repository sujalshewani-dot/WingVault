import { ArrowRight, ShoppingBag, X } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import useCart from '../../hooks/useCart'
import { formatCurrency } from '../../utils/formatCurrency'
import CartItem from './CartItem'

export default function CartDrawer() {
  const cart = useCart()
  const navigate = useNavigate()

  return (
    <>
      {cart.isOpen && <button className="drawer-backdrop" onClick={cart.close} aria-label="Close bag" />}
      <aside className={cart.isOpen ? 'cart-drawer open spatial-card' : 'cart-drawer spatial-card'}>
        <div className="drawer-header">
          <div><h2>Hangar Bag</h2><p>Aircraft &amp; accessories</p></div>
          <button type="button" onClick={cart.close} aria-label="Close"><X size={14} /></button>
        </div>
        <div className="drawer-items">
          {cart.items.length === 0 ? (
            <div className="empty-bag"><ShoppingBag size={28} /><p>Your hangar is empty.</p></div>
          ) : cart.items.map((item) => (
            <CartItem
              key={`${item.model.id}-${item.tier.size}`}
              item={item}
              onQuantity={cart.changeQuantity}
              onRemove={cart.removeItem}
            />
          ))}
        </div>
        <div className="drawer-footer">
          <div><span>Subtotal</span><strong>{formatCurrency(cart.subtotal)}</strong></div>
          <button
            type="button"
            disabled={!cart.items.length}
            onClick={() => { cart.close(); navigate('/checkout') }}
          >
            Proceed to Checkout <ArrowRight size={14} />
          </button>
        </div>
      </aside>
    </>
  )
}
