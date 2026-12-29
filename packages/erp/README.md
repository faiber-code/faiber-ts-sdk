# @faiber/faiber-erp

Use this client for catalog records, procurement, sales, warehouse operations, manufacturing, quality inspections, capacity, project commitments, replenishment and accounting exports.

```sh
npm install @faiber/faiber-erp @faiber/sdk-core
```

```ts
import { FaiberClient } from "@faiber/sdk-core";
import { ErpApi, type ErpDraft } from "@faiber/faiber-erp";

const erp = new ErpApi(new FaiberClient("erp", {
  domains: { erp: "https://erp.your-project.example" },
  authMode: "cookie",
  axios: { withCredentials: true, timeout: 15_000 },
}));

const { data: { data: session } } = await erp.operations.session();
const controller = new AbortController();
if (session.grants.includes("create") && session.settings.modules.includes("procurement")) {
  const purchase: ErpDraft = {
    kind: "purchase", reference: "PO-1204", partner: "SUP1", warehouse: "NORTH",
    date: "2026-12-29", due: "2027-01-08",
    lines: [{ sku: "PAPER-A4", quantity: 20, unit_price: 450000, tax_bps: 0 }],
  };
  const response = await erp.operations.createOrder(purchase, { signal: controller.signal });
  console.log(response.status, response.data.data.id, response.data.data.revision);
}
```

The example requires an authenticated IDP session, a unique reference, an existing active partner and warehouse, and an untracked item. Prefer secure HttpOnly cookies through a same-origin gateway. For Bearer authentication, use the core client's in-memory token provider instead of the cookie configuration. The service selects the workspace from deployment configuration or the validated identity. An organization header cannot grant access. Check `session()` for effective grants. The list grant exposes compact headers only. Read, approval, inspection, fulfillment, planning, audit and export require separate grants.

## Operate a warehouse

1. Configure optional modules before creating orders. `configure` expects the current settings revision and the full desired module set.
2. Use `saveMaster(kind, code, input)` with revision zero for a new master. Items need a unit and a tracked item needs a lot on stock operations. Product recipes refer to existing component codes.
3. Use `createOrder` and retain the UUID. Read `order(id)` before changing an order. Supply the returned revision to `updateOrder`, `approve`, `inspect`, `fulfill` or `cancel`. Approval reserves outbound inventory. Inspected items must pass before posting, including each partial shipment.
4. `fulfill(id, { revision })` completes the remainder. For sales and purchases, supply quantities in line order to post a partial. Whole units, prices in minor units and basis points are integers. Partial invoices must preserve the approved tax after rounding.
5. The Accounting importer consumes each `outbox()` entry's invoice. Retain the external ID for retries, supply the destination book's own account mapping, then `acknowledge(id, { receipt })` after a successful import. There is no implicit accounting post.
6. Use `planning({ warehouse: "NORTH", through: "2027-01-31" })` for component shortages. Recommendations leave purchasing and production under operator control.

`catalog`, `orders`, `stock`, `movements`, `audit` and `outbox` support zero-based `offset` and `limit` from 1 to 500, default 100. Catalog search matches code, barcode and name. Order search matches references. Drain the oldest pending outbox page repeatedly when acknowledging records.

The full Axios response retains status and headers. Pass an AbortSignal in the last options argument and call `controller.abort()` to cancel. Transport failures, cancellation and non-success responses reject with Axios errors. Inspect `error.response` when present. Refresh credentials on 401, check grants on 403 and reload the latest revision after a 409 conflict. A 422 indicates invalid inputs. After a timeout, look up the order reference or revision before retrying.

The complete [Faiber TypeScript SDK](https://www.npmjs.com/package/@faiber/faiber-ts-sdk) also exposes the ERP client as `sdk.erp`.

## Return shipped or received goods

A user with `erp:return_own` or `erp:return_all` can return all or part of a sale or purchase. Select an invoice from the order’s shipments and pass a date and reason. To return specific quantities, supply the quantities in original order-line order, including zeros. Omitting quantities returns everything still eligible on that shipment.

```ts
const { data: { data: order } } = await erp.operations.order(orderId);
await erp.operations.returnGoods(orderId, {
  revision: order.revision,
  invoice_id: order.shipments[0].invoice_id,
  date: "2026-12-30",
  note: "Damaged in transit",
});
```

Read `returns` to inspect stock corrections and the linked credit IDs. The outbox includes `credit_for` and a one-based `original_line` on each credit line. Import the original invoice first, then its credits in creation order. Retry against the same Accounting book and ledger codes.

## Permission scopes

ERP scopes order actions, audit entries, invoice exports and acknowledgements to the creating user or the organization. Shared catalog, planning, stock and setup operations require their specific `_all` grants. Order creation requires `erp:create`.
