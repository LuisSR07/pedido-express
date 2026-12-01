import type { Registry } from '../shared/registry.ts'
import { roundToCents } from '../shared/money.ts'
import type { Order } from '../types.ts'
import type { DiscountRule } from './discounts/discount-rule.ts'
import { discountRules } from './discounts/index.ts'
import type { PaymentFeeRule } from './payment-fees/payment-fee-rule.ts'
import { paymentFeeRules } from './payment-fees/index.ts'
import { shippingRuleFor } from './shipping/index.ts'
import type { ShippingRule } from './shipping/shipping-rule.ts'

export const TAX_RATE = 0.21

export interface PriceBreakdown {
  subtotal: number
  discount: number
  paymentFee: number
  shipping: number
  tax: number
  total: number
}

/** Calculates how much an order costs. Knows nothing about invoices, storage or emails. */
export class PriceCalculator {
  constructor(
    private readonly discounts: Registry<DiscountRule> = discountRules,
    private readonly paymentFees: Registry<PaymentFeeRule> = paymentFeeRules,
    private readonly shippingFor: (country: string) => ShippingRule = shippingRuleFor,
    private readonly taxRate: number = TAX_RATE,
  ) {}

  calculate(order: Order): PriceBreakdown {
    const subtotal = order.lines.reduce((sum, line) => sum + line.unitPrice * line.quantity, 0)
    const discount = this.discounts.get(order.customer.type)(subtotal)
    const afterDiscount = subtotal - discount
    const paymentFee = this.paymentFees.get(order.paymentMethod)(afterDiscount)
    const shipping = this.shippingFor(order.country)(afterDiscount)
    const taxableBase = afterDiscount + paymentFee + shipping
    const tax = taxableBase * this.taxRate

    return {
      subtotal,
      discount,
      paymentFee,
      shipping,
      tax,
      total: roundToCents(taxableBase + tax),
    }
  }
}
