import { useContext } from 'react'
import { FleetMediaContext } from '../context/FleetMediaContext.js'

export default function useFleetMedia() {
  const context = useContext(FleetMediaContext)
  if (!context) throw new Error('useFleetMedia must be used inside FleetMediaProvider')
  return context
}
