import { Link, useLocation } from 'react-router-dom'
import { formatMoney } from '../components/Money'

interface ConfirmationState {
  order_id: string
  subtotal: number
  shipping_fee: number
  total: number
}

export function Confirmation() {
  const { state } = useLocation() as { state: ConfirmationState | null }

  if (!state) {
    return (
      <main className="page-confirmation">
        <h1>Order placed</h1>
        <p>No order details found. <Link to="/">Go home</Link></p>
      </main>
    )
  }

  return (
    <main className="page-confirmation">
      <div className="confirmation-box">
        <h1>Order placed ✓</h1>
        <p>
          Order code: <strong data-testid="order-code" style={{ fontFamily: 'JetBrains Mono, monospace' }}>{state.order_id}</strong>
        </p>
        <p>Subtotal: {formatMoney(state.subtotal)}</p>
        <p>Shipping: {state.shipping_fee === 0 ? 'Free' : formatMoney(state.shipping_fee)}</p>
        <p><strong>Total: {formatMoney(state.total)}</strong></p>
        <Link to="/" className="btn-primary" style={{ marginTop: 16, display: 'inline-block' }}>
          Continue shopping
        </Link>
      </div>
    </main>
  )
}
