import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import './ProductDetail.css'

interface Product {
  id: number
  title: string
  price: number
  description: string
  image: string
  category: string
  rating: { rate: number; count: number }
}

export default function ProductDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then(res => res.json())
      .then(data => {
        setProduct(data)
        setLoading(false)
      })
  }, [id])

  if (loading) return <div className="detail-loading">Loading…</div>
  if (!product) return <div className="detail-loading">Product not found.</div>

  return (
    <div className="detail-page">
      <button className="back-btn" onClick={() => navigate('/')}>← Back</button>
      <div className="detail-card">
        <div className="detail-image-wrap">
          <img src={product.image} alt={product.title} className="detail-image" />
        </div>
        <div className="detail-info">
          <span className="detail-badge">{product.category}</span>
          <h1 className="detail-title">{product.title}</h1>
          <p className="detail-desc">{product.description}</p>
          <div className="detail-footer">
            <span className="detail-price">${product.price.toFixed(2)}</span>
            <button className="detail-buy-btn">Add to Cart</button>
          </div>
        </div>
      </div>
    </div>
  )
}
