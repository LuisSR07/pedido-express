/**
 * Customer types and payment methods are open sets: valid values are whatever is
 * registered in `pricing/discounts` and `pricing/payment-fees`, so adding one never
 * requires editing this file. Unknown values are rejected at runtime by the registry.
 */
export type CustomerType = string
export type PaymentMethod = string

export interface Customer {
  id: string
  name: string
  email: string
  type: CustomerType
}

export interface OrderLine {
  sku: string
  description: string
  quantity: number
  unitPrice: number
}

export interface Order {
  id: string
  customer: Customer
  lines: OrderLine[]
  paymentMethod: PaymentMethod
  country: string
}

export interface StoredOrder {
  id: string
  customerId: string
  total: number
  createdAt: string
}

export interface SentEmail {
  to: string
  subject: string
  body: string
}
