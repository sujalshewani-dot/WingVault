import { X } from 'lucide-react'
import AircraftStage from '../common/AircraftStage'
import { formatCurrency } from '../../utils/formatCurrency'

export default function QuickViewModal({ model, size, angle, onClose, onSize, onAngle, onAdd }) {
  if (!model) return null
  const tier = model.tiers.find((item) => item.size === size) || model.tiers[2]
  const productTitle = `${model.airline} ${model.aircraftName} Airplane Model Metal (${tier.label})`
  const description = `Precision die-cast metal aviation miniature in ${tier.scale} scale, ideal for room décor, office décor, or an aviation collection.`
  const soldOut = tier.stock === 0

  return (
    <div className="modal-backdrop" onMouseDown={onClose}>
      <section className="quick-modal spatial-card" onMouseDown={(event) => event.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close"><X size={14} /></button>
        <div className="quick-gallery">
          <div className="quick-main-stage">
            <AircraftStage model={model} angle={angle} />
            <span>{angle + 1} / {model.images.length}</span>
          </div>
          <div className="quick-thumbs">
            {model.images.map((image, index) => (
              <button type="button" key={image} className={index === angle ? 'active' : ''} onClick={() => onAngle(index)}>
                <img src={image} alt={`Angle ${index + 1}`} />
              </button>
            ))}
          </div>
        </div>
        <div className="quick-details">
          <span className="quick-airline">{model.airline}</span>
          <h2 className="quick-product-title">{productTitle}</h2>
          <p>{description}</p>
          <div className="quick-size-grid">
            {model.tiers.map((item) => (
              <button
                type="button"
                key={item.size}
                className={`${item.size === size ? 'active' : ''}${item.stock === 0 ? ' sold-out' : ''}`}
                disabled={item.stock === 0}
                onClick={() => onSize(item.size)}
              >
                <strong>{item.label}</strong>
                <span>{formatCurrency(item.price)}</span>
                {item.stock === 0 && <small>Sold out</small>}
              </button>
            ))}
          </div>
          <button className="solid-button quick-add" disabled={soldOut} onClick={() => onAdd(model, tier)}>
            {soldOut ? 'Sold Out' : 'Add to Bag'}
          </button>
        </div>
      </section>
    </div>
  )
}
