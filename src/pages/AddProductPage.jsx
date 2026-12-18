import { useMemo } from 'react'
import AddProductForm from '../components/AddProductForm.jsx'

export default function AddProductPage({ products, onAddProduct }) {
  const categories = useMemo(() => {
    const unique = new Set(products.map((product) => product.category).filter(Boolean))
    return [...unique].sort()
  }, [products])

  return (
    <div className="container-x">
      <div className="page-head">
        <span className="eyebrow">
          <span className="dot" />
          Product management
        </span>
        <h1>Add a new product</h1>
        <p>Every field is validated on submit. A valid product goes straight to the catalog.</p>
      </div>
      <AddProductForm categories={categories} onAddProduct={onAddProduct} />
    </div>
  )
}
