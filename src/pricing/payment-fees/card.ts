import type { PaymentFeeRule } from './payment-fee-rule.ts'

export const cardFee: PaymentFeeRule = (amount) => amount * 0.015
