import { useContext } from 'react'
import { StoreDataContext } from '../context/StoreDataContext'

export default function useStoreData() {
  const context = useContext(StoreDataContext)
  if (!context) throw new Error('useStoreData must be used within StoreDataProvider')
  return context
}
