import { flatRate, freeShippingFrom, type ShippingRule } from './shipping-rule.ts'

/** Shipping rates by ISO country code. Opening a new country means adding a row. */
const ratesByCountry: Readonly<Record<string, ShippingRule>> = {
  ES: freeShippingFrom(50, 4.95),
  PT: freeShippingFrom(80, 9.95),
  FR: freeShippingFrom(80, 9.95),
}

const internationalRate = flatRate(24.95)

export function shippingRuleFor(country: string): ShippingRule {
  return ratesByCountry[country] ?? internationalRate
}
