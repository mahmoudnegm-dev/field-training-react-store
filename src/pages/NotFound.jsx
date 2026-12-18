import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="container-x">
      <div className="empty notfound">
        <h3>404 - Page not found</h3>
        <p>The page you asked for does not exist in this store.</p>
        <Link to="/" className="btn-primary-x">
          Back to the catalog
        </Link>
      </div>
    </div>
  )
}
