import SizeSelector from '../common/SizeSelector'
import LoopingHeroVideo from './LoopingHeroVideo'
import { formatCurrency } from '../../utils/formatCurrency'

export default function EditorialHero({ model, size, onSize, onOpen, onAdd }) {
  if (!model) return null
  const tier = model.tiers.find((item) => item.size === size) || model.tiers[2]
  const soldOut = tier.stock === 0

  return (
    <section className="editorial-hero">
      <div className="hero-copy">
        <h1>FLY<br />BEYOND<br /><span>SCALE.</span></h1>
        <p>Explore Qatar Airways and Emirates aircraft, precision-crafted in four wingspans from 16 cm to 47 cm.</p>
        <a className="glass-pill" href="#fleet">Explore Fleet</a>
      </div>

      <div className="hero-center">
        <div className="hero-stage-wrap">
          <LoopingHeroVideo poster={model.images?.[0]} />
        </div>
        <div className="aircraft-floor-shadow" />
      </div>

      <div className="hero-readout">
        <div className="hero-product">
          <span>{model.airline}</span>
          <h2>{model.name}</h2>
          <strong>{formatCurrency(tier.price)}</strong>
        </div>
        <div className="hero-size">
          <div><span>Wingspan</span><b>{tier.label} · {tier.scale}</b></div>
          <SizeSelector active={size} onChange={onSize} tiers={model.tiers} />
        </div>
        <div className="hero-buttons">
          <button className="solid-button" disabled={soldOut} onClick={() => onAdd(model, tier)}>
            {soldOut ? 'Sold Out' : 'Add to Bag'}
          </button>
          <button className="glass-button" onClick={() => onOpen(model)}>View</button>
        </div>
      </div>
    </section>
  )
}
