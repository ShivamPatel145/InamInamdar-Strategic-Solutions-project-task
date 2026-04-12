import { describe, expect, it } from 'vitest'
import { calculateInvoiceTotal, sanitizeMoney } from './invoice'

describe('invoice utilities', () => {
  it('calculates total from subtotal and tax', () => {
    expect(calculateInvoiceTotal(1000, 87.5)).toBe(1087.5)
  })

  it('normalizes invalid money values to zero', () => {
    expect(sanitizeMoney(Number.NaN)).toBe(0)
    expect(sanitizeMoney(Number.POSITIVE_INFINITY)).toBe(0)
  })

  it('prevents negative values from reducing total', () => {
    expect(calculateInvoiceTotal(-100, 10)).toBe(10)
    expect(calculateInvoiceTotal(100, -20)).toBe(100)
  })
})
