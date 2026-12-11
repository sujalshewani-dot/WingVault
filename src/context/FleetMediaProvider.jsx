import { useState } from 'react'
import { FleetMediaContext } from './FleetMediaContext.js'

export function FleetMediaProvider({ children }) {
  const [selectedSizes, setSelectedSizes] = useState({})
  const [selectedAngles, setSelectedAngles] = useState({})
  const [activeModel, setActiveModel] = useState(null)

  return (
    <FleetMediaContext.Provider value={{
      selectedSizes, setSelectedSizes,
      selectedAngles, setSelectedAngles,
      activeModel, setActiveModel,
    }}>
      {children}
    </FleetMediaContext.Provider>
  )
}

export default FleetMediaProvider
