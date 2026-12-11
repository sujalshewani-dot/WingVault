export function resolveAircraftImage(model, angle = 0) {
  return model?.images?.[angle] || model?.images?.[0] || ''
}
