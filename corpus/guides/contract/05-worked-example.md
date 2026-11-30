# Contract, page 5: worked example: the shop blueprint

One section page of the contract guide. The card [`../contract.md`](../contract.md) holds the steps and one line
per rule (ids `CT5.<k>` for this page); this page holds the full text. Read it when a step or a
rule of the card sends you here, once per run. "Section N" in the text names a section of the
former single file (`contract.md`); the card's section table says which page holds it.

## 8. Worked example: the `shop` blueprint

`../examples/shop.json` is project `shopfront` with one domain service, `sales`, so its
service codename is `shopfront-sales-service`. It has an `authentication` section, so the
`auth` service exists too.

### Declared APIs

| API | Blueprint | Route | Access | Body or query | Answer |
|---|---|---|---|---|---|
| `listProducts` | list `product`, `routePath: "/products"` | `GET /products` | public (`loginRequired: false`) | `page`, `pageSize` | `{ data: [product], paging }` |
| `createOrder` | create `order`, `routePath: "/orders"` | `POST /orders` | login | `productId`, `quantity`, `amount`, `currency` (body, required) | 201, the order with `status: "pending"` and `customerId` = caller |
| `listMyOrders` | list `order`, `ownershipCheck`, `routePath: "/orders"` | `GET /orders` | login | `page`, `pageSize` | `{ data: [order], paging }`, the caller's orders only |

The explicit `routePath` matters for `listMyOrders`: without it the derived path would be
`/myorders` (rule 3 of section 3). `createOrder` writes `status` as the constant
`'pending'` and `customerId` from the session, so a client never sends them.

An `order` record on the wire: `id`, `productId`, `quantity`, `amount`, `currency`,
`status` (one of the enum options), `statusUpdatedAt`, `customerId`, `createdAt`,
`updatedAt`, `isActive`, `_type: "order"`.

### Lowered by `objectSettings.checkout`

`order` sets `checkout.objectIsAnOrderObject: true`, so the compiler adds (chapter 12.1):

- data objects `sys_orderPayment`, `sys_orderRefund`, `sys_orderDispute`,
  `sys_paymentEvent` and `sys_paymentWebhookSecret` in `sales`, and `sys_paymentCustomer`
  and `sys_paymentMethod` in `auth`;
- business APIs on the payment ticket, with the routes the reference gives them:

| API | Route | Who may call it |
|---|---|---|
| `getOrderPayment` | `GET /orderpayment/:id` | the ticket's owner; payment administrators |
| `listOrderPayments` | `GET /orderpayments` | the caller's tickets; payment administrators see all |
| `getOrderPaymentByOrderId` | `GET /orderpaymentbyorderid/:orderId` | the owner with the checkout role; payment administrators |
| `getOrderPaymentByPaymentId` | `GET /orderpaymentbypaymentid/:paymentId` | as above, by the provider's payment id |
| `createOrderPayment`, `updateOrderPayment`, `deleteOrderPayment` | `POST /orderpayment`, `PATCH` and `DELETE /orderpayment/:id` | administrators only (repair tools, not part of the checkout flow) |

- plus the payment event reads `listPaymentEvents` and `getPaymentEvent` for operators.

None of these appear in the blueprint. They answer with the envelopes of section 4: a
ticket is a record with `_type`, `orderId`, `providerName`, `paymentId`, `statusLiteral`,
`amount`, `currency`, `redirectUrl` and `failureReason`.

### Implicit payment routes

From the checkout setting and the `stripe` provider entry (Part 3, chapter 9.4), under
`/v1` of `sales`:

| Route | Use |
|---|---|
| `PATCH /v1/startorderpayment/:orderId` | start or resume the payment; body `{ "paymentUserParams": { "paymentMethodId"?, "return_url"? } }` |
| `PATCH /v1/refreshorderpayment/:orderId` | refresh the payment state from the provider |
| `GET /v1/orderpaymentstatusbyorderid/:orderId` | poll the status |
| `POST /v1/payments/webhook/stripe` | the provider's webhook (configured at the provider, never called by clients) |
| `POST /v1/payments/checkout-return/stripe`, `POST /v1/payments/threeds-return/stripe` | browser returns after a redirect or 3-D Secure |

The start answer carries `statusLiteral` (`started`, `success`, `failed`, ...) and
`nextAction` (`requiresAction`, `requiresRedirect`, `redirectToUrl`, `clientSecret`, ...)
or `null`. The amount, currency and customer are read from the stored order, never from
this request.

### Events

- `shopfront-sales-service-dbevent-order-created` after `createOrder`, and `-updated`
  when the payment result moves the status (`mapPaymentResultToOrderStatus`: `pending`,
  `canceled`, `failed`, `paid`).
- `shopfront-sales-service-dbevent-product-created`, `-updated`, `-deleted` for catalogue
  changes.
- `order-payment-updated` on every ticket status change and `order-payment-paymentdone`
  when a payment succeeds. Part 3 marks the casing and the missing project prefix of
  these two topics "To verify": confirm them on a running system.

### The checkout flow a frontend implements

1. `GET /products` to show the catalogue (no login).
2. `POST /orders` with the product, quantity and price; keep the returned `id`.
3. `PATCH /v1/startorderpayment/<id>`; if `nextAction.clientSecret` is set, confirm the
   payment with the provider's client library; if `requiresRedirect`, send the browser to
   `redirectToUrl`.
4. Poll `GET /v1/orderpaymentstatusbyorderid/<id>` (or listen for
   `order-payment-paymentdone`) until `statusLiteral` is final.
5. `GET /orders` shows the order with `status: "paid"`.

Note what the frontend does not do: it never confirms the payment on the server, never
writes `status`, and never calls the webhook. Those are the generated system's work. A
review of this blueprint would also question that `createOrder` takes `amount` from the
request (see item 9 of `review.md`).
