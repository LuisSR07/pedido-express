import type { InvoiceFormatter } from './invoice-formatter.ts'
import { textInvoice } from './text.ts'

export const htmlInvoice: InvoiceFormatter = (order, prices) =>
  `<pre>${textInvoice(order, prices)}</pre>`
