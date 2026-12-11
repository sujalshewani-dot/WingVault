import AircraftStage from '../common/AircraftStage'

const featuredDetails = {
  'pakistan-international-airlines-boeing-747': {
    airline: 'Pakistan International Airlines (PIA)',
    country: 'Pakistan',
    aircraft: 'Boeing 747',
  },
  'qatar-airways-airbus-a380': {
    airline: 'Qatar Airways',
    country: 'Qatar',
    aircraft: 'Airbus A380',
  },
  'emirates-airbus-a380': {
    airline: 'Emirates',
    country: 'United Arab Emirates',
    aircraft: 'Airbus A380',
  },
}

export default function MiniAircraftStrip({ models, onOpen }) {
  return (
    <div className="hero-mini-grid">
      {models.map((model) => (
        <button type="button" className="hero-mini-card" key={model.id} onClick={() => onOpen(model)}>
          <AircraftStage model={model} />
          <div>
            <span>{featuredDetails[model.id]?.airline || model.airline}</span>
            <h3>{featuredDetails[model.id]?.country} · {featuredDetails[model.id]?.aircraft || model.family}</h3>
          </div>
        </button>
      ))}
    </div>
  )
}
