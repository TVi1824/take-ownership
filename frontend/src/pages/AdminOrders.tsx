import { useEffect, useState } from 'react'
import { fetchOrders, type Order } from '../api'
import { formatMoney } from '../components/Money'

export function AdminOrders() {
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchOrders().then(setOrders).finally(() => setLoading(false))
  }, [])

  if (loading) return <p>Loading…</p>

  return (
    <main className="page-admin">
      <div className="admin-header">
        <h1>Orders</h1>
      </div>
      {orders.length === 0 ? (
        <p>No orders yet.</p>
      ) : (
        <table className="admin-table">
          <thead>
            <tr>
              <th>Order code</th>
              <th>Customer</th>
              <th>Total</th>
              <th>Status</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o.id} data-testid="order-row">
                <td style={{ fontFamily: 'JetBrains Mono, monospace' }}>{o.id}</td>
                <td>{o.customer_name}</td>
                <td>{formatMoney(o.total)}</td>
                <td>
                  <span className={`status-badge status-${o.status.toLowerCase()}`}>{o.status}</span>
                </td>
                <td>{new Date(o.created_at).toLocaleDateString('vi-VN')}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </main>
  )
}
