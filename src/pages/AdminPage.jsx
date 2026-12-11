import { useMemo, useState } from 'react'
import {
  Archive, ArrowDownToLine, BarChart3, Check, ClipboardList, Eye,
  LayoutDashboard, LogOut, Package, Pencil, Plus, Search, ShieldAlert,
  ShoppingBag, X,
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { pricingTiers } from '../data/pricingTiers'
import useStoreData from '../hooks/useStoreData'
import { formatCurrency } from '../utils/formatCurrency'

const ADMIN_EMAIL = import.meta.env.VITE_ADMIN_EMAIL || ''
const ADMIN_PASSWORD_SALT = import.meta.env.VITE_ADMIN_PASSWORD_SALT || ''
const ADMIN_PASSWORD_HASH = import.meta.env.VITE_ADMIN_PASSWORD_HASH || ''
const SESSION_KEY = 'wingvault_admin_preview_session_v1'

function readSession() {
  try {
    return Boolean(ADMIN_EMAIL && window.sessionStorage.getItem(SESSION_KEY) === ADMIN_EMAIL)
  } catch (error) {
    console.error('Unable to read the local admin preview session.', error)
    return false
  }
}

async function hashPassword(password, salt) {
  if (!window.crypto?.subtle) throw new Error('Secure browser crypto is unavailable in this browser.')
  const bytes = new TextEncoder().encode(`${salt}:${password}`)
  const digest = await window.crypto.subtle.digest('SHA-256', bytes)
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, '0')).join('')
}

function createTiers(type) {
  return type === 'accessory'
    ? [{ size: 'one-size', label: 'One size', price: 0, stock: null }]
    : pricingTiers.map((tier) => ({ ...tier, price: 0, stock: null }))
}

function makeEmptyProduct() {
  return {
    id: '',
    type: 'aircraft',
    name: '',
    productCode: '',
    airline: '',
    manufacturer: 'Airbus',
    aircraftName: '',
    family: 'Aircraft',
    description: '',
    images: [],
    specs: [],
    published: true,
    featured: false,
    tiers: createTiers('aircraft'),
  }
}

function parseSpecs(value) {
  return value.split('\n').map((line) => {
    const [label, ...rest] = line.split(':')
    return [label.trim(), rest.join(':').trim()]
  }).filter(([label, text]) => label && text)
}

function ProductEditor({ product, onClose, onSave }) {
  const [form, setForm] = useState(() => product
    ? { ...product, tiers: product.tiers.map((tier) => ({ ...tier })) }
    : makeEmptyProduct())
  const [imageText, setImageText] = useState(product?.images.join('\n') || '')
  const [specText, setSpecText] = useState(product?.specs?.map(([label, value]) => `${label}: ${value}`).join('\n') || '')
  const [error, setError] = useState('')

  const setField = (key, value) => setForm((current) => ({ ...current, [key]: value }))
  const setType = (type) => setForm((current) => ({
    ...current,
    type,
    manufacturer: type === 'accessory' ? 'Accessory' : current.manufacturer === 'Accessory' ? 'Airbus' : current.manufacturer,
    tiers: createTiers(type).map((tier, index) => {
      const previous = current.tiers[index]
      return previous ? { ...tier, price: previous.price, stock: previous.stock } : tier
    }),
  }))
  const setTier = (index, key, value) => setForm((current) => ({
    ...current,
    tiers: current.tiers.map((tier, tierIndex) => tierIndex === index
      ? { ...tier, [key]: value }
      : tier),
  }))

  const submit = (event) => {
    event.preventDefault()
    const images = imageText.split('\n').map((image) => image.trim()).filter(Boolean)
    if (!form.name.trim()) {
      setError('Enter a product name.')
      return
    }
    if (!images.length) {
      setError('Add at least one public image URL or a path in /media/.')
      return
    }
    if (form.tiers.some((tier) => !Number.isFinite(Number(tier.price)) || Number(tier.price) < 0)) {
      setError('Every size needs a valid price.')
      return
    }
    const slug = form.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
    onSave({
      ...form,
      id: form.id || `${slug}-${Date.now().toString(36)}`,
      name: form.name.trim(),
      airline: form.airline.trim() || form.manufacturer,
      aircraftName: form.aircraftName.trim() || form.name.trim(),
      family: form.family.trim() || 'Aircraft',
      description: form.description.trim(),
      images,
      specs: parseSpecs(specText),
      tiers: form.tiers.map((tier) => ({
        ...tier,
        price: Number(tier.price),
        stock: tier.stock === null || tier.stock === '' ? null : Number(tier.stock),
      })),
    })
  }

  return (
    <div className="admin-modal-backdrop" onMouseDown={onClose}>
      <form className="admin-product-form" onSubmit={submit} onMouseDown={(event) => event.stopPropagation()}>
        <div className="admin-modal-heading">
          <div>
            <span>CATALOG MANAGEMENT</span>
            <h2>{product ? 'Edit product' : 'Add product'}</h2>
          </div>
          <button type="button" className="admin-icon-button" onClick={onClose} aria-label="Close editor"><X size={18} /></button>
        </div>
        <div className="admin-form-grid">
          <label>
            Product type
            <select value={form.type} onChange={(event) => setType(event.target.value)}>
              <option value="aircraft">Aircraft</option>
              <option value="accessory">Accessory</option>
            </select>
          </label>
          <label>
            Product name *
            <input required value={form.name} onChange={(event) => setField('name', event.target.value)} />
          </label>
          {form.type === 'aircraft' && (
            <>
              <label>
                Airline
                <input value={form.airline} onChange={(event) => setField('airline', event.target.value)} placeholder="Qatar Airways" />
              </label>
              <label>
                Aircraft model
                <input value={form.aircraftName} onChange={(event) => setField('aircraftName', event.target.value)} placeholder="Airbus A380" />
              </label>
              <label>
                Collection
                <select value={form.manufacturer} onChange={(event) => setField('manufacturer', event.target.value)}>
                  <option>Airbus</option>
                  <option>Boeing</option>
                  <option>Regional &amp; Heavy</option>
                </select>
              </label>
              <label>
                Aircraft family
                <input value={form.family} onChange={(event) => setField('family', event.target.value)} placeholder="A380" />
              </label>
            </>
          )}
          {form.type === 'accessory' && (
            <label>
              Collection label
              <input value={form.manufacturer} onChange={(event) => setField('manufacturer', event.target.value)} />
            </label>
          )}
          <label className="admin-form-wide">
            Product description
            <textarea rows="3" value={form.description} onChange={(event) => setField('description', event.target.value)} />
          </label>
          <label className="admin-form-wide">
            Images (one public URL or /media/ path per line) *
            <textarea rows="3" value={imageText} onChange={(event) => setImageText(event.target.value)} placeholder="/media/products/model-front.jpg" />
          </label>
          {form.type === 'accessory' && (
            <label className="admin-form-wide">
              Product details (one “Label: Value” per line)
              <textarea rows="3" value={specText} onChange={(event) => setSpecText(event.target.value)} placeholder={'Material: Die-cast metal\nFinish: Black'} />
            </label>
          )}
          <div className="admin-form-wide">
            <span className="admin-field-title">Price &amp; separate stock by size</span>
            <div className="admin-tier-editor">
              {form.tiers.map((tier, index) => (
                <div className="admin-tier-row" key={tier.size}>
                  <strong>{tier.label}{tier.scale ? ` · ${tier.scale}` : ''}</strong>
                  <label>
                    Price (PKR)
                    <input
                      type="number"
                      min="0"
                      required
                      value={tier.price}
                      onChange={(event) => setTier(index, 'price', event.target.value)}
                    />
                  </label>
                  <label>
                    Stock {tier.stock === null ? '(not set)' : ''}
                    <input
                      type="number"
                      min="0"
                      step="1"
                      value={tier.stock ?? ''}
                      placeholder="Not tracked"
                      onChange={(event) => setTier(index, 'stock', event.target.value === '' ? null : Number(event.target.value))}
                    />
                  </label>
                </div>
              ))}
            </div>
            <p className="admin-field-hint">Blank stock is untracked; set 0 to show this size as sold out.</p>
          </div>
          {form.type === 'aircraft' && (
            <label className="admin-check-row">
              <input type="checkbox" checked={form.featured} onChange={(event) => setField('featured', event.target.checked)} />
              Feature on the home page
            </label>
          )}
          <label className="admin-check-row">
            <input type="checkbox" checked={form.published} onChange={(event) => setField('published', event.target.checked)} />
            Visible in the storefront
          </label>
        </div>
        {error && <p className="admin-form-error" role="alert">{error}</p>}
        <div className="admin-form-actions">
          <button type="button" className="admin-secondary-button" onClick={onClose}>Cancel</button>
          <button type="submit" className="admin-primary-button"><Check size={16} /> Save product</button>
        </div>
      </form>
    </div>
  )
}

function AuthPage({ onLogin }) {
  const navigate = useNavigate()
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const submit = async (event) => {
    event.preventDefault()
    setError('')
    setBusy(true)
    const formData = new FormData(event.currentTarget)
    const email = String(formData.get('email')).trim().toLowerCase()
    const password = String(formData.get('password'))
    try {
      await onLogin(email, password)
      navigate('/admin', { replace: true })
    } catch (authError) {
      setError(authError.message || 'Unable to continue in preview mode.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <main className="admin-auth-page">
      <div className="admin-auth-card">
        <span className="admin-eyebrow">WINGVAULT · STORE ADMIN</span>
        <h1>Admin login</h1>
        <p>Sign in to manage products, stock, and orders.</p>
        <div className="admin-preview-warning">
          <ShieldAlert size={18} />
          <span>Frontend preview only. This browser-side login is not secure until a backend is connected.</span>
        </div>
        <form onSubmit={submit}>
          <label>Email<input required type="email" name="email" defaultValue={ADMIN_EMAIL} autoComplete="username" /></label>
          <label>Password<input required type="password" name="password" autoComplete="current-password" /></label>
          {error && <p className="admin-form-error" role="alert">{error}</p>}
          <button className="admin-primary-button" disabled={busy} type="submit">
            {busy ? 'Please wait…' : 'Login to dashboard'}
          </button>
        </form>
        <LinkToStore />
      </div>
    </main>
  )
}

function LinkToStore() {
  return <a className="admin-back-link" href="/">← Back to WingVault</a>
}

function ProductTable({ products, onEdit, onArchive }) {
  return (
    <div className="admin-table-scroll">
      <table className="admin-table">
        <thead>
          <tr>
            <th>Product</th><th>Collection</th><th>Prices</th><th>Stock by size</th><th>Visibility</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product.id}>
              <td>
                <div className="admin-product-cell">
                  <img src={product.images[0]} alt="" />
                  <div><strong>{product.name}</strong><span>{product.productCode} · {product.id}</span></div>
                </div>
              </td>
              <td>{product.manufacturer}</td>
              <td>{product.tiers.map((tier) => (
                <span className="admin-cell-line" key={tier.size}>{tier.label}: {formatCurrency(tier.price)}</span>
              ))}</td>
              <td>{product.tiers.map((tier) => (
                <span className="admin-cell-line" key={tier.size}>
                  {tier.label}: {tier.stock === null ? 'Not set' : tier.stock}
                </span>
              ))}</td>
              <td><span className={`admin-visibility ${product.published ? 'is-live' : 'is-hidden'}`}>{product.published ? 'Live' : 'Hidden'}</span></td>
              <td>
                <div className="admin-row-actions">
                  <button type="button" className="admin-mini-button" onClick={() => onEdit(product)}><Pencil size={14} /> Edit</button>
                  {product.published && (
                    <button type="button" className="admin-mini-button admin-archive-button" onClick={() => onArchive(product)}>
                      <Archive size={14} /> Hide
                    </button>
                  )}
                </div>
              </td>
            </tr>
          ))}
          {!products.length && <tr><td className="admin-empty-row" colSpan="6">No products match this search.</td></tr>}
        </tbody>
      </table>
    </div>
  )
}

function OrderList({ orders, onConfirmPayment, onStatusChange }) {
  const [actionMessage, setActionMessage] = useState('')

  const confirm = (order) => {
    const result = onConfirmPayment(order.id)
    setActionMessage(result)
  }

  if (!orders.length) {
    return <div className="admin-empty-state"><ShoppingBag size={24} /><h3>No orders yet</h3><p>Customer orders will appear here after checkout.</p></div>
  }

  return (
    <div className="admin-order-list">
      {actionMessage && (
        <p className={`admin-action-message ${actionMessage.ok ? 'success' : 'error'}`} role="status">
          {actionMessage.message}
        </p>
      )}
      {orders.map((order) => (
        <article className="admin-order-card" key={order.id}>
          <div className="admin-order-heading">
            <div><span>ORDER · {order.id}</span><h3>{order.customer.name}</h3><small>{new Date(order.createdAt).toLocaleString()}</small></div>
            <div className="admin-order-badges">
              <span className={`admin-payment-badge ${order.paymentStatus}`}>{order.paymentStatus === 'confirmed' ? 'Fee verified' : 'Fee pending'}</span>
              <span className="admin-status-badge">{order.orderStatus.replace('-', ' ')}</span>
            </div>
          </div>
          <div className="admin-order-info">
            <span>{order.customer.phone}</span>
            <span>{order.customer.address}, {order.customer.city}</span>
            {order.customer.email && <span>{order.customer.email}</span>}
          </div>
          <div className="admin-order-lines">
            {order.items.map((item) => (
              <div key={`${item.productId}-${item.tier.size}`}>
                <img src={item.image} alt="" />
                <span>{item.productName} · {item.tier.label} × {item.quantity}</span>
                <strong>{formatCurrency(item.tier.price * item.quantity)}</strong>
              </div>
            ))}
          </div>
          <div className="admin-order-totals">
            <span>Delivery fee to verify <b>{formatCurrency(order.deliveryFee)}</b></span>
            <span>COD balance <b>{formatCurrency(order.subtotal)}</b></span>
            <span>Total <b>{formatCurrency(order.total)}</b></span>
          </div>
          <div className="admin-order-actions">
            {order.paymentStatus === 'pending' ? (
              <button type="button" className="admin-primary-button" onClick={() => confirm(order)}>
                <Check size={15} /> Confirm payment &amp; deduct stock
              </button>
            ) : (
              <label className="admin-status-select">Fulfillment
                <select value={order.orderStatus} onChange={(event) => onStatusChange(order.id, event.target.value)}>
                  <option value="processing">Processing</option>
                  <option value="shipped">Shipped</option>
                  <option value="delivered">Delivered</option>
                </select>
              </label>
            )}
          </div>
        </article>
      ))}
    </div>
  )
}

export default function AdminPage() {
  const navigate = useNavigate()
  const storeData = useStoreData()
  const [authenticated, setAuthenticated] = useState(readSession)
  const [tab, setTab] = useState('overview')
  const [query, setQuery] = useState('')
  const [editingProduct, setEditingProduct] = useState(null)
  const [isAddingProduct, setIsAddingProduct] = useState(false)
  const [adminMessage, setAdminMessage] = useState('')

  const login = async (email, password) => {
    if (!ADMIN_EMAIL || !ADMIN_PASSWORD_SALT || !ADMIN_PASSWORD_HASH) {
      throw new Error('Admin preview credentials are not configured in the local environment.')
    }
    if (email !== ADMIN_EMAIL) throw new Error('Incorrect email or password.')
    const hash = await hashPassword(password, ADMIN_PASSWORD_SALT)
    if (hash !== ADMIN_PASSWORD_HASH) throw new Error('Incorrect email or password.')
    window.sessionStorage.setItem(SESSION_KEY, email)
    setAuthenticated(true)
  }

  const logout = () => {
    window.sessionStorage.removeItem(SESSION_KEY)
    setAuthenticated(false)
    setTab('overview')
    navigate('/admin/login', { replace: true })
  }

  const filteredProducts = useMemo(() => storeData.products.filter((product) => {
    const search = query.trim().toLowerCase()
    return !search || [product.name, product.productCode, product.airline, product.manufacturer]
      .filter(Boolean)
      .some((value) => value.toLowerCase().includes(search))
  }), [storeData.products, query])

  if (!authenticated) return <AuthPage onLogin={login} />

  const saveProduct = (product) => {
    if (editingProduct) storeData.updateProduct(product)
    else storeData.addProduct(product)
    setEditingProduct(null)
    setIsAddingProduct(false)
    setAdminMessage('Product saved in this browser preview.')
  }

  const doArchive = (product) => {
    if (window.confirm(`Hide "${product.name}" from the storefront?`)) {
      storeData.archiveProduct(product.id)
      setAdminMessage(`${product.name} is hidden from the storefront.`)
    }
  }

  const pendingOrders = storeData.orders.filter((order) => order.paymentStatus === 'pending').length
  const confirmedOrders = storeData.orders.filter((order) => order.paymentStatus === 'confirmed').length
  const tabs = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'products', label: 'Products', icon: Package, count: storeData.products.length },
    { id: 'orders', label: 'Orders', icon: ClipboardList, count: storeData.orders.length },
  ]

  return (
    <main className="admin-page">
      <header className="admin-header">
        <div>
          <span className="admin-eyebrow">WINGVAULT</span>
          <h1>Store admin</h1>
          <p>{ADMIN_EMAIL}</p>
        </div>
        <button type="button" className="admin-secondary-button" onClick={logout}><LogOut size={15} /> Sign out</button>
      </header>

      <div className="admin-preview-warning admin-page-warning">
        <ShieldAlert size={18} />
        <span><strong>Frontend preview only.</strong> Admin access is not secure. Products, orders, stock, and customer details exist only in this browser until a backend is connected.</span>
      </div>
      {storeData.storageError && <p className="admin-form-error" role="alert">{storeData.storageError}</p>}

      <nav className="admin-tabs" aria-label="Admin sections">
        {tabs.map(({ id, label, icon: Icon, count }) => (
          <button type="button" key={id} className={tab === id ? 'active' : ''} onClick={() => { setTab(id); setAdminMessage('') }}>
            <Icon size={16} /> {label} {count !== undefined && <span>{count}</span>}
          </button>
        ))}
      </nav>

      {adminMessage && <p className="admin-action-message" role="status">{adminMessage}</p>}
      {tab === 'overview' && (
        <section className="admin-content">
          <div className="admin-section-heading"><div><span>STORE SNAPSHOT</span><h2>Dashboard</h2></div></div>
          <div className="admin-stats-grid">
            <article><Package size={18} /><span>Catalog products</span><strong>{storeData.products.length}</strong></article>
            <article><Eye size={18} /><span>Published products</span><strong>{storeData.products.filter((item) => item.published).length}</strong></article>
            <article><ClipboardList size={18} /><span>Orders awaiting fee check</span><strong>{pendingOrders}</strong></article>
            <article><BarChart3 size={18} /><span>Payments confirmed</span><strong>{confirmedOrders}</strong></article>
          </div>
          <div className="admin-dashboard-grid">
            <section className="admin-panel">
              <div className="admin-panel-heading"><h3>Recent orders</h3><button type="button" onClick={() => setTab('orders')}>View all</button></div>
              {storeData.orders.slice(0, 5).map((order) => (
                <div className="admin-recent-order" key={order.id}>
                  <div><strong>{order.id}</strong><span>{order.customer.name} · {new Date(order.createdAt).toLocaleDateString()}</span></div>
                  <b>{formatCurrency(order.total)}</b>
                </div>
              ))}
              {!storeData.orders.length && <p className="admin-muted">No orders have been placed in this browser yet.</p>}
            </section>
            <section className="admin-panel admin-stock-panel">
              <div className="admin-panel-heading"><h3>Inventory setup</h3><Package size={17} /></div>
              <p>Every size has separate stock. Set actual stock counts to enable sold-out labels and tracked stock reduction after payment confirmation.</p>
              <button type="button" className="admin-primary-button" onClick={() => setTab('products')}>Manage inventory</button>
            </section>
          </div>
        </section>
      )}

      {tab === 'products' && (
        <section className="admin-content">
          <div className="admin-section-heading">
            <div><span>PRODUCTS ({filteredProducts.length})</span><h2>Product catalog</h2><p>Update storefront content, PKR pricing, and size-specific stock.</p></div>
            <button type="button" className="admin-primary-button" onClick={() => setIsAddingProduct(true)}><Plus size={16} /> Add product</button>
          </div>
          <div className="admin-toolbar">
            <label className="admin-search"><Search size={16} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search products or IDs" /></label>
            <span>{filteredProducts.filter((product) => product.published).length} live · {filteredProducts.filter((product) => !product.published).length} hidden</span>
          </div>
          <ProductTable products={filteredProducts} onEdit={setEditingProduct} onArchive={doArchive} />
        </section>
      )}

      {tab === 'orders' && (
        <section className="admin-content">
          <div className="admin-section-heading">
            <div><span>ORDER MANAGEMENT</span><h2>Orders ({storeData.orders.length})</h2><p>Verify the transfer screenshot on WhatsApp before confirming the delivery fee.</p></div>
          </div>
          <div className="admin-order-note"><ShieldAlert size={16} /> Payment screenshots are not uploaded or verified by this preview; check WhatsApp manually before confirmation.</div>
          <OrderList
            orders={storeData.orders}
            onConfirmPayment={storeData.confirmOrderPayment}
            onStatusChange={storeData.updateOrderStatus}
          />
        </section>
      )}

      <footer className="admin-footer">
        <span>WingVault admin preview</span>
        <a href="/" aria-label="Open storefront">Open storefront <ArrowDownToLine size={13} /></a>
      </footer>

      {(editingProduct || isAddingProduct) && (
        <ProductEditor
          product={editingProduct}
          onClose={() => { setEditingProduct(null); setIsAddingProduct(false) }}
          onSave={saveProduct}
        />
      )}
    </main>
  )
}
