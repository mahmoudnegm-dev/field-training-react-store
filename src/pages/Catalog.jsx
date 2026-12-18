import { useEffect, useMemo, useState } from 'react'
import ProductList from '../components/ProductList.jsx'
import { useCart } from '../context/CartContext.jsx'
import { CheckIcon, SearchIcon, SparkleIcon } from '../components/Icons.jsx'
import { formatPrice, truncate } from '../utils/format.js'

function SkeletonGrid() {
  return (
    <div className="product-grid" aria-hidden="true">
      {Array.from({ length: 8 }).map((_, index) => (
        <div className="skeleton" key={index} />
      ))}
    </div>
  )
}

export default function Catalog({ products, loading, error }) {
  const { addItem, totalItems } = useCart()
  const [query, setQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState('All')
  const [toast, setToast] = useState('')

  useEffect(() => {
    if (!toast) {
      return undefined
    }
    const timer = setTimeout(() => setToast(''), 2200)
    return () => clearTimeout(timer)
  }, [toast])

  const categories = useMemo(() => {
    const unique = new Set(products.map((product) => product.category).filter(Boolean))
    return ['All', ...[...unique].sort()]
  }, [products])

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase()
    return products.filter((product) => {
      const inCategory = activeCategory === 'All' || product.category === activeCategory
      const searchable = `${product.title} ${product.category}`.toLowerCase()
      return inCategory && (term === '' || searchable.includes(term))
    })
  }, [products, query, activeCategory])

  const featured = products[0]

  const handleAdd = (product) => {
    addItem(product)
    setToast(`${truncate(product.title, 34)} added to cart`)
  }

  return (
    <div className="container-x">
      <section className="hero">
        <div className="hero-content">
          <span className="eyebrow">
            <SparkleIcon size={13} />
            Product management system
          </span>
          <h1>
            Build the catalog.
            <br />
            <em>Fill the cart.</em>
          </h1>
          <p>
            Live products from the FakeStore API, your own added items, instant search and a cart that
            follows you across every route.
          </p>

          <div className="search-wrap">
            <SearchIcon size={18} />
            <input
              className="search-input"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search products"
              aria-label="Search products"
            />
          </div>

          <div className="hero-stats">
            <div className="stat">
              <strong>{products.length}</strong>
              <span>Products</span>
            </div>
            <div className="stat">
              <strong>{Math.max(categories.length - 1, 0)}</strong>
              <span>Categories</span>
            </div>
            <div className="stat">
              <strong>{totalItems}</strong>
              <span>In cart</span>
            </div>
          </div>
        </div>
        {featured ? (
          <aside className="hero-visual">
            <div className="hero-visual-card">
              <img src={featured.image} alt={featured.title} />
              <div className="hv-body">
                <p className="hv-title">{featured.title}</p>
                <div className="hv-row">
                  <span className="hv-price">{formatPrice(featured.price)}</span>
                  {featured.rating && featured.rating.rate ? (
                    <span className="hv-rate">
                      &#9733; {Number(featured.rating.rate).toFixed(1)}
                    </span>
                  ) : (
                    <span className="hv-rate hv-rate-new">Just added</span>
                  )}
                </div>
              </div>
            </div>
          </aside>
        ) : null}
      </section>

      <div className="filters" role="group" aria-label="Filter products by category">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            className={`chip${activeCategory === category ? ' active' : ''}`}
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="section-head">
        <div>
          <h2>{activeCategory === 'All' ? 'All products' : activeCategory}</h2>
          <p>
            {loading
              ? 'Loading products...'
              : `${filtered.length} ${filtered.length === 1 ? 'product' : 'products'} shown`}
          </p>
        </div>
      </div>

      {error ? <div className="alert-error">{error}</div> : null}

      {loading ? <SkeletonGrid /> : <ProductList products={filtered} onAdd={handleAdd} />}

      {toast ? (
        <div className="toast-x" role="status">
          <CheckIcon size={16} />
          {toast}
        </div>
      ) : null}
    </div>
  )
}
