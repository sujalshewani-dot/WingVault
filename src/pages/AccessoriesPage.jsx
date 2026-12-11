import { useState } from 'react'
import { X } from 'lucide-react'
import { formatCurrency } from '../utils/formatCurrency'
import useCart from '../hooks/useCart'
import useStoreData from '../hooks/useStoreData'

export default function AccessoriesPage() {
  const cart = useCart()
  const { products } = useStoreData()
  const [selectedImages, setSelectedImages] = useState({})
  const [quickViewId, setQuickViewId] = useState(null)
  const accessories = products.filter((item) => item.type === 'accessory' && item.published)
  const quickViewProduct = accessories.find((item) => item.id === quickViewId)

  const addToBag = (product) => {
    const tier = product.tiers[0]
    if (tier.stock === 0) return
    cart.addItem(product, tier)
    setQuickViewId(null)
  }

  return (
    <main className="accessories-page">
      <div className="fleet-heading accessories-heading">
        <div>
          <span>WINGVAULT · ACCESSORIES</span>
          <h1>Display beyond the runway.</h1>
          <p>Explore collectibles for your desk, shelf, or home.</p>
        </div>
      </div>

      {accessories.length ? (
        <div className="accessories-grid">
          {accessories.map((product) => {
            const tier = product.tiers[0]
            const imageIndex = Math.min(selectedImages[product.id] || 0, product.images.length - 1)
            const soldOut = tier.stock === 0
            const openQuickView = () => setQuickViewId(product.id)
            return (
              <article className="product-card spatial-card accessory-card" key={product.id}>
                <div className="product-stage">
                  <button className="stage-button" onClick={openQuickView}>
                    <div className="uniform-stage">
                      <img src={product.images[imageIndex]} alt={product.name} />
                    </div>
                    <span className="manufacturer-label">ACCESSORY</span>
                  </button>
                  <div className="angle-dots card-angle-dots">
                    {product.images.map((image, index) => (
                      <button
                        type="button"
                        key={image}
                        className={index === imageIndex ? 'active' : ''}
                        aria-label={`Show product photo ${index + 1}`}
                        onClick={() => setSelectedImages((current) => ({ ...current, [product.id]: index }))}
                      >
                        {index + 1}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="product-content">
                  <div>
                    <span>{product.manufacturer}</span>
                    <button type="button" onClick={openQuickView}>
                      <span className="accessory-card-title">{product.name}</span>
                    </button>
                    <p className="accessory-card-copy">{product.description}</p>
                  </div>
                </div>
                <div className="product-footer">
                  <strong>{formatCurrency(tier.price)}</strong>
                  <button type="button" disabled={soldOut} onClick={() => addToBag(product)}>
                    {soldOut ? 'Sold Out' : 'Add to Bag'}
                  </button>
                </div>
              </article>
            )
          })}
        </div>
      ) : (
        <div className="empty-fleet spatial-card">
          <h3>No accessories available</h3>
          <p>Check back soon for new collectibles.</p>
        </div>
      )}

      {quickViewProduct && (
        <div className="modal-backdrop" onMouseDown={() => setQuickViewId(null)}>
          <section
            className="quick-modal spatial-card accessory-quick-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="accessory-quick-title"
            onMouseDown={(event) => event.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={() => setQuickViewId(null)}
              aria-label="Close"
            >
              <X size={14} />
            </button>
            <div className="quick-gallery">
              <div className="quick-main-stage">
                <div className="uniform-stage">
                  <img
                    src={quickViewProduct.images[Math.min(selectedImages[quickViewProduct.id] || 0, quickViewProduct.images.length - 1)]}
                    alt={quickViewProduct.name}
                  />
                </div>
                <span>{(selectedImages[quickViewProduct.id] || 0) + 1} / {quickViewProduct.images.length}</span>
              </div>
              <div className="quick-thumbs accessory-quick-thumbs">
                {quickViewProduct.images.map((image, index) => (
                  <button
                    type="button"
                    key={image}
                    className={index === (selectedImages[quickViewProduct.id] || 0) ? 'active' : ''}
                    aria-label={`View product photo ${index + 1}`}
                    onClick={() => setSelectedImages((current) => ({ ...current, [quickViewProduct.id]: index }))}
                  >
                    <img src={image} alt="" />
                  </button>
                ))}
              </div>
            </div>
            <div className="quick-details accessory-quick-details">
              <span className="quick-airline">WINGVAULT ACCESSORY · {quickViewProduct.manufacturer}</span>
              <h2 className="accessory-quick-title" id="accessory-quick-title">{quickViewProduct.name}</h2>
              <p>{quickViewProduct.description}</p>
              <dl className="accessory-specs">
                {(quickViewProduct.specs || []).map(([label, value]) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
              <div className="accessory-price">
                <span>Price</span>
                <strong>{formatCurrency(quickViewProduct.tiers[0].price)}</strong>
              </div>
              <button
                className="solid-button quick-add"
                disabled={quickViewProduct.tiers[0].stock === 0}
                onClick={() => addToBag(quickViewProduct)}
              >
                {quickViewProduct.tiers[0].stock === 0 ? 'Sold Out' : 'Add to Bag'}
              </button>
            </div>
          </section>
        </div>
      )}
    </main>
  )
}
