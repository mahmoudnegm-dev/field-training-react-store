import { useEffect, useMemo, useState } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import axios from 'axios'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Catalog from './pages/Catalog.jsx'
import AddProductPage from './pages/AddProductPage.jsx'
import Cart from './pages/Cart.jsx'
import NotFound from './pages/NotFound.jsx'

const API_URL = 'https://fakestoreapi.com/products'
const PRODUCTS_KEY = 'novastore-products'
const THEME_KEY = 'novastore-theme'

function readStoredProducts() {
  try {
    const stored = JSON.parse(localStorage.getItem(PRODUCTS_KEY) || '[]')
    return Array.isArray(stored) ? stored : []
  } catch (error) {
    return []
  }
}

export default function App() {
  const [apiProducts, setApiProducts] = useState([])
  const [customProducts, setCustomProducts] = useState(readStoredProducts)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [theme, setTheme] = useState(() => localStorage.getItem(THEME_KEY) || 'light')
  const location = useLocation()

  useEffect(() => {
    let isMounted = true
    setLoading(true)

    axios
      .get(API_URL)
      .then((response) => {
        if (!isMounted) {
          return
        }
        setApiProducts(Array.isArray(response.data) ? response.data : [])
        setError('')
      })
      .catch(() => {
        if (!isMounted) {
          return
        }
        setError('The product service is unreachable right now. Check your connection, then reload the page.')
      })
      .finally(() => {
        if (isMounted) {
          setLoading(false)
        }
      })

    return () => {
      isMounted = false
    }
  }, [])

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem(THEME_KEY, theme)
  }, [theme])

  useEffect(() => {
    localStorage.setItem(PRODUCTS_KEY, JSON.stringify(customProducts))
  }, [customProducts])

  const products = useMemo(() => [...customProducts, ...apiProducts], [customProducts, apiProducts])

  const handleAddProduct = (product) => {
    setCustomProducts((current) => [product, ...current])
  }

  const toggleTheme = () => {
    setTheme((current) => (current === 'dark' ? 'light' : 'dark'))
  }

  return (
    <div className="app-shell">
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <main className="app-main">
        <Routes>
          <Route
            path="/"
            element={<Catalog products={products} loading={loading} error={error} />}
          />
          <Route
            path="/add-product"
            element={<AddProductPage products={products} onAddProduct={handleAddProduct} />}
          />
          <Route path="/cart" element={<Cart />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer showEng={location.pathname === '/'} />
    </div>
  )
}
