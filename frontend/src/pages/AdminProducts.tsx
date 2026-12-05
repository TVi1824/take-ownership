import { useEffect, useState } from 'react'
import { createProduct, fetchProducts, updateProduct, type Product } from '../api'
import { GradeBadge } from '../components/GradeBadge'
import { formatMoney } from '../components/Money'

const EMPTY: Omit<Product, 'id'> = {
  name: '',
  category: 'laptop',
  grade: 'A',
  battery: null,
  price: 0,
  stock: 0,
  description: '',
  image: '',
}

const CATEGORIES = ['laptop', 'dien-thoai', 'may-tinh-bang', 'phu-kien']
const GRADES = ['A', 'B', 'C', 'Parts']
const BATTERY_REQUIRED = ['laptop', 'dien-thoai', 'may-tinh-bang']

export function AdminProducts() {
  const [products, setProducts] = useState<Product[]>([])
  const [editing, setEditing] = useState<Product | null>(null)
  const [form, setForm] = useState<Omit<Product, 'id'>>(EMPTY)
  const [showForm, setShowForm] = useState(false)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  async function load() {
    setProducts(await fetchProducts())
  }

  useEffect(() => { load() }, [])

  function openNew() {
    setEditing(null)
    setForm(EMPTY)
    setShowForm(true)
    setError('')
  }

  function openEdit(p: Product) {
    setEditing(p)
    setForm({ name: p.name, category: p.category, grade: p.grade, battery: p.battery, price: p.price, stock: p.stock, description: p.description ?? '', image: p.image ?? '' })
    setShowForm(true)
    setError('')
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)
    setError('')
    try {
      const payload = {
        ...form,
        battery: BATTERY_REQUIRED.includes(form.category) ? (form.battery ?? 0) : null,
        image: form.image || null,
        description: form.description || null,
      }
      if (editing) {
        await updateProduct(editing.id, payload)
      } else {
        await createProduct(payload)
      }
      await load()
      setShowForm(false)
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Error saving')
    } finally {
      setSaving(false)
    }
  }

  const needsBattery = BATTERY_REQUIRED.includes(form.category)

  return (
    <main className="page-admin page-wrap">
      <div className="admin-header">
        <h1>Products</h1>
        <button className="btn-primary" onClick={openNew} data-testid="add-product-btn">
          + Add product
        </button>
      </div>

      {showForm && (
        <div className="modal-overlay">
          <div className="modal-box" data-testid="product-form">
            <h2>{editing ? 'Edit product' : 'New product'}</h2>
            <form onSubmit={handleSave} className="product-form">
              <div className="form-field">
                <label>Name *</label>
                <input required value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} data-testid="form-name" />
              </div>
              <div className="form-field">
                <label>Category *</label>
                <select value={form.category} onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))} data-testid="form-category">
                  {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div className="form-field">
                <label>Grade *</label>
                <select value={form.grade} onChange={(e) => setForm((f) => ({ ...f, grade: e.target.value }))} data-testid="form-grade">
                  {GRADES.map((g) => <option key={g} value={g}>{g}</option>)}
                </select>
              </div>
              {needsBattery && (
                <div className="form-field">
                  <label>Battery % *</label>
                  <input type="number" min={0} max={100} required={needsBattery} value={form.battery ?? ''} onChange={(e) => setForm((f) => ({ ...f, battery: e.target.value === '' ? null : Number(e.target.value) }))} data-testid="form-battery" />
                </div>
              )}
              <div className="form-field">
                <label>Price (VND) *</label>
                <input type="number" min={0} required value={form.price} onChange={(e) => setForm((f) => ({ ...f, price: Number(e.target.value) }))} data-testid="form-price" />
              </div>
              <div className="form-field">
                <label>Stock *</label>
                <input type="number" min={0} required value={form.stock} onChange={(e) => setForm((f) => ({ ...f, stock: Number(e.target.value) }))} data-testid="form-stock" />
              </div>
              <div className="form-field">
                <label>Image path (e.g. images/macbook-air-m1.jpg)</label>
                <input value={form.image ?? ''} onChange={(e) => setForm((f) => ({ ...f, image: e.target.value }))} data-testid="form-image" />
              </div>
              <div className="form-field">
                <label>Description</label>
                <textarea value={form.description ?? ''} onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))} rows={3} data-testid="form-description" />
              </div>
              {error && <p className="api-error">{error}</p>}
              <div className="form-actions">
                <button type="submit" className="btn-primary" disabled={saving} data-testid="save-product-btn">
                  {saving ? 'Saving…' : 'Save'}
                </button>
                <button type="button" className="btn-secondary" onClick={() => setShowForm(false)}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Category</th>
              <th>Grade</th>
              <th>Battery</th>
              <th>Price</th>
              <th>Stock</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id} data-testid="product-row">
                <td><span className="id-mono">{p.id}</span></td>
                <td style={{ fontWeight: 500 }}>{p.name}</td>
                <td style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>{p.category}</td>
                <td><GradeBadge grade={p.grade} /></td>
                <td style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.88rem' }}>
                  {p.battery !== null ? `${p.battery}%` : '—'}
                </td>
                <td style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.88rem' }}>{formatMoney(p.price)}</td>
                <td style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.88rem' }}>{p.stock}</td>
                <td>
                  <button className="btn-secondary-sm" onClick={() => openEdit(p)} data-testid="edit-product-btn">
                    Edit
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  )
}
