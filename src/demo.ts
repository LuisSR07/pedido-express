import { database } from './infra/database.ts'
import { emailGateway } from './infra/email-gateway.ts'
import { OrderService } from './order-service.ts'
import type { Order } from './types.ts'

const order: Order = {
  id: 'ORD-2045',
  customer: { id: 'c-42', name: 'Ana García', email: 'ana@example.com', type: 'partner' },
  lines: [
    { sku: 'MON-01', description: 'Monitor 27"', quantity: 2, unitPrice: 499.5 },
    { sku: 'TEC-01', description: 'Teclado mecánico', quantity: 1, unitPrice: 89.9 },
  ],
  paymentMethod: 'bizum',
  country: 'ES',
}

const service = new OrderService()

console.log('== Process order (partner customer, Bizum payment) ==\n')
console.log(service.processOrder(order))

console.log('== Export as JSON ==\n')
console.log(service.exportInvoice(order, 'json'))

console.log('\nStored orders:', database.findAllOrders().length)
console.log('Emails sent:', emailGateway.sentMessages().length, '(exporting sends nothing)')
