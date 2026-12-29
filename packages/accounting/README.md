# @faiber/faiber-accounting

Book-scoped journals, AP and AR, tax registers, bank reconciliation, cheque clearing, budgets, depreciation and financial reports. Every operation uses the shared IDP-aware HTTP client.

```sh
npm install @faiber/faiber-accounting @faiber/sdk-core
```

```ts
import { FaiberClient } from "@faiber/sdk-core";
import { AccountingApi, type CreateDraftInput } from "@faiber/faiber-accounting";

const accounting = new AccountingApi(new FaiberClient("accounting", {
  domains: { accounting: "https://accounting.your-project.example" },
  authMode: "cookie",
  axios: { withCredentials: true, timeout: 15_000 },
}));

const controller = new AbortController();
const options = { signal: controller.signal };
const api = accounting.operations;
const directory = await api.books(options);
const book = directory.data.data.books.find(b => b.name === "Operations");
if (!book) throw new Error("Missing membership in the Operations book");

const adjustment: CreateDraftInput = {
  date: "2026-03-22",
  memo: "Office supplies",
  lines: [
    { account: "5100", debit: 750000, credit: 0, cost_center: "Tehran" },
    { account: "1100", credit: 750000, debit: 0 },
  ],
};
const key = crypto.randomUUID();
const response = await api.createDraft(book.id, adjustment, {
  ...options, headers: { "X-Idempotency-Key": key },
});
console.log(response.status, response.data.data.id);
```

Use a secure HttpOnly cookie session from an authorized origin or configure an in-memory `tokenProvider` for Bearer authentication. Do not send identity or role headers. Each book requires active membership, and IDP separately grants each `accounting:<action>_own` or `accounting:<action>_all` permission. `books()` returns the caller’s accessible books and action list. Membership can be revoked at any time.

Start with `createBook`, `openPeriod` and `createAccount`. The example assumes an open period and configured accounts. `createDraft` does not affect balances. An authorized reviewer calls `postJournal(book.id, {id})`. Books with separate approval require another user. `reverseJournal` appends a compensating entry. Closing a period blocks further postings to that period.

Use ISO Gregorian dates and integer minor units in the book currency. IRR amounts are rial. Sales and purchase invoices post immediately. Tax is specified in basis points and rounded half up on each line. `importErpInvoice` takes the ERP payload under `invoice` with `control_account`, `offset_account` and `tax_account` alongside. Reusing an ERP external ID with different content returns a conflict. For other book-scoped mutations, preserve the same UUID in `X-Idempotency-Key` for a retry of the same request. Never retry a monthly depreciation charge with a fresh key until the previous outcome is known.

`records` returns references and statuses. `record` includes the source document, postings and linked UUIDs. Page numbers start at 1 for records, members, audit, tax register, ledger, aging and budget results. Each page contains at most 100 entries. Trial balance and financial statements return all rows. Use `report(book.id, { kind: "trial", from: "2026-03-21", to: "2026-03-31" })`. Exact monetary totals represented as strings should be read with `BigInt`. The tax register is a review export and does not file with any authority.

Every call returns the complete Axios response and supports request options, adapters, timeouts, headers and an AbortSignal. Calling `controller.abort()` cancels the HTTP wait. A submitted mutation may already have committed. Axios rejects HTTP errors with `AxiosError`. Inspect `error.response` for authentication (401), permission (403), unavailable record (404), period or duplicate conflict (409), invalid input (422) or dependency failure (503). Transport failures can lack a response.

The [complete SDK](https://www.npmjs.com/package/@faiber/faiber-ts-sdk) also exposes `sdk.accounting.operations`.

## Correct an invoice or bank match

For a manual invoice, call `issueCredit(book, credit)` with the original account mapping, counterparty and direction. Set `credit.invoice.credit_for` to the original external invoice reference. Give the credit its own external reference and date. Each line needs an `original_line` starting at 1, the original description, tax rate and unit price, and the number of units to credit. The `accounting:credit_own` or `accounting:credit_all` permission is required. ERP-originated credits use `importErpInvoice` in creation order after the original invoice. Refund the remaining credit balance with `recordPayment` using the credit record UUID.

To correct an incorrect match, first review `report(book, { kind: "reconciliation" })`. With `accounting:unreconcile_own` or `accounting:unreconcile_all` and an open statement period, use `unreconcilePayment(book, { id: statementId, reason })`. Both sides become unmatched. The posted payment and invoice settlement stay intact.

## Permission scopes

The `_own` scope applies to books the principal created. The `_all` scope still requires active membership. Use the selected book’s `actions` to decide which controls to show. Membership visibility uses `members_list` and changes use `members`, each with the appropriate scope. A caller with only `accounting:create` receives an empty list.
