import { Link } from 'react-router-dom'
import QuantityTracker from '../components/QuantityTracker.jsx'
import { useCart } from '../context/CartContext.jsx'
import { formatPrice } from '../utils/format.js'
import { ArrowIcon, BagIcon, TrashIcon } from '../components/Icons.jsx'

export default function Cart() {
  const { items, removeItem, setQuantity, clearCart, totalPrice, totalItems } = useCart()

  if (!items.length) {
    return (
      <div className="container-x">
        <div className="page-head">
          <h1>Your cart</h1>
          <p>Nothing here yet.</p>
        </div>
        <div className="empty">
          <span className="empty-icon">
            <BagIcon size={28} />
          </span>
          <h3>Your cart is empty</h3>
          <p>Browse the catalog and add a few products to see the summary build itself.</p>
          <Link to="/" className="btn-primary-x">
            Browse products
            <ArrowIcon size={16} />
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="container-x">
      <div className="page-head">
        <h1>Your cart</h1>
        <p>
          {totalItems} {totalItems === 1 ? 'item' : 'items'} ready to review.
        </p>
      </div>

      <div className="cart-layout">
        <div className="cart-list">
          {items.map((item) => (
            <div className="cart-row" key={item.id}>
              <div className="cart-thumb">
                <img src={item.image} alt={item.title} loading="lazy" />
              </div>

              <div className="cart-info">
                <h3>{item.title}</h3>
                <span>{item.category || 'Product'}</span>
                <p className="cart-unit">{formatPrice(item.price)} each</p>
              </div>

              <div className="cart-side">
                <QuantityTracker
                  value={item.quantity}
                  onChange={(quantity) => setQuantity(item.id, quantity)}
                />
                <span className="cart-line-total">{formatPrice(Number(item.price) * item.quantity)}</span>
                <button
                  type="button"
                  className="icon-btn"
                  onClick={() => removeItem(item.id)}
                  aria-label={`Remove ${item.title} from cart`}
                  title="Remove item"
                >
                  <TrashIcon size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>

        <aside className="summary">
          <h2>Order summary</h2>
          <div className="summary-row">
            <span>Items</span>
            <span>{totalItems}</span>
          </div>
          <div className="summary-row">
            <span>Subtotal</span>
            <span>{formatPrice(totalPrice)}</span>
          </div>
          <div className="summary-row">
            <span>Shipping</span>
            <span>Free</span>
          </div>
          <div className="summary-row total">
            <span>Total</span>
            <span>{formatPrice(totalPrice)}</span>
          </div>

          <div className="summary-actions">
            <Link to="/" className="btn-primary-x">
              Continue shopping
              <ArrowIcon size={16} />
            </Link>
            <button type="button" className="btn-ghost" onClick={clearCart}>
              Clear cart
            </button>
          </div>
        </aside>
      </div>
    </div>
  )
}
