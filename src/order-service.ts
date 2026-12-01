import { database } from './infra/database.ts'
import { emailGateway } from './infra/email-gateway.ts'
import { invoiceFormats } from './invoice/formats/index.ts'
import type { InvoiceFormatter } from './invoice/formats/invoice-formatter.ts'
import { textInvoice } from './invoice/formats/text.ts'
import { OrderConfirmationNotifier } from './notifications/order-confirmation.ts'
import { PriceCalculator } from './pricing/price-calculator.ts'
import type { Registry } from './shared/registry.ts'
import type { Order, StoredOrder } from './types.ts'
import { validateOrder } from './validation/order-validator.ts'

export interface OrderRepository {
  insertOrder(order: StoredOrder): void
}

/**
 * Orchestrates the "place order" use case: validate, price, invoice, store, notify.
 *
 * It holds no business rules itself; every step is delegated to a collaborator with a
 * single reason to change. Collaborators are injected, with production defaults.
 */
export class OrderService {
  constructor(
    private readonly calculator: PriceCalculator = new PriceCalculator(),
    private readonly repository: OrderRepository = database,
    private readonly notifier: OrderConfirmationNotifier = new OrderConfirmationNotifier(emailGateway),
    private readonly formats: Registry<InvoiceFormatter> = invoiceFormats,
    private readonly now: () => Date = () => new Date(),
  ) {}

  processOrder(order: Order): string {
    validateOrder(order)
    const prices = this.calculator.calculate(order)
    const invoice = textInvoice(order, prices)

    this.repository.insertOrder({
      id: order.id,
      customerId: order.customer.id,
      total: prices.total,
      createdAt: this.now().toISOString(),
    })
    this.notifier.notify(order, invoice)

    return invoice
  }

  /** Renders the invoice in the requested format. Pure: it never stores or sends anything. */
  exportInvoice(order: Order, format: string): string {
    const formatInvoice = this.formats.get(format)
    validateOrder(order)
    return formatInvoice(order, this.calculator.calculate(order))
  }
}
