import { roundToCents } from '../../shared/money.ts'
import type { InvoiceFormatter } from './invoice-formatter.ts'

export const jsonInvoice: InvoiceFormatter = (order, prices) =>
  JSON.stringify(
    {
      invoiceId: order.id,
      customer: { name: order.customer.name, email: order.customer.email },
      lines: order.lines.map((line) => ({
        sku: line.sku,
        description: line.description,
        quantity: line.quantity,
        unitPrice: line.unitPrice,
        total: roundToCents(line.unitPrice * line.quantity),
      })),
      subtotal: roundToCents(prices.subtotal),
      discount: roundToCents(prices.discount),
      paymentFee: roundToCents(prices.paymentFee),
      shipping: roundToCents(prices.shipping),
      tax: roundToCents(prices.tax),
      total: prices.total,
      currency: 'EUR',
    },
    null,
    2,
  )
