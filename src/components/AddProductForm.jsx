import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import ProductCard from './ProductCard.jsx'
import { ArrowIcon } from './Icons.jsx'

const PLACEHOLDER_IMAGE =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300"><rect width="400" height="300" fill="#eef2ff"/><circle cx="200" cy="128" r="34" fill="#c7d2fe"/><rect x="120" y="186" width="160" height="12" rx="6" fill="#c7d2fe"/><rect x="150" y="212" width="100" height="10" rx="5" fill="#dbeafe"/></svg>'
  )

const emptyForm = {
  title: '',
  price: '',
  originalPrice: '',
  category: '',
  image: '',
  description: ''
}

export default function AddProductForm({ categories, onAddProduct }) {
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const navigate = useNavigate()

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
    setErrors((current) => {
      if (!current[name]) {
        return current
      }
      const next = { ...current }
      delete next[name]
      return next
    })
  }

  const validate = () => {
    const next = {}
    const price = Number(form.price)
    const originalPrice = form.originalPrice === '' ? 0 : Number(form.originalPrice)

    if (form.title.trim().length < 3) {
      next.title = 'Product name needs at least 3 characters.'
    }
    if (!form.price.trim()) {
      next.price = 'Price is required.'
    } else if (!Number.isFinite(price) || price <= 0) {
      next.price = 'Enter a price greater than 0.'
    }
    if (form.originalPrice !== '' && (!Number.isFinite(originalPrice) || originalPrice <= price)) {
      next.originalPrice = 'Original price must be higher than the selling price.'
    }
    if (!form.category.trim()) {
      next.category = 'Category is required.'
    }
    if (form.image.trim() && !/^https?:\/\/\S+$/i.test(form.image.trim())) {
      next.image = 'Use a full image URL that starts with http.'
    }
    if (form.description.trim() && form.description.trim().length < 10) {
      next.description = 'Description needs at least 10 characters.'
    }
    return next
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const validation = validate()
    setErrors(validation)

    if (Object.keys(validation).length > 0) {
      return
    }

    const price = Number(form.price)
    const originalPrice = form.originalPrice === '' ? 0 : Number(form.originalPrice)

    onAddProduct({
      id: `local-${Date.now()}`,
      title: form.title.trim(),
      price,
      originalPrice: originalPrice > price ? originalPrice : 0,
      category: form.category.trim(),
      image: form.image.trim() || PLACEHOLDER_IMAGE,
      description: form.description.trim(),
      rating: null
    })

    setForm(emptyForm)
    setErrors({})
    navigate('/')
  }

  const handleReset = () => {
    setForm(emptyForm)
    setErrors({})
  }

  const previewProduct = {
    id: 'preview',
    title: form.title.trim() || 'Your product name',
    price: Number(form.price) || 0,
    originalPrice: Number(form.originalPrice) || 0,
    category: form.category.trim() || 'Category',
    image: form.image.trim() || PLACEHOLDER_IMAGE,
    rating: null
  }

  const fieldClass = (name) => (errors[name] ? 'field has-error' : 'field')

  return (
    <div className="form-layout">
      <form className="form-card" onSubmit={handleSubmit} noValidate>
        <div className="form-grid">
          <div className={`${fieldClass('title')} full`}>
            <label htmlFor="title">Product name</label>
            <input
              id="title"
              name="title"
              type="text"
              value={form.title}
              onChange={handleChange}
              placeholder="Wireless noise cancelling headphones"
              autoComplete="off"
            />
            {errors.title ? <span className="error">{errors.title}</span> : null}
          </div>

          <div className={fieldClass('price')}>
            <label htmlFor="price">Price (USD)</label>
            <input
              id="price"
              name="price"
              type="number"
              min="0"
              step="0.01"
              value={form.price}
              onChange={handleChange}
              placeholder="129.99"
            />
            {errors.price ? <span className="error">{errors.price}</span> : null}
          </div>

          <div className={fieldClass('originalPrice')}>
            <label htmlFor="originalPrice">Original price (optional)</label>
            <input
              id="originalPrice"
              name="originalPrice"
              type="number"
              min="0"
              step="0.01"
              value={form.originalPrice}
              onChange={handleChange}
              placeholder="179.99"
            />
            {errors.originalPrice ? <span className="error">{errors.originalPrice}</span> : null}
          </div>

          <div className={fieldClass('category')}>
            <label htmlFor="category">Category</label>
            <input
              id="category"
              name="category"
              type="text"
              list="category-options"
              value={form.category}
              onChange={handleChange}
              placeholder="electronics"
              autoComplete="off"
            />
            <datalist id="category-options">
              {categories.map((category) => (
                <option key={category} value={category} />
              ))}
            </datalist>
            {errors.category ? <span className="error">{errors.category}</span> : null}
          </div>

          <div className={fieldClass('image')}>
            <label htmlFor="image">Image URL (optional)</label>
            <input
              id="image"
              name="image"
              type="url"
              value={form.image}
              onChange={handleChange}
              placeholder="https://example.com/photo.jpg"
            />
            {errors.image ? <span className="error">{errors.image}</span> : null}
          </div>

          <div className={`${fieldClass('description')} full`}>
            <label htmlFor="description">Description (optional)</label>
            <textarea
              id="description"
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Short summary that appears on the product page."
            />
            {errors.description ? <span className="error">{errors.description}</span> : null}
          </div>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn-primary-x">
            Add Product
            <ArrowIcon size={16} />
          </button>
          <button type="button" className="btn-ghost" onClick={handleReset}>
            Reset form
          </button>
        </div>
      </form>

      <aside className="preview-panel">
        <span className="preview-label">Live card preview</span>
        <ProductCard product={previewProduct} onAdd={() => {}} />
        <p className="preview-hint">
          Set an original price higher than the price to see the discount percentage calculate itself.
        </p>
      </aside>
    </div>
  )
}
