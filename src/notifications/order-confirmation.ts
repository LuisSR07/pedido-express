import type { Order } from '../types.ts'

export interface EmailSender {
  send(to: string, subject: string, body: string): void
}

/** Writes and sends the confirmation email. The only place that knows its wording. */
export class OrderConfirmationNotifier {
  constructor(private readonly email: EmailSender) {}

  notify(order: Order, invoice: string): void {
    this.email.send(
      order.customer.email,
      `Tu pedido ${order.id} está confirmado`,
      `Hola ${order.customer.name},\n\nGracias por tu compra.\n\n${invoice}`,
    )
  }
}
