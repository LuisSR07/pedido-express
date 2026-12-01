import type { DiscountRule } from './discount-rule.ts'

export const premiumDiscount: DiscountRule = (subtotal) => subtotal * 0.1
