import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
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
    fetchProduct(id).then(setProduct)
  }, [id])

  if (!product) return <p>Loading…</p>

  const soldOut = product.stock === 0

  function handleAdd() {
    if (!product || soldOut) return
    addItem(
      {
        product_id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        stock: product.stock,
      },
      qty
    )
    setAdded(true)
  }

  return (
    <main className="page-product">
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
          <div className="product-meta">
            <GradeBadge grade={product.grade} />
            <span className="grade-meaning">{GRADE_LABEL[product.grade]}</span>
          </div>
          {product.battery !== null && (
            <div style={{ margin: '8px 0' }}>
              <BatteryBar value={product.battery} />
            </div>
          )}
          <p className="product-price-large">{formatMoney(product.price)}</p>
          <p className="stock-info">
            {soldOut ? (
              <span className="sold-out-label">Sold out</span>
            ) : (
              <span>In stock: {product.stock}</span>
            )}
          </p>
          {product.description && <p className="product-description">{product.description}</p>}

          {!soldOut && (
            <div className="add-to-cart">
              <label>
                Qty:{' '}
                <input
                  type="number"
                  min={1}
                  max={product.stock}
                  value={qty}
                  onChange={(e) => setQty(Math.max(1, Math.min(product!.stock, Number(e.target.value))))}
                  style={{ width: 60 }}
                  data-testid="qty-input"
                />
              </label>
              <button
                onClick={handleAdd}
                className="btn-primary"
                data-testid="add-to-cart-btn"
              >
                Add to cart
              </button>
              {added && (
                <span style={{ color: '#06D6A0', marginLeft: 8 }}>
                  Added! <button className="btn-link" onClick={() => navigate('/cart')}>View cart</button>
                </span>
              )}
            </div>
          )}
        </div>
      </div>
    </main>
  )
}
