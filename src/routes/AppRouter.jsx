import { Routes, Route } from 'react-router-dom'
import HomePage from '../pages/HomePage'
import CategoryPage from '../pages/CategoryPage'
import CheckoutPage from '../pages/CheckoutPage'
import OurStoryPage from '../pages/OurStoryPage'
import AccessoriesPage from '../pages/AccessoriesPage'
import AdminPage from '../pages/AdminPage'

export default function AppRouter({ search }) {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/shop" element={<CategoryPage category="all" search={search} />} />
      <Route path="/airbus" element={<CategoryPage category="Airbus" search={search} />} />
      <Route path="/boeing" element={<CategoryPage category="Boeing" search={search} />} />
      <Route path="/accessories" element={<AccessoriesPage />} />
      <Route path="/our-story" element={<OurStoryPage />} />
      <Route path="/checkout" element={<CheckoutPage />} />
      <Route path="/admin/*" element={<AdminPage />} />
    </Routes>
  )
}
