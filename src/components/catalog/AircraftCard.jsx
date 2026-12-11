import AircraftStage from '../common/AircraftStage'
import SizeSelector from '../common/SizeSelector'
import { formatCurrency } from '../../utils/formatCurrency'

export default function AircraftCard({ model, size, angle, onSize, onAngle, onOpen, onAdd }) {
  const tier = model.tiers.find((item) => item.size === size) || model.tiers[2]
  const soldOut = tier.stock === 0

  return (
    <article className="product-card spatial-card">
      <div className="product-stage">
        <button className="stage-button" onClick={() => onOpen(model)}>
          <AircraftStage model={model} angle={angle} />
          <span className="manufacturer-label">{model.manufacturer}</span>
        </button>
        <div className="angle-dots card-angle-dots">
          {model.images.map((image, index) => (
            <button
              type="button"
              key={image}
              className={index === angle ? 'active' : ''}
              onClick={() => onAngle(model, index)}
            >
              {index + 1}
            </button>
          ))}
        </div>
      </div>
      <div className="product-content">
        <div>
          <span>{model.airline}</span>
          <button type="button" onClick={() => onOpen(model)}><h3>{model.aircraftName}</h3></button>
        </div>
        <div className="wingspan-row">
          <span>Wingspan</span>
          <b>{tier.label} · {tier.scale}</b>
        </div>
        <SizeSelector
          active={size}
          onChange={(value) => onSize(model, value)}
          tiers={model.tiers}
          compact
        />
      </div>
      <div className="product-footer">
        <strong>{formatCurrency(tier.price)}</strong>
        <button type="button" disabled={soldOut} onClick={() => onAdd(model, tier)}>
          {soldOut ? 'Sold Out' : 'Add to Bag'}
        </button>
      </div>
    </article>
  )
}
