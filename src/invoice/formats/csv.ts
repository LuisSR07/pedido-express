import type { InvoiceFormatter } from './invoice-formatter.ts'

/** One row per order line: "<quantity> x <description>;<line total> EUR". */
export const csvInvoice: InvoiceFormatter = (order) =>
  order.lines
    .map((line) => `${line.quantity} x ${line.description};${(line.unitPrice * line.quantity).toFixed(2)} EUR`)
    .join('\n')
