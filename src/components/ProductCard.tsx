import { Link } from 'react-router-dom'
import './ProductCard.css'

interface Product {
  id: number
  title: string
  price: number
  description: string
  image: string
  category: string
}

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  const shortDesc = product.description.length > 80
    ? product.description.slice(0, 80).trim() + '…'
    : product.description

  return (
    <Link to={`/product/${product.id}`} className="card-link">
      <article className="product-card">
        <div className="card-badge">{product.category}</div>
        <div className="card-image-wrap">
          <img
            src={product.image}
            alt={product.title}
            className="card-image"
            loading="lazy"
          />
        </div>
        <div className="card-body">
          <h3 className="card-title">{product.title}</h3>
          <p className="card-desc">{shortDesc}</p>
          <div className="card-footer">
            <span className="card-price">${product.price.toFixed(2)}</span>
            <button
              className="buy-btn"
              type="button"
              onClick={e => e.preventDefault()}
            >
              Add to Cart
            </button>
          </div>
        </div>
      </article>
    </Link>
  )
}
