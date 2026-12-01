import type { DiscountRule } from './discount-rule.ts'

export const employeeDiscount: DiscountRule = (subtotal) => subtotal * 0.35
