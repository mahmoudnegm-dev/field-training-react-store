import { Link, NavLink } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import { BagIcon } from './Icons.jsx'
import ThemeToggle from './ThemeToggle.jsx'

const links = [
  { to: '/', label: 'Catalog', end: true },
  { to: '/add-product', label: 'Add Product', end: false },
  { to: '/cart', label: 'Cart', end: false }
]

export default function Navbar({ theme, onToggleTheme }) {
  const { totalItems } = useCart()

  return (
    <header className="navbar-x">
      <div className="container-x nav-inner">
        <Link to="/" className="brand" aria-label="NovaStore home">
          <span className="brand-mark">N</span>
          <span className="brand-name">
            Nova<span>Store</span>
          </span>
        </Link>

        <nav className="nav-links" aria-label="Main navigation">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) => `nav-link-x${isActive ? ' active' : ''}`}
            >
              {link.to === '/cart' ? <BagIcon size={17} /> : null}
              <span className="nav-link-label">{link.label}</span>
              {link.to === '/cart' && totalItems > 0 ? (
                <span className="nav-badge">{totalItems}</span>
              ) : null}
            </NavLink>
          ))}
        </nav>

        <div className="nav-actions">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
        </div>
      </div>
    </header>
  )
}
