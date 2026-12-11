import { Minus, Plus } from 'lucide-react'
import { formatCurrency } from '../../utils/formatCurrency'

export default function CartItem({ item, onQuantity, onRemove }) {
  return (
    <div className="drawer-item">
      <img src={item.model.images[0]} alt="" />
      <div>
        <span>{item.model.airline}</span>
        <h3>{item.model.name}</h3>
        <b>{item.tier.label}</b>
        <div className="quantity-row">
          <button type="button" onClick={() => onQuantity(item, -1)}><Minus size={12} /></button>
          <span>{item.quantity}</span>
          <button type="button" onClick={() => onQuantity(item, 1)}><Plus size={12} /></button>
          <button type="button" className="remove" onClick={() => onRemove(item)}>Remove</button>
        </div>
      </div>
      <strong>{formatCurrency(item.tier.price * item.quantity)}</strong>
    </div>
  )
}
