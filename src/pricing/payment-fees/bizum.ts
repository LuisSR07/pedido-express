import type { PaymentFeeRule } from './payment-fee-rule.ts'

export const bizumFee: PaymentFeeRule = (amount) => amount * 0.005
