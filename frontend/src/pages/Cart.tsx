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

  if (items.length === 0) {
    return (
      <main className="page-cart">
        <h1>Cart</h1>
        <p>Your cart is empty. <Link to="/">Browse products</Link></p>
      </main>
    )
  }

  return (
    <main className="page-cart">
      <h1>Cart</h1>
      <table className="cart-table">
        <thead>
          <tr>
            <th>Product</th>
            <th>Price</th>
            <th>Qty</th>
            <th>Line total</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item.product_id} data-testid="cart-row">
              <td>
                <Link to={`/products/${item.product_id}`}>{item.name}</Link>
              </td>
              <td>{formatMoney(item.price)}</td>
              <td>
                <input
                  type="number"
                  min={1}
                  max={item.stock}
                  value={item.quantity}
                  onChange={(e) =>
                    updateQty(item.product_id, Math.max(1, Math.min(item.stock, Number(e.target.value))))
                  }
                  style={{ width: 60 }}
                  data-testid="cart-qty-input"
                />
              </td>
              <td>{formatMoney(item.price * item.quantity)}</td>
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
      <div className="cart-summary">
        <p>Subtotal: {formatMoney(subtotal)}</p>
        <p>Shipping: {shipping === 0 ? 'Free' : formatMoney(shipping)}</p>
        <p><strong>Total: {formatMoney(total)}</strong></p>
        <Link to="/checkout" className="btn-primary" data-testid="checkout-btn">
          Checkout
        </Link>
      </div>
    </main>
  )
}
