import { describe, it, expect } from 'vitest'
import type { Product } from '../api'

type SortKey = '' | 'price-asc' | 'price-desc' | 'battery-asc' | 'battery-desc'

function sortProducts(list: Product[], key: SortKey): Product[] {
  if (!key) return list
  return [...list].sort((a, b) => {
    if (key === 'price-asc') return a.price - b.price
    if (key === 'price-desc') return b.price - a.price
    if (key === 'battery-asc') return (a.battery ?? -1) - (b.battery ?? -1)
    if (key === 'battery-desc') return (b.battery ?? -1) - (a.battery ?? -1)
    return 0
  })
}

const base = { category: 'laptop', grade: 'A', stock: 1, description: null, image: null }

const products: Product[] = [
  { id: 'p1', name: 'A', price: 500, battery: 80, ...base },
  { id: 'p2', name: 'B', price: 200, battery: 95, ...base },
  { id: 'p3', name: 'C', price: 800, battery: 60, ...base },
  { id: 'p4', name: 'D', price: 100, battery: null, ...base, category: 'phu-kien' },
]

describe('sortProducts', () => {
  it('no sort returns original order', () => {
    expect(sortProducts(products, '').map(p => p.id)).toEqual(['p1', 'p2', 'p3', 'p4'])
  })

  it('price-asc sorts cheapest first', () => {
    expect(sortProducts(products, 'price-asc').map(p => p.id)).toEqual(['p4', 'p2', 'p1', 'p3'])
  })

  it('price-desc sorts most expensive first', () => {
    expect(sortProducts(products, 'price-desc').map(p => p.id)).toEqual(['p3', 'p1', 'p2', 'p4'])
  })

  it('battery-desc puts best battery first, null last', () => {
    const sorted = sortProducts(products, 'battery-desc')
    expect(sorted[0].id).toBe('p2')   // 95%
    expect(sorted[1].id).toBe('p1')   // 80%
    expect(sorted[2].id).toBe('p3')   // 60%
    expect(sorted[3].id).toBe('p4')   // null → -1, sorts last
  })

  it('battery-asc puts lowest battery first', () => {
    const sorted = sortProducts(products, 'battery-asc')
    expect(sorted[0].id).toBe('p4')   // null → -1, sorts first
    expect(sorted[1].id).toBe('p3')   // 60%
  })
})
