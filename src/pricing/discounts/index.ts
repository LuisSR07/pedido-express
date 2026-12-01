import { Registry } from '../../shared/registry.ts'
import type { DiscountRule } from './discount-rule.ts'
import { employeeDiscount } from './employee.ts'
import { partnerDiscount } from './partner.ts'
import { premiumDiscount } from './premium.ts'
import { standardDiscount } from './standard.ts'
import { vipDiscount } from './vip.ts'

/** To add a customer type: create its rule in a new file and register it here. */
export const discountRules = new Registry<DiscountRule>('Tipo de cliente', {
  standard: standardDiscount,
  premium: premiumDiscount,
  vip: vipDiscount,
  employee: employeeDiscount,
  partner: partnerDiscount,
})
