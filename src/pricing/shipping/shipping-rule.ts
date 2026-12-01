/** Returns the shipping cost for an order amount (after discount). */
export type ShippingRule = (amount: number) => number

export const freeShippingFrom =
  (minimum: number, fee: number): ShippingRule =>
  (amount) =>
    amount >= minimum ? 0 : fee

export const flatRate =
  (fee: number): ShippingRule =>
  () =>
    fee
