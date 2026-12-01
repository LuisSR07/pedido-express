import type { DiscountRule } from './discount-rule.ts'

const BIG_ORDER_THRESHOLD = 1000

/** 20% off, raised to 25% for orders above 1000 EUR. */
export const vipDiscount: DiscountRule = (subtotal) =>
  subtotal * (subtotal > BIG_ORDER_THRESHOLD ? 0.25 : 0.2)
