import AircraftGrid from '../components/catalog/AircraftGrid'
import CategoryFilterBar from '../components/catalog/CategoryFilterBar'
import useAircraftFilter from '../hooks/useAircraftFilter'
import useFleetMedia from '../hooks/useFleetMedia'
import useCart from '../hooks/useCart'
import useStoreData from '../hooks/useStoreData'
import { useNavigate } from 'react-router-dom'

export default function CategoryPage({ category = 'all', search = '' }) {
  const navigate = useNavigate()
  const { products } = useStoreData()
  const media = useFleetMedia()
  const cart = useCart()
  const aircraft = products.filter((item) => item.type === 'aircraft' && item.published)
  const filtered = useAircraftFilter(aircraft, category === 'all' ? null : category, search)

  const setModelAngle = (model, value) => media.setSelectedAngles((current) => ({ ...current, [model.id]: value }))
  const setModelSize = (model, value) => media.setSelectedSizes((current) => ({ ...current, [model.id]: value }))

  const title = category === 'Airbus'
    ? 'Airbus Commercial & Heavy Fleet'
    : category === 'Boeing'
      ? 'Boeing Heritage & Modern Fleet'
      : 'Die-Cast Metal Collection'

  const eyebrow = category === 'Airbus'
    ? 'AIRBUS'
    : category === 'Boeing'
      ? 'BOEING'
      : 'COMPLETE FLEET'

  const switchCategory = (next) => {
    navigate(next === 'all' ? '/shop' : `/${next.toLowerCase().replace(/\s/g, '-')}`)
  }

  const counts = {
    all: aircraft.length,
    airbus: aircraft.filter((item) => item.manufacturer === 'Airbus').length,
    boeing: aircraft.filter((item) => item.manufacturer === 'Boeing').length,
  }

  return (
    <main className="fleet-section" id="fleet">
      <div className="fleet-heading">
        <div>
          <span>{eyebrow} · {filtered.length} MODELS</span>
          <h2>{title}</h2>
        </div>
        <CategoryFilterBar category={category} count={counts} onCategory={switchCategory} />
      </div>
      <AircraftGrid
        models={filtered}
        selectedSizes={media.selectedSizes}
        selectedAngles={media.selectedAngles}
        onSize={setModelSize}
        onAngle={setModelAngle}
        onOpen={media.setActiveModel}
        onAdd={(model, tier) => cart.addItem(model, tier)}
      />
    </main>
  )
}
