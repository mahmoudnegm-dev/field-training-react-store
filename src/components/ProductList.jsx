import ProductCard from './ProductCard.jsx'

export default function ProductList({ products, onAdd }) {
  if (!products.length) {
    return (
      <div className="empty">
        <h3>No products found</h3>
        <p>Try a different search term or pick another category.</p>
      </div>
    )
  }

  return (
    <div className="product-grid">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} onAdd={onAdd} />
      ))}
    </div>
  )
}
