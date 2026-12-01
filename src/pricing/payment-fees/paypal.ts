import type { PaymentFeeRule } from './payment-fee-rule.ts'

export const paypalFee: PaymentFeeRule = (amount) => amount * 0.029 + 0.3
