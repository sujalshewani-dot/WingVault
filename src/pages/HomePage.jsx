import { Link } from 'react-router-dom'
import EditorialHero from '../components/hero/EditorialHero'
import AircraftGrid from '../components/catalog/AircraftGrid'
import useFleetMedia from '../hooks/useFleetMedia'
import useCart from '../hooks/useCart'
import useStoreData from '../hooks/useStoreData'

export default function HomePage() {
  const media = useFleetMedia()
  const cart = useCart()
  const { products } = useStoreData()
  const aircraft = products.filter((item) => item.type === 'aircraft' && item.published)
  const featuredAirlineModels = aircraft.filter((item) => item.featured)
  const hero = aircraft.find((item) => item.id === 'emirates-airbus-a380') || aircraft[0]
  const size = media.selectedSizes[hero?.id] || hero?.tiers[2]?.size || 30
  const angle = media.selectedAngles[hero?.id] || 0

  const setSize = (value) => {
    if (hero) media.setSelectedSizes((current) => ({ ...current, [hero.id]: value }))
  }
  const setAngle = (value) => {
    if (hero) media.setSelectedAngles((current) => ({ ...current, [hero.id]: value }))
  }
  const setModelAngle = (model, value) => media.setSelectedAngles((current) => ({ ...current, [model.id]: value }))
  const setModelSize = (model, value) => media.setSelectedSizes((current) => ({ ...current, [model.id]: value }))
  const addModel = (model, tier) => cart.addItem(model, tier)

  return (
    <div className="storefront-view">
      <EditorialHero
        model={hero}
        size={size}
        angle={angle}
        onSize={setSize}
        onAngle={setAngle}
        onOpen={media.setActiveModel}
        onAdd={addModel}
      />
      <section className="fleet-section" id="fleet">
        <div className="fleet-heading">
          <div>
            <span>FEATURED AIRLINES · {featuredAirlineModels.length}</span>
            <h2>Explore the Fleet</h2>
          </div>
        </div>
        <AircraftGrid
          models={featuredAirlineModels}
          selectedSizes={media.selectedSizes}
          selectedAngles={media.selectedAngles}
          onSize={setModelSize}
          onAngle={setModelAngle}
          onOpen={media.setActiveModel}
          onAdd={addModel}
        />
        <div className="fleet-cta">
          <Link className="fleet-all-link" to="/shop">Explore All Collections</Link>
        </div>
      </section>
    </div>
  )
}
