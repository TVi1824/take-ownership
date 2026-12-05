import { describe, it, expect } from 'vitest'

// Shipping logic mirrored from Cart.tsx for unit testing
const FREE_THRESHOLD = 500_000
const SHIP_FEE = 30_000

function calcShipping(subtotal: number): number {
  return subtotal >= FREE_THRESHOLD ? 0 : SHIP_FEE
}

describe('Cart shipping calculation', () => {
  it('free shipping at threshold', () => {
    expect(calcShipping(500_000)).toBe(0)
  })

  it('free shipping above threshold', () => {
    expect(calcShipping(600_000)).toBe(0)
  })

  it('charges shipping below threshold', () => {
    expect(calcShipping(499_999)).toBe(30_000)
  })

  it('charges shipping on small cart', () => {
    expect(calcShipping(190_000)).toBe(30_000)
  })
})
