import { useEffect, useState } from 'react'
import { fetchOrders, type Order } from '../api'
import { formatMoney } from '../components/Money'

export function AdminOrders() {
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchOrders().then(setOrders).finally(() => setLoading(false))
  }, [])

  return (
    <main className="page-admin page-wrap">
      <div className="admin-header">
        <h1>Orders</h1>
      </div>

      {loading ? (
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Order code</th><th>Customer</th><th>Total</th><th>Status</th><th>Date</th>
              </tr>
            </thead>
            <tbody>
              {Array.from({ length: 4 }).map((_, i) => (
                <tr key={i}>
                  {Array.from({ length: 5 }).map((__, j) => (
                    <td key={j}>
                      <div className="skeleton-line w-full" style={{ height: 10 }} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : orders.length === 0 ? (
        <div className="empty-state" style={{ background: 'var(--surface)', borderRadius: 'var(--radius-md)', padding: '48px 24px' }}>
          <div className="empty-state-icon">📋</div>
          <h3>No orders yet</h3>
          <p>Orders placed by customers will appear here.</p>
        </div>
      ) : (
        <div className="admin-table-wrap">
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
                  <td><span className="id-mono">{o.id}</span></td>
                  <td style={{ fontWeight: 500 }}>{o.customer_name}</td>
                  <td style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.88rem' }}>
                    {formatMoney(o.total)}
                  </td>
                  <td>
                    <span className={`status-badge status-${o.status.toLowerCase()}`}>{o.status}</span>
                  </td>
                  <td style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>
                    {new Date(o.created_at).toLocaleDateString('vi-VN')}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </main>
  )
}
