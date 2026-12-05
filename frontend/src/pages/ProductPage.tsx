import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { fetchProduct, type Product } from '../api'
import { useCart } from '../CartContext'
import { BatteryBar } from '../components/BatteryBar'
import { GradeBadge, GRADE_LABEL } from '../components/GradeBadge'
import { formatMoney } from '../components/Money'

export function ProductPage() {
  const { id } = useParams<{ id: string }>()
  const [product, setProduct] = useState<Product | null>(null)
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)
  const { addItem } = useCart()
  const navigate = useNavigate()

  useEffect(() => {
    if (!id) return
    setProduct(null)
    fetchProduct(id).then(setProduct)
  }, [id])

  if (!product) {
    return (
      <main className="page-product page-wrap">
        <div className="product-detail">
          <div className="skeleton-card" style={{ borderRadius: 18 }}>
            <div className="skeleton-img" style={{ aspectRatio: '4/3' }} />
          </div>
          <div className="skeleton-body" style={{ gap: 20 }}>
            <div className="skeleton-line w-3-4" style={{ height: 28 }} />
            <div className="skeleton-line w-1-2" />
            <div className="skeleton-line w-full" />
            <div className="skeleton-line w-1-2" style={{ height: 28 }} />
          </div>
        </div>
      </main>
    )
  }

  const soldOut = product.stock === 0

  function handleAdd() {
    if (!product || soldOut) return
    addItem(
      { product_id: product.id, name: product.name, price: product.price, image: product.image, stock: product.stock },
      qty
    )
    setAdded(true)
  }

  return (
    <main className="page-product page-wrap">
      <div className="breadcrumb">
        <Link to="/">Shop</Link>
        <span className="breadcrumb-sep">›</span>
        <span>{product.name}</span>
      </div>

      <div className="product-detail">
        <div className="product-detail-image">
          {product.image ? (
            <img src={`/${product.image}`} alt={product.name} />
          ) : (
            <div className="product-image-placeholder large" />
          )}
        </div>

        <div className="product-detail-info">
          <h1>{product.name}</h1>

          <div className="grade-pill">
            <GradeBadge grade={product.grade} />
            <span className="grade-meaning">{GRADE_LABEL[product.grade]}</span>
          </div>

          {product.battery !== null && <BatteryBar value={product.battery} />}

          <p className="product-price-large">{formatMoney(product.price)}</p>

          <div>
            {soldOut ? (
              <span className="stock-chip sold-out">✕ Sold out</span>
            ) : (
              <span className="stock-chip in-stock">✓ {product.stock} in stock</span>
            )}
          </div>

          {product.description && (
            <p className="product-description">{product.description}</p>
          )}

          {!soldOut && (
            <div className="add-to-cart">
              <span className="qty-label">
                Qty
                <input
                  type="number"
                  min={1}
                  max={product.stock}
                  value={qty}
                  onChange={(e) =>
                    setQty(Math.max(1, Math.min(product!.stock, Number(e.target.value))))
                  }
                  className="qty-input"
                  data-testid="qty-input"
                />
              </span>
              <button onClick={handleAdd} className="btn-primary" data-testid="add-to-cart-btn">
                Add to cart
              </button>
              {added && (
                <span className="added-flash">
                  ✓ Added
                  <button className="btn-link" onClick={() => navigate('/cart')}>
                    View cart
                  </button>
                </span>
              )}
            </div>
          )}
        </div>
      </div>
    </main>
  )
}
