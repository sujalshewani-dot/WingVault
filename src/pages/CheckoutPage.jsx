import { useState } from 'react'
import { ArrowLeft } from 'lucide-react'
import { siWhatsapp } from 'simple-icons'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import useCart from '../hooks/useCart'
import useStoreData from '../hooks/useStoreData'
import { formatCurrency } from '../utils/formatCurrency'
import { getWhatsAppUrl, WHATSAPP_DISPLAY_NUMBER } from '../utils/whatsapp'

const STANDARD_DELIVERY_FEE = 250
const LARGE_BOX_DELIVERY_FEE = 400
const BANK_DETAILS = [
  ['Bank', 'Meezan Digital Bank'],
  ['Account title', 'Sujal'],
  ['Account number', '99330115093503'],
]

export default function CheckoutPage() {
  const cart = useCart()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const { orders, createOrder, validateOrder } = useStoreData()
  const [formError, setFormError] = useState('')
  const orderDetails = orders.find((order) => order.id === searchParams.get('order'))
  const deliveryFee = cart.items.some((item) => item.tier.size === 47)
    ? LARGE_BOX_DELIVERY_FEE
    : STANDARD_DELIVERY_FEE
  const whatsappMessage = orderDetails
    ? [
        `Hello WingVault, I have paid the ${formatCurrency(orderDetails.deliveryFee)} delivery confirmation fee for my COD order.`,
        `Order ID: ${orderDetails.id}`,
        `Name: ${orderDetails.customer.name}`,
        `Phone: ${orderDetails.customer.phone}`,
        `Address: ${orderDetails.customer.address}, ${orderDetails.customer.city}`,
        `Items: ${orderDetails.items.map((item) => `${item.productName} (${item.tier.label}) × ${item.quantity}`).join('; ')}`,
        `Remaining balance payable on delivery: ${formatCurrency(orderDetails.subtotal)}`,
        'I am attaching the payment screenshot.',
      ].join('\n')
    : ''

  const submitOrder = (event) => {
    event.preventDefault()
    const stockError = validateOrder(cart.items)
    if (stockError) {
      setFormError(stockError)
      return
    }

    const formData = new FormData(event.currentTarget)
    const order = createOrder({
      customer: {
        name: String(formData.get('customerName')).trim(),
        phone: String(formData.get('phone')).trim(),
        email: String(formData.get('email')).trim(),
        address: String(formData.get('address')).trim(),
        city: String(formData.get('city')).trim(),
        postalCode: String(formData.get('postalCode')).trim(),
      },
      items: cart.items,
      deliveryFee,
    })
    cart.clear()
    navigate(`/checkout?order=${encodeURIComponent(order.id)}`, { replace: true })
  }

  if (orderDetails) {
    return (
      <main className="storefront-view receipt-view">
        <section className="receipt-modal spatial-card">
          <div className="receipt-check">✓</div>
          <span>AWAITING DELIVERY-FEE CONFIRMATION</span>
          <h1>Order request received</h1>
          <div className="receipt-order-id">
            <span>ORDER ID</span>
            <strong>{orderDetails.id}</strong>
          </div>
          <p>
            Transfer {formatCurrency(orderDetails.deliveryFee)} to confirm your order. The remaining balance of{' '}
            {formatCurrency(orderDetails.subtotal)} is payable by cash on delivery.
          </p>
          <div className="receipt-order-lines">
            {orderDetails.items.map((item) => (
              <div key={`${item.productId}-${item.tier.size}`}>
                <span>{item.productName} · {item.tier.label} × {item.quantity}</span>
                <b>{formatCurrency(item.tier.price * item.quantity)}</b>
              </div>
            ))}
            <div><span>Delivery confirmation fee</span><b>{formatCurrency(orderDetails.deliveryFee)}</b></div>
            <div className="receipt-total"><span>Total order value</span><b>{formatCurrency(orderDetails.total)}</b></div>
          </div>
          <dl className="receipt-customer-details">
            <div><dt>Customer</dt><dd>{orderDetails.customer.name}</dd></div>
            <div><dt>Phone</dt><dd>{orderDetails.customer.phone}</dd></div>
            <div><dt>Delivery address</dt><dd>{orderDetails.customer.address}, {orderDetails.customer.city}</dd></div>
            {orderDetails.customer.email && <div><dt>Email</dt><dd>{orderDetails.customer.email}</dd></div>}
          </dl>
          <dl className="bank-details">
            {BANK_DETAILS.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <p>
            Tap below to open WhatsApp, attach the transfer screenshot, and send your order ID and details
            to {WHATSAPP_DISPLAY_NUMBER}. Your order is confirmed after the delivery fee is verified.
          </p>
          <a
            className="whatsapp-order-link"
            href={getWhatsAppUrl(whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d={siWhatsapp.path} />
            </svg>
            Send screenshot + order details on WhatsApp
          </a>
          <Link className="solid-button" to="/">Continue Exploring</Link>
        </section>
      </main>
    )
  }

  return (
    <main className="checkout-page">
      <div className="checkout-heading">
        <Link to="/"><ArrowLeft size={13} /> Back to Fleet</Link>
        <h1>Checkout</h1>
        <p>Enter your delivery details to place a cash-on-delivery order.</p>
      </div>
      <form className="checkout-grid" onSubmit={submitOrder}>
        <div className="checkout-form">
          <section className="spatial-card checkout-card">
            <h2><span>1</span> Contact and delivery</h2>
            <div className="form-grid">
              <label>Full name *<input required name="customerName" autoComplete="name" placeholder="Your full name" /></label>
              <label>Mobile / WhatsApp *<input required name="phone" type="tel" autoComplete="tel" placeholder="03xx xxxxxxx" /></label>
              <label className="full">Email (optional)<input name="email" type="email" autoComplete="email" placeholder="you@example.com" /></label>
              <label className="full">Delivery address *<input required name="address" autoComplete="street-address" placeholder="House number, street, area" /></label>
              <label>City *<input required name="city" autoComplete="address-level2" placeholder="City" /></label>
              <label>Postal code<input name="postalCode" autoComplete="postal-code" placeholder="Postal code (optional)" /></label>
            </div>
          </section>
          <section className="spatial-card checkout-card">
            <h2><span>2</span> Delivery</h2>
            <div className="delivery-option">
              <div>
                <strong>Standard delivery</strong>
                <p>
                  {deliveryFee === LARGE_BOX_DELIVERY_FEE
                    ? 'A 47 cm aircraft requires larger packaging; this Rs. 400 fee applies once per order.'
                    : 'The Rs. 250 fee applies once per order unless a 47 cm aircraft is included.'}
                </p>
              </div>
              <b>{formatCurrency(deliveryFee)}</b>
            </div>
          </section>
          <section className="spatial-card checkout-card">
            <h2><span>3</span> Payment</h2>
            <div className="payment-option">
              <span className="payment-radio" aria-hidden="true" />
              <div>
                <strong>Cash on Delivery</strong>
                <p>Pay the remaining product balance to the courier when your order arrives.</p>
              </div>
            </div>
            <p className="payment-help">
              After placing your order, transfer the {formatCurrency(deliveryFee)} delivery fee using the account details
              shown on the confirmation page, then send us the payment screenshot on WhatsApp.
            </p>
          </section>
        </div>
        <aside className="order-summary spatial-card">
          <div className="summary-heading">
            <div><h2>Order summary</h2><p>{cart.items.length} item{cart.items.length === 1 ? '' : 's'}</p></div>
          </div>
          <div className="summary-items">
            {cart.items.map((item) => (
              <div key={`${item.model.id}-${item.tier.size}`}>
                <img src={item.model.images[0]} alt="" />
                <div><b>{item.model.name}</b><span>{item.quantity} × {item.tier.label}</span></div>
                <strong>{formatCurrency(item.tier.price * item.quantity)}</strong>
              </div>
            ))}
          </div>
          <div className="summary-totals">
            <div><span>Product subtotal (cash on delivery)</span><b>{formatCurrency(cart.subtotal)}</b></div>
            <div><span>Delivery confirmation fee</span><b>{formatCurrency(deliveryFee)}</b></div>
            <div className="grand-total"><span>Total order value</span><strong>{formatCurrency(cart.subtotal + deliveryFee)}</strong></div>
            <div className="payment-due"><span>Pay now to confirm</span><b>{formatCurrency(deliveryFee)}</b></div>
          </div>
          {formError && <p className="checkout-error" role="alert">{formError}</p>}
          <button className="place-order" type="submit" disabled={!cart.items.length}>Place COD order</button>
        </aside>
      </form>
    </main>
  )
}
