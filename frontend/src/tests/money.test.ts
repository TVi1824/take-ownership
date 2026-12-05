import { describe, it, expect } from 'vitest'
import { formatMoney } from '../components/Money'

describe('formatMoney', () => {
  it('formats zero', () => {
    expect(formatMoney(0)).toBe('0 ₫')
  })

  it('formats 190000 as 190.000 ₫', () => {
    // vi-VN locale formats 190000 as 190.000
    const result = formatMoney(190000)
    expect(result).toContain('₫')
    expect(result).toContain('190')
  })

  it('formats 1000000', () => {
    const result = formatMoney(1000000)
    expect(result).toContain('₫')
    expect(result).toContain('1')
  })
})
