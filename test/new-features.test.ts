import { beforeEach, describe, expect, it } from 'vitest'
import { database } from '../src/infra/database.ts'
import { emailGateway } from '../src/infra/email-gateway.ts'
import { OrderService } from '../src/order-service.ts'
import type { Customer, Order } from '../src/types.ts'

function customer(overrides: Partial<Customer> = {}): Customer {
  return { id: 'c-1', name: 'Ana García', email: 'ana@example.com', type: 'standard', ...overrides }
}

// Subtotal: 2 x 25 + 1 x 10 = 60 EUR
function order(overrides: Partial<Order> = {}): Order {
  return {
    id: 'ORD-1001',
    customer: customer(),
    lines: [
      { sku: 'TEC-01', description: 'Teclado mecánico', quantity: 2, unitPrice: 25 },
      { sku: 'CAB-07', description: 'Cable USB-C', quantity: 1, unitPrice: 10 },
    ],
    paymentMethod: 'card',
    country: 'ES',
    ...overrides,
  }
}

describe('New business requirements', () => {
  let service: OrderService

  beforeEach(() => {
    database.clear()
    emailGateway.clear()
    service = new OrderService()
  })

  describe('Partner customers', () => {
    it('given a partner with a 60 EUR order, when the order is processed, then a 15% discount is applied', () => {
      // Given
      const partnerOrder = order({ customer: customer({ type: 'partner' }) })

      // When
      const invoice = service.processOrder(partnerOrder)

      // Then
      expect(invoice).toContain('Descuento: -9.00 EUR')
    })
  })

  describe('Bizum payments', () => {
    it('given a 60 EUR order paid with Bizum, when the order is processed, then a 0.5% fee is charged', () => {
      // Given
      const bizumOrder = order({ paymentMethod: 'bizum' })

      // When
      const invoice = service.processOrder(bizumOrder)

      // Then
      expect(invoice).toContain('Comisión de pago: 0.30 EUR')
    })

    it('given a 60 EUR order paid with Bizum, when the order is processed, then the total includes fee and VAT', () => {
      // Given
      const bizumOrder = order({ paymentMethod: 'bizum' })

      // When
      const invoice = service.processOrder(bizumOrder)

      // Then: (60 + 0.30 fee + 0 shipping) * 1.21 = 72.963 -> 72.96
      expect(invoice).toContain('TOTAL: 72.96 EUR')
    })
  })

  describe('JSON export', () => {
    it('given a valid order, when it is exported as JSON, then the document has every line and the total', () => {
      // Given
      const anOrder = order()

      // When
      const json = JSON.parse(service.exportInvoice(anOrder, 'json'))

      // Then
      expect(json).toMatchObject({
        invoiceId: 'ORD-1001',
        customer: { name: 'Ana García', email: 'ana@example.com' },
        subtotal: 60,
        discount: 0,
        paymentFee: 0.9,
        shipping: 0,
        total: 73.69,
        currency: 'EUR',
      })
      expect(json.lines).toEqual([
        { sku: 'TEC-01', description: 'Teclado mecánico', quantity: 2, unitPrice: 25, total: 50 },
        { sku: 'CAB-07', description: 'Cable USB-C', quantity: 1, unitPrice: 10, total: 10 },
      ])
    })
  })

  describe('Exporting has no side effects (bug fix)', () => {
    it.each(['text', 'html', 'csv', 'json'])(
      'given a valid order, when it is exported as %s three times, then nothing is stored and no email is sent',
      (format) => {
        // Given
        const anOrder = order()

        // When
        service.exportInvoice(anOrder, format)
        service.exportInvoice(anOrder, format)
        service.exportInvoice(anOrder, format)

        // Then
        expect(database.findAllOrders()).toHaveLength(0)
        expect(emailGateway.sentMessages()).toHaveLength(0)
      },
    )
  })

  describe('Unsupported values', () => {
    it('given an unknown customer type, when the order is processed, then it is rejected and nothing is stored', () => {
      // Given
      const unknownCustomer = order({ customer: customer({ type: 'gold' }) })

      // When
      const process = () => service.processOrder(unknownCustomer)

      // Then
      expect(process).toThrow('Tipo de cliente no soportado: gold')
      expect(database.findAllOrders()).toHaveLength(0)
    })

    it('given an unknown payment method, when the order is processed, then it is rejected', () => {
      // Given
      const unknownPayment = order({ paymentMethod: 'cash' })

      // When
      const process = () => service.processOrder(unknownPayment)

      // Then
      expect(process).toThrow('Método de pago no soportado: cash')
    })

    it('given an unknown format, when the invoice is exported, then it is rejected', () => {
      // Given
      const anOrder = order()

      // When
      const exportAsPdf = () => service.exportInvoice(anOrder, 'pdf')

      // Then
      expect(exportAsPdf).toThrow('Formato no soportado: pdf')
    })
  })
})
