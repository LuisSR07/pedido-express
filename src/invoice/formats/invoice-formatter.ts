import type { PriceBreakdown } from '../../pricing/price-calculator.ts'
import type { Order } from '../../types.ts'

/** Turns an already-priced order into a document. Formatters never calculate prices. */
export type InvoiceFormatter = (order: Order, prices: PriceBreakdown) => string
