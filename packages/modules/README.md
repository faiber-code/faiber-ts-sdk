# @faiber/faiber-modules

Products, variants, carts, orders, inventory, editorial posts and pages, taxonomy, SEO, generic comments and reactions, access rules, pricing, and samples.

## Install

```bash
npm install @faiber/faiber-modules
```

## Configure

```ts
import { FaiberClient, MemoryTokenProvider } from "@faiber/sdk-core";
import { ModulesApi } from "@faiber/faiber-modules";

const tokens = new MemoryTokenProvider();
const client = new FaiberClient("modules", {
  domains: { modules: process.env.FAIBER_MODULES_URL! },
  tokenProvider: tokens,
  axios: { timeout: 15_000, withCredentials: true },
});
const api = new ModulesApi(client);

const products = await api.products.list({
  page_number: 1,
  page_size: 24,
});
const posts = await api.posts.list();
```

## Complete capability

This package exposes 179 registered operations from the content and commerce modules service. Common workflows have concise methods on `api`; every registered backend route is also available as a named function on `api.operations`. Generated operation input, query, response, path, verb, and permission contracts are exported from `operations.types`.

| Area | Operations | HTTP methods |
|---|---:|---|
| `access` | 4 | `DELETE`, `GET`, `POST`, `PUT` |
| `audit-log` | 1 | `GET` |
| `author` | 6 | `DELETE`, `GET`, `PATCH`, `POST`, `PUT` |
| `blog` | 6 | `DELETE`, `GET`, `PATCH`, `POST`, `PUT` |
| `cart` | 2 | `GET`, `PUT` |
| `category` | 9 | `DELETE`, `GET`, `PATCH`, `POST`, `PUT` |
| `comment` | 8 | `DELETE`, `GET`, `PATCH`, `POST`, `PUT` |
| `content` | 9 | `DELETE`, `GET`, `PATCH`, `POST`, `PUT` |
| `content-transfer` | 4 | `GET`, `PUT` |
| `integration` | 1 | `GET` |
| `inventory` | 12 | `DELETE`, `GET`, `PATCH`, `POST`, `PUT` |
| `management-api` | 17 | `GET`, `POST`, `PUT` |
| `media` | 3 | `GET`, `POST` |
| `order` | 12 | `DELETE`, `GET`, `PATCH`, `POST`, `PUT` |
| `podcast` | 8 | `DELETE`, `GET`, `PATCH`, `POST` |
| `product` | 13 | `DELETE`, `GET`, `PATCH`, `POST`, `PUT` |
| `reaction` | 3 | `DELETE`, `GET`, `POST` |
| `request` | 13 | `DELETE`, `GET`, `PATCH`, `POST`, `PUT` |
| `router` | 6 | `GET`, `POST` |
| `search` | 1 | `GET` |
| `seo-content` | 9 | `DELETE`, `GET`, `PATCH`, `POST`, `PUT` |
| `service-pricing` | 6 | `DELETE`, `GET`, `PATCH`, `POST`, `PUT` |
| `session` | 1 | `GET` |
| `stock-movement` | 2 | `GET`, `POST` |
| `tag` | 9 | `DELETE`, `GET`, `PATCH`, `POST`, `PUT` |
| `user-sample` | 14 | `DELETE`, `GET`, `PATCH`, `POST`, `PUT` |

Categories, tags, comments, reactions, SEO, content attachments, pricing, access, and commerce operations are available under `api.operations`. Community feeds and social posts are provided by `@faiber/faiber-social`.

## Authentication and authorization

Use a `TokenProvider` to forward the signed-in user's Bearer token, or enable `withCredentials` for secure HttpOnly cookie sessions. Permission requirements copied from service route guards are included in each operation's JSDoc. The SDK does not embed API keys, credentials, localhost URLs, sandbox hosts, or production hosts.

## Inputs, queries, responses, and transport

All methods return the complete Axios response, including status, headers, and request IDs. Request bodies and query objects are named exported interfaces. Modules pagination uses `page_number` and `page_size`, normally defaulting to 1 and 10, with size clamped to 1–100. Collection envelopes retain names such as `products`, `orders`, `posts` and `stock_movements`. Serialized optional fields are nullable. Standard Axios request options, headers, timeouts, adapters, interceptors, and `AbortSignal` cancellation are supported as the final argument.

Generic REST resources are capability-guarded. Calling a legacy method that the service does not register throws `UnsupportedOperationError` before sending a request instead of producing a backend `405`.

## Errors and cancellation

```ts
try {
  await api.client.get("/health", undefined, { signal: AbortSignal.timeout(5_000) });
} catch (error) {
  // Axios errors retain response.status and the service error body.
}
```

Use `@faiber/faiber-ts-sdk` when one application needs multiple Faiber services with one configuration.

### Storefront checkout and public forms

```ts
const quote = await api.operations.orderQuotePost({
  id: checkoutId,
  items: [{ variant_id: variantId, quantity: 1 }],
  shipping: { fullName: "Test Buyer", phone: "+989000000000", city: "Rasht", address: "Delivery address", postalCode: "1234567890" },
}, { headers: { Origin: websiteOrigin } });
await api.operations.orderPayPost(checkoutId, { max_total: quote.data.total }, { headers: { Origin: websiteOrigin } });
```

These owner-scoped operations use `/api/v1/shop/checkout/*` and return raw `ShopCheckout` records. Shipping uses camelCase; checkout amounts are integer IRR. Reuse the checkout UUID on retries and retain the configured website Origin for quote, pay and cancel. The server owns prices and rejects stale accepted totals.

`operations.routerListGet({page:1})` lists published storefront products, 100 per page with `hasMore`. `requestSubmitPost` retains administrative request-log behavior; the separate public-form operation submits an idempotent `submission_id` to `website_contact`, `website_newsletter`, or `website_waitlist`. Public forms validate email and field bounds, reject honeypot content and return 429 when rate limited. Website defaults provisioning requires `modules:request:create`.

Wildcard file paths use raw nonempty segments and preserve directory separators.
Do not pre-encode paths or include dot traversal, percent escapes, query/fragment
syntax or backslashes; invalid paths fail locally before transport.

## Hosted catalog search

```ts
const categories = await api.categories.list({ search: "Hardware", page_number: 1, page_size: 20 });
const tags = await api.tags.list({ search: "release" });
const seo = await api.seo.list({ search: "/products/" });
console.log(categories.data.data.search, categories.data.data.total_items);
```

The same query and response are available on `api.operations.categoryListCategoriesGet`,
`tagListTagsGet`, and `seoContentListSeoContentsGet`. Categories and tags match their name;
SEO matches title or URL. Matching is a case-insensitive literal substring: `%`, `_`, and
backslash are ordinary characters. The server trims whitespace and echoes the normalized
search, or `null` for blank/omitted search. Inputs over 128 Unicode characters or containing
NUL return HTTP 400. Blank/omitted search keeps the existing catalog and count. Pages start
at 1; page size is clamped to 1–100 (default 10), ordered by UUID ascending. Deleted rows
are excluded; search adds no status, tenant, or permission semantics. Full Axios status,
headers, errors, cancellation, and the existing configured authorization are retained.

### Editorial management, media and agent proposals

Published content lookup returns a raw `ContentDocument`. Management content/settings updates, publish and restore require `If-Match` with the current ETag; convenience methods accept the ETag explicitly. Missing preconditions return 428 and stale revisions 412. Content reads/writes require `content:read`/`content:write`, publishing requires `content:publish`, and settings use `settings:read`/`settings:write`.

`runAgent` returns SSE text and accepts a stable idempotency key; the generated operation accepts the key in `options.headers`. Agent models/runs require `agent:run`, proposal reads `agent:audit`, and approvals/rejections `agent:apply` (risky approvals also require `agent:approve-risky`). Preserve error events as well as HTTP failures. Media downloads return bytes; uploads use multipart `kind` and `file`, with image/video limits enforced by the service.

SKU, cart items, editor documents, SEO sections, audit metadata, request form data and agent context/diffs remain arbitrary JSON because the backend stores `serde_json::Value`. Their surrounding records and collection envelopes are concrete exported types. Orders require authenticated owners or an admin role; the service computes prices from active variants and enforces stock/payment transitions.

### Reviewing older versions

With the draft detail grant, use `editorialHistory(id, { limit: 20 })` for the revision timeline. Pass the returned `before` number on the next page and stop at null. Fetch only the versions being compared with `contentRevision(id, revision)`. Draft-body access is separate from the title index. Restoring a version still requires the current document ETag and write permission. It creates a new draft and keeps the live version unchanged.

### Reviewed product catalog

Use `catalog.list` for labels only. `catalog.review` requires both
`modules:product:read` and `modules:product:read_private`. Narrow by date,
category, status, stock level or pricing issue. Counts reflect the matching
catalog before paging. Stock and category data depend on separate grants.
Only variant managers receive private unit costs. Amounts are decimal text.

Pass 1–100 reviewed IDs and batch revisions to `catalog.status` with a fresh
request UUID and `modules:product:update`. Retry the identical batch if a
response is lost. After a conflict refresh and review the selection again.
Product and variant detail changes use a different revision from the
individual record. `catalog.updateProduct`, `catalog.updateVariant`,
`catalog.removeProduct` and `catalog.removeVariant` require that detail
revision. An omitted field stays unchanged. Null clears a product location,
description or photo on current services.

`catalog.storefront({country,province,city})` accepts codes from the
configured location directory. Omit a level to skip its search filter.

The receipt-enabled catalog supports `catalog.createProduct(key, input)` and
`catalog.createVariant(productId, key, input)`. Use a fresh opaque key per
create. After a lost response, repeat only the original request with that same
key. A changed input, deleted record or later edit produces a conflict. Read
the current record before proceeding. Deploy the catalog receipt migration and
service handlers before enabling retries. A variant SKU patch on that service
merges object keys and removes explicitly null attributes.

### Reusable page blocks

PageBlocks is available on api.blocks for products, posts and categories.
Read the ordered list and open a placement with get. Each response contains a
revision covering the page, order and linked bodies. All writes require that
revision and an opaque UUID request_id. Reuse an identical request on transport
failure. After a conflict refresh the page and review the change again.

Use library and source to choose a saved text for link. Use makeIndependent
to edit a shared block on one page. detach preserves the underlying text.
history returns saved metadata and version retrieves one previous text for
review. The service requires content:read_private plus the corresponding host
permissions. A text editor also needs content:update and a matching record
scope. Linking, copying and detaching require distinct grants.

You can write unplaced text with `blocks.createSource`. Call `impact` before editing, synchronizing or deleting a block. Use its `review` proof with a distinct `request_id`. Keep the same request ID only when recovering an uncertain result with the exact same inputs. `reviseSource` and `removeSource` require unplaced text. `syncSource` requires the confirmed placement count, `content:sync`, edit access to the text and update access on every host. Every affected page receives its own version. Use `sourceHistory` and `sourceVersion` for text saved through the library. `destinations` searches eligible pages that do not yet contain the block.
