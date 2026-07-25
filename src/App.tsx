import { useEffect, useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import ProductCard from './components/ProductCard'
import ProductDetail from './pages/ProductDetail'
import './App.css'

interface Product {
  id: number
  title: string
  price: number
  description: string
  image: string
  category: string
  rating: { rate: number; count: number }
}

function Home() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch products')
        return res.json()
      })
      .then((data: Product[]) => {
        setProducts(data)
        setLoading(false)
      })
      .catch(err => {
        setError(err.message)
        setLoading(false)
      })
  }, [])

  return (
    <main className="shop-main">
      {loading && (
        <div className="state-box">
          <div className="spinner" aria-label="Loading products" />
          <p>Fetching products…</p>
        </div>
      )}
      {error && (
        <div className="state-box state-box--error">
          <span className="state-icon">⚠️</span>
          <p>{error}</p>
        </div>
      )}
      {!loading && !error && (
        <section className="product-grid" aria-label="Product listing">
          {products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </section>
      )}
    </main>
  )
}

function App() {
  return (
    <BrowserRouter>
      <div className="shop-root">
        <header className="shop-header">
          <div className="shop-header-inner">
            <div className="shop-logo">
              <span className="logo-text">My Store</span>
            </div>
          </div>
        </header>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/product/:id" element={<ProductDetail />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App
