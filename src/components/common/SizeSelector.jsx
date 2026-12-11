export default function SizeSelector({ active, onChange, compact = false, tiers = [] }) {
  return (
    <div className={compact ? 'size-pills compact' : 'size-pills'}>
      {tiers.map((tier) => {
        const soldOut = tier.stock === 0
        return (
        <button
          type="button"
          key={tier.size}
          className={`${active === tier.size ? 'active' : ''}${soldOut ? ' sold-out' : ''}`}
          disabled={soldOut}
          aria-label={`${tier.label}${soldOut ? ', sold out' : ''}`}
          onClick={() => onChange(tier.size)}
        >
          {compact ? `${tier.size}cm` : tier.label}
          {soldOut && <small>Sold</small>}
        </button>
        )
      })}
    </div>
  )
}
