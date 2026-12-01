import { Registry } from '../../shared/registry.ts'
import { csvInvoice } from './csv.ts'
import { htmlInvoice } from './html.ts'
import type { InvoiceFormatter } from './invoice-formatter.ts'
import { jsonInvoice } from './json.ts'
import { textInvoice } from './text.ts'

/** To add an export format: create its formatter in a new file and register it here. */
export const invoiceFormats = new Registry<InvoiceFormatter>('Formato', {
  text: textInvoice,
  html: htmlInvoice,
  csv: csvInvoice,
  json: jsonInvoice,
})
