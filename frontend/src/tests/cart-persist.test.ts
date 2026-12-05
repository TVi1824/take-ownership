import { describe, it, expect, beforeEach } from 'vitest'
import type { CartItem } from '../CartContext'

// Inline the pure helpers so the test has no React dependency
const KEY = 'take-ownership-cart'

function loadCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return []
    return JSON.parse(raw) as CartItem[]
  } catch {
    return []
  }
}

function saveCart(items: CartItem[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(items))
  } catch {
    // ignore
  }
}

const item: CartItem = {
  product_id: 'd01',
  name: 'MacBook Air M1',
  price: 14900000,
  quantity: 2,
  image: null,
  stock: 4,
}

beforeEach(() => {
  localStorage.clear()
})

describe('cart localStorage persistence', () => {
  it('loadCart returns empty array when storage is empty', () => {
    expect(loadCart()).toEqual([])
  })

  it('saveCart then loadCart round-trips items', () => {
    saveCart([item])
    expect(loadCart()).toEqual([item])
  })

  it('saveCart overwrites previous value', () => {
    saveCart([item])
    saveCart([])
    expect(loadCart()).toEqual([])
  })

  it('loadCart returns empty array on corrupt JSON', () => {
    localStorage.setItem(KEY, '{bad json}')
    expect(loadCart()).toEqual([])
  })
})
