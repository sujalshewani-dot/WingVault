import AircraftCard from './AircraftCard'

export default function AircraftGrid(props) {
  if (!props.models.length) {
    return (
      <div className="empty-fleet spatial-card">
        <h3>No matching aircraft</h3>
        <p>Reset your search to browse the complete fleet.</p>
      </div>
    )
  }
  return (
    <div className="fleet-grid">
      {props.models.map((model) => (
        <AircraftCard
          key={model.id}
          model={model}
          size={props.selectedSizes[model.id] || model.tiers[2]?.size || model.tiers[0]?.size}
          angle={props.selectedAngles[model.id] || 0}
          onSize={props.onSize}
          onAngle={props.onAngle}
          onOpen={props.onOpen}
          onAdd={props.onAdd}
        />
      ))}
    </div>
  )
}
