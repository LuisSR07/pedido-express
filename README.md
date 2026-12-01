# PedidoExpress

Refactoring of an online store's order processing service to follow the Single Responsibility and Open/Closed principles, without changing its behaviour. Built as an exercise for the Master in AI Development at BIG school.

## The problem

All the logic of placing an order lived in a single class, `OrderService`, with a 100-line method that validated the order, calculated discounts, payment fees, shipping and VAT, wrote the invoice, saved it to the database and sent the confirmation email.

- Any change (a new VAT rate, a new invoice layout, a new email provider) meant editing the same class.
- Adding a customer type, payment method or export format meant reopening a `switch` statement in tested code.
- Exporting an invoice ran the whole order process again, so every export stored the order and emailed the customer one more time.

## The solution

`OrderService` now only orchestrates the use case: validate, price, invoice, store, notify. Each step is delegated to a collaborator with a single reason to change, and collaborators are injected through the constructor.

```
src/
  order-service.ts       Orchestrates the use case
  validation/            Order validation rules
  pricing/
    discounts/           One file per customer type
    payment-fees/        One file per payment method
    shipping/            Shipping rates by country
    price-calculator.ts  Combines the rules and applies VAT
  invoice/formats/       One file per export format (text, HTML, CSV, JSON)
  notifications/         Confirmation email
  shared/registry.ts     Generic key-to-implementation registry
  infra/                 In-memory database and fake email gateway
```

The `switch` statements were replaced by registries. Supporting a new case means adding a file and registering it, without modifying existing code:

```ts
// pricing/discounts/partner.ts
export const partnerDiscount: DiscountRule = (subtotal) => subtotal * 0.15
```

Exporting an invoice is now a pure operation: it calculates and formats, but never stores or sends anything.

## New features

Added after the refactor, each one as a new file:

- `partner` customers get a 15% discount.
- Bizum payments with a 0.5% fee.
- Invoice export in JSON.

## Getting started

Requires Node.js 22 or later.

```bash
npm install
npm test            # run the test suite
npm run typecheck   # TypeScript type checking
npm run demo        # process a sample order and export it as JSON
```

## Tests

The 18 original tests were kept unchanged as a safety net during the refactor. 13 new tests, written in Given/When/Then style, cover the new features, the export bug fix, unsupported values and the price calculator in isolation.

Invoice and email texts are in Spanish, as the store operates in Spain and the original tests check those texts.

## Author

Luis Sautto · [Portfolio](https://luissr07.github.io) · [LinkedIn](https://www.linkedin.com/in/luis-sautto-rivera)
