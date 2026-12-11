import { Search, ShoppingBag } from 'lucide-react'
import { NavLink, useNavigate } from 'react-router-dom'
import useCart from '../../hooks/useCart'

export default function Navbar({ search, onSearchChange }) {
  const cart = useCart()
  const navigate = useNavigate()
  const updateSearch = (value) => {
    onSearchChange(value)
    if (value.trim()) navigate('/shop')
  }
  const submitSearch = (event) => {
    event.preventDefault()
    navigate('/shop')
  }

  return (
    <header className="top-nav">
      <div className="nav-main">
        <button className="brand" onClick={() => navigate('/')} aria-label="WingVault home">
          <img className="brand-logo" src="/media/wingvault-logo.png" alt="WingVault" />
        </button>

        <nav className="desktop-nav" aria-label="Main navigation">
          <NavLink to="/" end className={({ isActive }) => `top-nav-link${isActive ? ' active' : ''}`}>Home</NavLink>
          <NavLink to="/airbus" className={({ isActive }) => `top-nav-link${isActive ? ' active' : ''}`}>Airbus</NavLink>
          <NavLink to="/boeing" className={({ isActive }) => `top-nav-link${isActive ? ' active' : ''}`}>Boeing</NavLink>
          <NavLink to="/accessories" className={({ isActive }) => `top-nav-link${isActive ? ' active' : ''}`}>Accessories</NavLink>
          <NavLink to="/shop" className={({ isActive }) => `top-nav-link${isActive ? ' active' : ''}`}>Shop All</NavLink>
          <NavLink to="/our-story" className={({ isActive }) => `top-nav-link${isActive ? ' active' : ''}`}>Our Story</NavLink>
        </nav>

        <div className="nav-actions">
          <form className="nav-search" role="search" onSubmit={submitSearch}>
            <label className="search-label">
              <Search size={14} aria-hidden="true" />
              <input
                type="search"
                value={search}
                onChange={(event) => updateSearch(event.target.value)}
                placeholder="Search"
                aria-label="Search aircraft"
              />
            </label>
            <button type="submit" className="nav-search-submit" aria-label="Show search results">
              <Search size={14} aria-hidden="true" />
            </button>
          </form>
          <button className="bag-button" onClick={cart.open} aria-label="Open Hangar bag">
            <ShoppingBag size={16} />
            {cart.count > 0 && <span className="nav-badge">{cart.count}</span>}
          </button>
        </div>
      </div>
      <nav className="mobile-nav" aria-label="Mobile navigation">
        <NavLink to="/" end className={({ isActive }) => `top-nav-link${isActive ? ' active' : ''}`}>Home</NavLink>
        <NavLink to="/airbus" className={({ isActive }) => `top-nav-link${isActive ? ' active' : ''}`}>Airbus</NavLink>
        <NavLink to="/boeing" className={({ isActive }) => `top-nav-link${isActive ? ' active' : ''}`}>Boeing</NavLink>
        <NavLink to="/accessories" className={({ isActive }) => `top-nav-link${isActive ? ' active' : ''}`}>Accessories</NavLink>
        <NavLink to="/shop" className={({ isActive }) => `top-nav-link${isActive ? ' active' : ''}`}>Shop All</NavLink>
        <NavLink to="/our-story" className={({ isActive }) => `top-nav-link${isActive ? ' active' : ''}`}>Our Story</NavLink>
      </nav>
    </header>
  )
}
