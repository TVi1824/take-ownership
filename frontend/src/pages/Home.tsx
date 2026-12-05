import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { fetchProducts, type Product } from '../api'
import { BatteryBar } from '../components/BatteryBar'
import { GradeBadge } from '../components/GradeBadge'
import { formatMoney } from '../components/Money'

const CATEGORIES = [
  { slug: '', name: 'All categories' },
  { slug: 'laptop', name: 'Laptop' },
  { slug: 'dien-thoai', name: 'Phone' },
  { slug: 'may-tinh-bang', name: 'Tablet' },
  { slug: 'phu-kien', name: 'Accessory' },
]

const GRADES = [
  { code: '', name: 'All grades' },
  { code: 'A', name: 'A – Like new' },
  { code: 'B', name: 'B – Light wear' },
  { code: 'C', name: 'C – Visible wear' },
  { code: 'Parts', name: 'Parts – For parts' },
]

type SortKey = '' | 'price-asc' | 'price-desc' | 'battery-asc' | 'battery-desc'

function sortProducts(list: Product[], key: SortKey): Product[] {
  if (!key) return list
  return [...list].sort((a, b) => {
    if (key === 'price-asc') return a.price - b.price
    if (key === 'price-desc') return b.price - a.price
    // Null battery sorts last
    if (key === 'battery-asc') return (a.battery ?? -1) - (b.battery ?? -1)
    if (key === 'battery-desc') return (b.battery ?? -1) - (a.battery ?? -1)
    return 0
  })
}

export function Home() {
  const [products, setProducts] = useState<Product[]>([])
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('')
  const [grade, setGrade] = useState('')
  const [sort, setSort] = useState<SortKey>('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    fetchProducts({ search: search || undefined, category: category || undefined, grade: grade || undefined })
      .then(setProducts)
      .finally(() => setLoading(false))
  }, [search, category, grade])

  const displayed = sortProducts(products, sort)

  return (
    <main className="page-home">
      <section className="filters">
        <input
          className="search-input"
          type="text"
          placeholder="Search by name…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          data-testid="search-input"
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          data-testid="filter-category"
        >
          {CATEGORIES.map((c) => (
            <option key={c.slug} value={c.slug}>
              {c.name}
            </option>
          ))}
        </select>
        <select
          value={grade}
          onChange={(e) => setGrade(e.target.value)}
          data-testid="filter-grade"
        >
          {GRADES.map((g) => (
            <option key={g.code} value={g.code}>
              {g.name}
            </option>
          ))}
        </select>
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value as SortKey)}
          data-testid="sort-select"
        >
          <option value="">Default order</option>
          <option value="price-asc">Price: low to high</option>
          <option value="price-desc">Price: high to low</option>
          <option value="battery-desc">Battery: best first</option>
          <option value="battery-asc">Battery: lowest first</option>
        </select>
      </section>

      {loading ? (
        <p>Loading…</p>
      ) : (
        <div className="product-grid" data-testid="product-grid">
          {displayed.map((p) => (
            <Link to={`/products/${p.id}`} key={p.id} className="product-card" data-testid="product-card">
              <div className="product-image-wrap">
                {p.image ? (
                  <img src={`/${p.image}`} alt={p.name} className="product-image" />
                ) : (
                  <div className="product-image-placeholder" />
                )}
              </div>
              <div className="product-card-body">
                <h2 className="product-name">{p.name}</h2>
                <div className="product-meta">
                  <GradeBadge grade={p.grade} />
                  {p.battery !== null && (
                    <span className="battery-num" data-testid={`battery-${p.id}`}>
                      🔋 {p.battery}%
                    </span>
                  )}
                </div>
                {p.battery !== null && <BatteryBar value={p.battery} />}
                <p className="product-price">{formatMoney(p.price)}</p>
                {p.stock === 0 && <p className="sold-out-label">Sold out</p>}
              </div>
            </Link>
          ))}
          {products.length === 0 && <p>No products found.</p>}
        </div>
      )}
    </main>
  )
}
