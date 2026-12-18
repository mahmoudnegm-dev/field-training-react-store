import { formatPrice } from '../utils/format.js'
import { BagIcon } from './Icons.jsx'

export default function ProductCard({ product, onAdd }) {
  const price = Number(product.price) || 0
  const originalPrice = Number(product.originalPrice) || 0
  const hasDiscount = originalPrice > price
  const discount = hasDiscount
    ? Math.round(((originalPrice - price) / originalPrice) * 100)
    : 0
  const rating = product.rating && typeof product.rating === 'object' ? product.rating : null

  return (
    <article className="product-card">
      <div className="card-media">
        <img src={product.image} alt={product.title} loading="lazy" />
        {hasDiscount ? <span className="discount-badge">-{discount}%</span> : null}
        {product.category ? <span className="category-chip">{product.category}</span> : null}
      </div>

      <div className="card-body">
        <h3 className="card-title" title={product.title}>
          {product.title}
        </h3>

        {rating ? (
          <div className="rating">
            <span className="star" aria-hidden="true">
              &#9733;
            </span>
            <b>{Number(rating.rate).toFixed(1)}</b>
            <span>({rating.count} reviews)</span>
          </div>
        ) : (
          <div className="rating">
            <span>New arrival</span>
          </div>
        )}

        <div className="price-row">
          <span className="price">{formatPrice(price)}</span>
          {hasDiscount ? <span className="old-price">{formatPrice(originalPrice)}</span> : null}
        </div>

        <button type="button" className="btn-add" onClick={() => onAdd(product)}>
          <BagIcon size={16} />
          Add to Cart
        </button>
      </div>
    </article>
  )
}
