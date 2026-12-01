/** Returns the fee charged by the payment provider for a given amount. */
export type PaymentFeeRule = (amount: number) => number
