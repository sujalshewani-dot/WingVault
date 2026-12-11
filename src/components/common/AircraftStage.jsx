import { resolveAircraftImage } from '../../utils/imagePathResolver'

export default function AircraftStage({ model, angle = 0, className = '' }) {
  return (
    <div className={`uniform-stage ${className}`}>
      <img src={resolveAircraftImage(model, angle)} alt={model?.name || 'Aircraft model'} loading="lazy" />
    </div>
  )
}
