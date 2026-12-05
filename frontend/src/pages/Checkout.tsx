import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { placeOrder } from '../api'
import { useCart } from '../CartContext'
import { formatMoney } from '../components/Money'

const FREE_THRESHOLD = 500_000
const SHIP_FEE = 30_000

export function Checkout() {
  const { items, clearCart } = useCart()
  const navigate = useNavigate()

  const [form, setForm] = useState({
    customer_name: '',
    customer_phone: '',
    customer_email: '',
    customer_address: '',
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [submitting, setSubmitting] = useState(false)
  const [apiError, setApiError] = useState('')

  const subtotal = items.reduce((s, i) => s + i.price * i.quantity, 0)
  const shipping = subtotal >= FREE_THRESHOLD ? 0 : SHIP_FEE
  const total = subtotal + shipping

  function validate() {
    const e: Record<string, string> = {}
    if (!form.customer_name.trim()) e.customer_name = 'Name is required'
    if (!form.customer_phone.trim()) e.customer_phone = 'Phone is required'
    if (!form.customer_email.trim()) e.customer_email = 'Email is required'
    if (!form.customer_address.trim()) e.customer_address = 'Address is required'
    return e
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      return
    }
    setSubmitting(true)
    setApiError('')
    try {
      const result = await placeOrder({
        ...form,
        lines: items.map((i) => ({ product_id: i.product_id, quantity: i.quantity })),
      })
      clearCart()
      navigate('/confirmation', { state: result })
    } catch (err: unknown) {
      setApiError(err instanceof Error ? err.message : 'Failed to place order')
    } finally {
      setSubmitting(false)
    }
  }

  if (items.length === 0) {
    return (
      <main className="page-checkout page-wrap">
        <h1>Checkout</h1>
        <p style={{ color: 'var(--text-muted)' }}>Your cart is empty.</p>
      </main>
    )
  }

  return (
    <main className="page-checkout page-wrap">
      <h1>Checkout</h1>
      <div className="checkout-layout">
        <div className="checkout-card">
          <h2>Delivery details</h2>
          <form onSubmit={handleSubmit} className="checkout-form" data-testid="checkout-form" noValidate>
            <div className="form-field">
              <label htmlFor="customer_name">Full name</label>
              <input
                id="customer_name"
                placeholder="Nguyen Van A"
                value={form.customer_name}
                onChange={(e) => setForm((f) => ({ ...f, customer_name: e.target.value }))}
                data-testid="input-name"
              />
              {errors.customer_name && <span className="field-error">⚠ {errors.customer_name}</span>}
            </div>
            <div className="form-field">
              <label htmlFor="customer_phone">Phone number</label>
              <input
                id="customer_phone"
                placeholder="0901234567"
                value={form.customer_phone}
                onChange={(e) => setForm((f) => ({ ...f, customer_phone: e.target.value }))}
                data-testid="input-phone"
              />
              {errors.customer_phone && <span className="field-error">⚠ {errors.customer_phone}</span>}
            </div>
            <div className="form-field">
              <label htmlFor="customer_email">Email address</label>
              <input
                id="customer_email"
                type="email"
                placeholder="you@example.com"
                value={form.customer_email}
                onChange={(e) => setForm((f) => ({ ...f, customer_email: e.target.value }))}
                data-testid="input-email"
              />
              {errors.customer_email && <span className="field-error">⚠ {errors.customer_email}</span>}
            </div>
            <div className="form-field">
              <label htmlFor="customer_address">Delivery address</label>
              <textarea
                id="customer_address"
                placeholder="Street, district, city"
                value={form.customer_address}
                onChange={(e) => setForm((f) => ({ ...f, customer_address: e.target.value }))}
                data-testid="input-address"
                rows={3}
              />
              {errors.customer_address && <span className="field-error">⚠ {errors.customer_address}</span>}
            </div>
            {apiError && <p className="api-error">{apiError}</p>}
            <button
              type="submit"
              className="btn-primary"
              disabled={submitting}
              data-testid="place-order-btn"
              style={{ marginTop: 4 }}
            >
              {submitting ? 'Placing order…' : 'Place order →'}
            </button>
          </form>
        </div>

        <div className="summary-card">
          <h2>Order summary</h2>
          <div className="summary-items">
            {items.map((i) => (
              <div key={i.product_id} className="summary-item-line">
                <span>{i.name} × {i.quantity}</span>
                <span style={{ fontFamily: 'JetBrains Mono, monospace', whiteSpace: 'nowrap' }}>
                  {formatMoney(i.price * i.quantity)}
                </span>
              </div>
            ))}
          </div>
          <div className="summary-line">
            <span>Subtotal</span>
            <span style={{ fontFamily: 'JetBrains Mono, monospace' }}>{formatMoney(subtotal)}</span>
          </div>
          <div className="summary-line">
            <span>Shipping</span>
            {shipping === 0 ? (
              <span style={{ color: 'var(--sea-green-dk)', fontWeight: 600 }}>Free</span>
            ) : (
              <span style={{ fontFamily: 'JetBrains Mono, monospace' }}>{formatMoney(shipping)}</span>
            )}
          </div>
          <div className="summary-line total-line">
            <strong>Total</strong>
            <strong style={{ fontFamily: 'JetBrains Mono, monospace' }}>{formatMoney(total)}</strong>
          </div>
        </div>
      </div>
    </main>
  )
}
