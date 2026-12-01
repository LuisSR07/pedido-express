import { TAX_RATE } from '../../pricing/price-calculator.ts'
import type { InvoiceFormatter } from './invoice-formatter.ts'

const SEPARATOR = '-'.repeat(40)
const eur = (amount: number) => `${amount.toFixed(2)} EUR`

export const textInvoice: InvoiceFormatter = (order, prices) =>
  [
    `FACTURA ${order.id}`,
    `Cliente: ${order.customer.name} <${order.customer.email}>`,
    SEPARATOR,
    ...order.lines.map(
      (line) => `${line.quantity} x ${line.description} ... ${eur(line.unitPrice * line.quantity)}`,
    ),
    SEPARATOR,
    `Subtotal: ${eur(prices.subtotal)}`,
    `Descuento: -${eur(prices.discount)}`,
    `Comisión de pago: ${eur(prices.paymentFee)}`,
    `Envío: ${eur(prices.shipping)}`,
    `IVA (${Math.round(TAX_RATE * 100)}%): ${eur(prices.tax)}`,
    `TOTAL: ${eur(prices.total)}`,
    '',
  ].join('\n')
