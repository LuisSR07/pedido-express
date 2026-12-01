import { describe, expect, it } from 'vitest'
import { PriceCalculator } from '../src/pricing/price-calculator.ts'
import { Registry } from '../src/shared/registry.ts'
import type { Order } from '../src/types.ts'

const baseOrder: Order = {
  id: 'ORD-1',
  customer: { id: 'c-1', name: 'Ana', email: 'ana@example.com', type: 'standard' },
  lines: [{ sku: 'A', description: 'Item', quantity: 1, unitPrice: 100 }],
  paymentMethod: 'card',
  country: 'ES',
}

describe('PriceCalculator', () => {
  it('given a 100 EUR order shipped to Spain, when it is priced, then every component of the price is returned', () => {
    // Given
    const calculator = new PriceCalculator()

    // When
    const prices = calculator.calculate(baseOrder)

    // Then: card fee 1.5, free shipping, VAT 21% of 101.5
    expect(prices.subtotal).toBe(100)
    expect(prices.discount).toBe(0)
    expect(prices.paymentFee).toBeCloseTo(1.5)
    expect(prices.shipping).toBe(0)
    expect(prices.tax).toBeCloseTo(21.315)
    expect(prices.total).toBe(122.82)
  })

  it('given a custom discount rule, when an order is priced, then the rule is used without changing existing code', () => {
    // Given: a brand-new customer type, registered only for this calculator
    const discounts = new Registry('Tipo de cliente', { student: (subtotal: number) => subtotal * 0.5 })
    const calculator = new PriceCalculator(discounts)
    const studentOrder = { ...baseOrder, customer: { ...baseOrder.customer, type: 'student' } }

    // When
    const prices = calculator.calculate(studentOrder)

    // Then
    expect(prices.discount).toBe(50)
  })
})
