import { useMemo } from 'react'

export default function useAircraftFilter(catalog, category, search) {
  return useMemo(() => catalog.filter((model) => {
    if (category === 'Airbus' && model.manufacturer !== 'Airbus') return false
    if (category === 'Boeing' && model.manufacturer !== 'Boeing') return false
    if (category === 'Regional & Heavy' && model.manufacturer !== 'Regional & Heavy') return false
    const needle = search.trim().toLowerCase()
    if (needle) {
      const searchableText = [model.name, model.airline, model.manufacturer, model.family]
        .filter(Boolean)
        .join(' ')
        .toLowerCase()
      return searchableText.includes(needle)
    }
    return true
  }), [catalog, category, search])
}
