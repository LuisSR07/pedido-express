import { Registry } from '../../shared/registry.ts'
import { bizumFee } from './bizum.ts'
import { cardFee } from './card.ts'
import type { PaymentFeeRule } from './payment-fee-rule.ts'
import { paypalFee } from './paypal.ts'
import { transferFee } from './transfer.ts'

/** To add a payment method: create its rule in a new file and register it here. */
export const paymentFeeRules = new Registry<PaymentFeeRule>('Método de pago', {
  card: cardFee,
  paypal: paypalFee,
  transfer: transferFee,
  bizum: bizumFee,
})
