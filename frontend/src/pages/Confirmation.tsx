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
      <main className="page-confirmation page-wrap">
        <div className="confirmation-wrap">
          <div className="confirmation-box">
            <h1>Order placed</h1>
            <p style={{ color: 'var(--text-muted)' }}>No order details found.</p>
            <Link to="/" className="btn-primary">Go home</Link>
          </div>
        </div>
      </main>
    )
  }

  return (
    <main className="page-confirmation page-wrap">
      <div className="confirmation-wrap">
        <div className="confirmation-box">
          <div className="confirmation-icon">✓</div>
          <h1>Order confirmed</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
            Thank you. Your order has been placed.
          </p>

          <div>
            <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '.06em', fontWeight: 600 }}>
              Order code
            </p>
            <div className="order-code-box" data-testid="order-code">
              {state.order_id}
            </div>
          </div>

          <div className="confirmation-totals">
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Subtotal</span>
              <span style={{ fontFamily: 'JetBrains Mono, monospace' }}>{formatMoney(state.subtotal)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Shipping</span>
              <span style={{ fontFamily: 'JetBrains Mono, monospace' }}>
                {state.shipping_fee === 0 ? 'Free' : formatMoney(state.shipping_fee)}
              </span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }} className="total">
              <span>Total</span>
              <span style={{ fontFamily: 'JetBrains Mono, monospace' }}>{formatMoney(state.total)}</span>
            </div>
          </div>

          <Link to="/" className="btn-primary" style={{ marginTop: 4, justifyContent: 'center' }}>
            Continue shopping
          </Link>
        </div>
      </div>
    </main>
  )
}
