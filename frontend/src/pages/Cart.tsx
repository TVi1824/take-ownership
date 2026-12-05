import { Link } from 'react-router-dom'
import { useCart } from '../CartContext'
import { formatMoney } from '../components/Money'

const FREE_THRESHOLD = 500_000
const SHIP_FEE = 30_000

export function Cart() {
  const { items, updateQty, removeItem } = useCart()

  const subtotal = items.reduce((s, i) => s + i.price * i.quantity, 0)
  const shipping = subtotal >= FREE_THRESHOLD ? 0 : SHIP_FEE
  const total = subtotal + shipping
  const toFreeShipping = FREE_THRESHOLD - subtotal

  if (items.length === 0) {
    return (
      <main className="page-cart page-wrap">
        <h1>Cart</h1>
        <div className="empty-cart">
          <div className="empty-cart-icon">🛒</div>
          <h2>Your cart is empty</h2>
          <p>Add some devices to get started.</p>
          <Link to="/" className="btn-primary" style={{ marginTop: 8 }}>Browse devices</Link>
        </div>
      </main>
    )
  }

  return (
    <main className="page-cart page-wrap">
      <h1>Cart</h1>
      <div className="cart-layout">
        <div className="cart-items">
          <table className="cart-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Price</th>
                <th>Qty</th>
                <th>Total</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.product_id} data-testid="cart-row">
                  <td>
                    <div className="cart-product-cell">
                      {item.image && (
                        <img src={`/${item.image}`} alt={item.name} className="cart-thumb" />
                      )}
                      <Link to={`/products/${item.product_id}`} className="cart-product-name">
                        {item.name}
                      </Link>
                    </div>
                  </td>
                  <td style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.88rem' }}>
                    {formatMoney(item.price)}
                  </td>
                  <td>
                    <input
                      type="number"
                      min={1}
                      max={item.stock}
                      value={item.quantity}
                      onChange={(e) =>
                        updateQty(item.product_id, Math.max(1, Math.min(item.stock, Number(e.target.value))))
                      }
                      className="cart-qty-input"
                      data-testid="cart-qty-input"
                    />
                  </td>
                  <td style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.88rem', fontWeight: 600 }}>
                    {formatMoney(item.price * item.quantity)}
                  </td>
                  <td>
                    <button
                      onClick={() => removeItem(item.product_id)}
                      className="btn-danger-sm"
                      data-testid="cart-remove-btn"
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="cart-summary-box">
          <h2>Order summary</h2>
          <div className="summary-row">
            <span>Subtotal</span>
            <span style={{ fontFamily: 'JetBrains Mono, monospace' }}>{formatMoney(subtotal)}</span>
          </div>
          <div className="summary-row">
            <span>Shipping</span>
            {shipping === 0 ? (
              <span className="free-shipping-badge">Free</span>
            ) : (
              <span style={{ fontFamily: 'JetBrains Mono, monospace' }}>{formatMoney(shipping)}</span>
            )}
          </div>
          {shipping > 0 && toFreeShipping > 0 && (
            <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
              Add {formatMoney(toFreeShipping)} more for free shipping
            </p>
          )}
          <hr className="divider" />
          <div className="summary-row total">
            <span>Total</span>
            <span style={{ fontFamily: 'JetBrains Mono, monospace' }}>{formatMoney(total)}</span>
          </div>
          <Link to="/checkout" className="btn-primary" style={{ width: '100%', justifyContent: 'center' }} data-testid="checkout-btn">
            Checkout →
          </Link>
        </div>
      </div>
    </main>
  )
}
