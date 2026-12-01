import type { DiscountRule } from './discount-rule.ts'

export const partnerDiscount: DiscountRule = (subtotal) => subtotal * 0.15
