import { useLayoutEffect, useState } from 'react'
import { BrowserRouter, useLocation } from 'react-router-dom'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import WhatsAppButton from './components/layout/WhatsAppButton'
import CartDrawer from './components/cart/CartDrawer'
import QuickViewModal from './components/catalog/QuickViewModal'
import AppRouter from './routes/AppRouter'
import CartProvider from './context/CartProvider'
import FleetMediaProvider from './context/FleetMediaProvider'
import StoreDataProvider from './context/StoreDataProvider'
import useCart from './hooks/useCart'
import useFleetMedia from './hooks/useFleetMedia'
import './App.css'

function AppShell() {
  const [search, setSearch] = useState('')
  const { pathname } = useLocation()
  const media = useFleetMedia()
  const cart = useCart()
  const model = media.activeModel
  const size = model ? media.selectedSizes[model.id] || 30 : 30
  const angle = model ? media.selectedAngles[model.id] || 0 : 0
  const isAdminRoute = pathname.startsWith('/admin')

  useLayoutEffect(() => {
    window.history.scrollRestoration = 'manual'
    window.scrollTo(0, 0)
  }, [pathname])

  const setSize = (value) => {
    if (model) media.setSelectedSizes((current) => ({ ...current, [model.id]: value }))
  }
  const setAngle = (value) => {
    if (model) media.setSelectedAngles((current) => ({ ...current, [model.id]: value }))
  }
  const addModel = (selectedModel, tier) => {
    cart.addItem(selectedModel, tier)
    media.setActiveModel(null)
  }

  if (isAdminRoute) return <AppRouter search={search} />

  return (
    <>
      <div className="ambient-orb orb-one" />
      <div className="ambient-orb orb-two" />
      <div className="ambient-orb orb-three" />
      <div className="editorial-shell">
        <Navbar search={search} onSearchChange={setSearch} />
        <AppRouter search={search} />
        <Footer />
      </div>
      <QuickViewModal
        model={model}
        size={size}
        angle={angle}
        onClose={() => media.setActiveModel(null)}
        onSize={setSize}
        onAngle={setAngle}
        onAdd={addModel}
      />
      <CartDrawer />
      <WhatsAppButton />
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <StoreDataProvider>
        <CartProvider>
          <FleetMediaProvider>
            <AppShell />
          </FleetMediaProvider>
        </CartProvider>
      </StoreDataProvider>
    </BrowserRouter>
  )
}
