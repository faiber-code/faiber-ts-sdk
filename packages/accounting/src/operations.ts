import { ServiceApi, urlEncoded, type Identifier, type RequestOptions } from "@faiber/sdk-core";
import type * as T from "./operations.types.js";

export class AccountingOperations extends ServiceApi {
  /**
   * Inspect the service route and permission catalog.
   * Calls `GET /api/openapi.json` through the shared IDP-aware Faiber client.
   * @param options Axios headers, timeout, cancellation signal, credentials, adapter, and other request options.
   * @returns The complete Axios response, including the typed handler payload, status, and headers.
   * @throws AxiosError for authentication, permission, validation, not-found, conflict, or transport failures; required permission: Public service metadata..
   */
  openApi(options?: RequestOptions) {
    return this.client.request<T.OpenApiResponse>({ ...options, method: "GET", url: `/api/openapi.json` });
  }
  /**
   * List accessible books, the current user UUID and available accounting actions.
   * Calls `GET /api/v1/accounting/books` through the shared IDP-aware Faiber client.
   * @param options Axios headers, timeout, cancellation signal, credentials, adapter, and other request options.
   * @returns The complete Axios response, including the typed handler payload, status, and headers.
   * @throws AxiosError for authentication, permission, validation, not-found, conflict, or transport failures; required permission: IDP accounting:list using Bearer or cookie authentication..
   */
  books(options?: RequestOptions) {
    return this.client.request<T.BooksResponse>({ ...options, method: "GET", url: `/api/v1/accounting/books` });
  }
  /**
   * Open an independent book and grant the initiating user access.
   * Calls `POST /api/v1/accounting/books` through the shared IDP-aware Faiber client.
   * @param data Typed JSON request body.
   * @param options Axios headers, timeout, cancellation signal, credentials, adapter, and other request options.
   * @returns The complete Axios response, including the typed handler payload, status, and headers.
   * @throws AxiosError for authentication, permission, validation, not-found, conflict, or transport failures; required permission: IDP accounting:create using Bearer or cookie authentication..
   */
  createBook(data: T.CreateBookInput, options?: RequestOptions<T.CreateBookInput>) {
    return this.client.request<T.CreateBookResponse, T.CreateBookInput>({ ...options, method: "POST", url: `/api/v1/accounting/books`, data: data });
  }
  /**
   * Add a unique account code with a fixed financial statement classification.
   * Calls `POST /api/v1/accounting/books/{book}/accounts` through the shared IDP-aware Faiber client.
   * @param book Backend path identifier `book`.
   * @param data Typed JSON request body.
   * @param options Axios headers, timeout, cancellation signal, credentials, adapter, and other request options.
   * @returns The complete Axios response, including the typed handler payload, status, and headers.
   * @throws AxiosError for authentication, permission, validation, not-found, conflict, or transport failures; required permission: IDP accounting:chart and active membership in this book..
   */
  createAccount(book: import("./types.js").UUID, data: T.CreateAccountInput, options?: RequestOptions<T.CreateAccountInput>) {
    return this.client.request<T.CreateAccountResponse, T.CreateAccountInput>({ ...options, method: "POST", url: `/api/v1/accounting/books/${encodeURIComponent(book)}/accounts`, data: data });
  }
  /**
   * Register an existing capital asset with straight-line depreciation parameters. Record acquisition separately.
   * Calls `POST /api/v1/accounting/books/{book}/assets` through the shared IDP-aware Faiber client.
   * @param book Backend path identifier `book`.
   * @param data Typed JSON request body.
   * @param options Axios headers, timeout, cancellation signal, credentials, adapter, and other request options.
   * @returns The complete Axios response, including the typed handler payload, status, and headers.
   * @throws AxiosError for authentication, permission, validation, not-found, conflict, or transport failures; required permission: IDP accounting:asset and active membership in this book..
   */
  registerAsset(book: import("./types.js").UUID, data: T.RegisterAssetInput, options?: RequestOptions<T.RegisterAssetInput>) {
    return this.client.request<T.RegisterAssetResponse, T.RegisterAssetInput>({ ...options, method: "POST", url: `/api/v1/accounting/books/${encodeURIComponent(book)}/assets`, data: data });
  }
  /**
   * List successful actions in reverse sequence without raw request bodies.
   * Calls `GET /api/v1/accounting/books/{book}/audit` through the shared IDP-aware Faiber client.
   * @param book Backend path identifier `book`.
   * @param params Typed query parameters; omitted members retain backend defaults.
   * @param options Axios headers, timeout, cancellation signal, credentials, adapter, and other request options.
   * @returns The complete Axios response, including the typed handler payload, status, and headers.
   * @throws AxiosError for authentication, permission, validation, not-found, conflict, or transport failures; required permission: IDP accounting:audit and active membership in this book..
   */
  audit(book: import("./types.js").UUID, params?: T.AuditQuery, options?: RequestOptions) {
    return this.client.request<T.AuditResponse>({ ...options, method: "GET", url: `/api/v1/accounting/books/${encodeURIComponent(book)}/audit`, params });
  }
  /**
   * Mark a pending cheque as bounced without changing the general ledger.
   * Calls `POST /api/v1/accounting/books/{book}/bounce` through the shared IDP-aware Faiber client.
   * @param book Backend path identifier `book`.
   * @param data Typed JSON request body.
   * @param options Axios headers, timeout, cancellation signal, credentials, adapter, and other request options.
   * @returns The complete Axios response, including the typed handler payload, status, and headers.
   * @throws AxiosError for authentication, permission, validation, not-found, conflict, or transport failures; required permission: IDP accounting:cheque and active membership in this book..
   */
  bounceCheque(book: import("./types.js").UUID, data: T.BounceChequeInput, options?: RequestOptions<T.BounceChequeInput>) {
    return this.client.request<T.BounceChequeResponse, T.BounceChequeInput>({ ...options, method: "POST", url: `/api/v1/accounting/books/${encodeURIComponent(book)}/bounce`, data: data });
  }
  /**
   * Plan one expense account per period and optional cost center.
   * Calls `POST /api/v1/accounting/books/{book}/budgets` through the shared IDP-aware Faiber client.
   * @param book Backend path identifier `book`.
   * @param data Typed JSON request body.
   * @param options Axios headers, timeout, cancellation signal, credentials, adapter, and other request options.
   * @returns The complete Axios response, including the typed handler payload, status, and headers.
   * @throws AxiosError for authentication, permission, validation, not-found, conflict, or transport failures; required permission: IDP accounting:budget and active membership in this book..
   */
  createBudget(book: import("./types.js").UUID, data: T.CreateBudgetInput, options?: RequestOptions<T.CreateBudgetInput>) {
    return this.client.request<T.CreateBudgetResponse, T.CreateBudgetInput>({ ...options, method: "POST", url: `/api/v1/accounting/books/${encodeURIComponent(book)}/budgets`, data: data });
  }
  /**
   * Register a pending cheque against an outstanding invoice.
   * Calls `POST /api/v1/accounting/books/{book}/cheques` through the shared IDP-aware Faiber client.
   * @param book Backend path identifier `book`.
   * @param data Typed JSON request body.
   * @param options Axios headers, timeout, cancellation signal, credentials, adapter, and other request options.
   * @returns The complete Axios response, including the typed handler payload, status, and headers.
   * @throws AxiosError for authentication, permission, validation, not-found, conflict, or transport failures; required permission: IDP accounting:cheque and active membership in this book..
   */
  registerCheque(book: import("./types.js").UUID, data: T.RegisterChequeInput, options?: RequestOptions<T.RegisterChequeInput>) {
    return this.client.request<T.RegisterChequeResponse, T.RegisterChequeInput>({ ...options, method: "POST", url: `/api/v1/accounting/books/${encodeURIComponent(book)}/cheques`, data: data });
  }
  /**
   * Lock an open fiscal period permanently. Later postings to that period fail.
   * Calls `POST /api/v1/accounting/books/{book}/close` through the shared IDP-aware Faiber client.
   * @param book Backend path identifier `book`.
   * @param data Typed JSON request body.
   * @param options Axios headers, timeout, cancellation signal, credentials, adapter, and other request options.
   * @returns The complete Axios response, including the typed handler payload, status, and headers.
   * @throws AxiosError for authentication, permission, validation, not-found, conflict, or transport failures; required permission: IDP accounting:close and active membership in this book..
   */
  closePeriod(book: import("./types.js").UUID, data: T.ClosePeriodInput, options?: RequestOptions<T.ClosePeriodInput>) {
    return this.client.request<T.ClosePeriodResponse, T.ClosePeriodInput>({ ...options, method: "POST", url: `/api/v1/accounting/books/${encodeURIComponent(book)}/close`, data: data });
  }
  /**
   * Credit one or more original invoice lines. A paid invoice can leave an outstanding refund.
   * Calls `POST /api/v1/accounting/books/{book}/credit-notes` through the shared IDP-aware Faiber client.
   * @param book Backend path identifier `book`.
   * @param data Typed JSON request body.
   * @param options Axios headers, timeout, cancellation signal, credentials, adapter, and other request options.
   * @returns The complete Axios response, including the typed handler payload, status, and headers.
   * @throws AxiosError for authentication, permission, validation, not-found, conflict, or transport failures; required permission: IDP accounting:credit and active membership in this book..
   */
  issueCredit(book: import("./types.js").UUID, data: T.IssueCreditInput, options?: RequestOptions<T.IssueCreditInput>) {
    return this.client.request<T.IssueCreditResponse, T.IssueCreditInput>({ ...options, method: "POST", url: `/api/v1/accounting/books/${encodeURIComponent(book)}/credit-notes`, data: data });
  }
  /**
   * Post the next monthly depreciation charge. Reuse an X-Idempotency-Key UUID on retries to avoid advancing twice.
   * Calls `POST /api/v1/accounting/books/{book}/depreciate` through the shared IDP-aware Faiber client.
   * @param book Backend path identifier `book`.
   * @param data Typed JSON request body.
   * @param options Axios headers, timeout, cancellation signal, credentials, adapter, and other request options.
   * @returns The complete Axios response, including the typed handler payload, status, and headers.
   * @throws AxiosError for authentication, permission, validation, not-found, conflict, or transport failures; required permission: IDP accounting:depreciate and active membership in this book..
   */
  depreciateAsset(book: import("./types.js").UUID, data: T.DepreciateAssetInput, options?: RequestOptions<T.DepreciateAssetInput>) {
    return this.client.request<T.DepreciateAssetResponse, T.DepreciateAssetInput>({ ...options, method: "POST", url: `/api/v1/accounting/books/${encodeURIComponent(book)}/depreciate`, data: data });
  }
  /**
   * Prepare a balanced journal draft in an open period. No posting occurs yet.
   * Calls `POST /api/v1/accounting/books/{book}/drafts` through the shared IDP-aware Faiber client.
   * @param book Backend path identifier `book`.
   * @param data Typed JSON request body.
   * @param options Axios headers, timeout, cancellation signal, credentials, adapter, and other request options.
   * @returns The complete Axios response, including the typed handler payload, status, and headers.
   * @throws AxiosError for authentication, permission, validation, not-found, conflict, or transport failures; required permission: IDP accounting:draft and active membership in this book..
   */
  createDraft(book: import("./types.js").UUID, data: T.CreateDraftInput, options?: RequestOptions<T.CreateDraftInput>) {
    return this.client.request<T.CreateDraftResponse, T.CreateDraftInput>({ ...options, method: "POST", url: `/api/v1/accounting/books/${encodeURIComponent(book)}/drafts`, data: data });
  }
  /**
   * Import one ERP invoice or a linked credit in creation order. An identical external reference and body replay safely, while a changed body conflicts.
   * Calls `POST /api/v1/accounting/books/{book}/imports/erp` through the shared IDP-aware Faiber client.
   * @param book Backend path identifier `book`.
   * @param data Typed JSON request body.
   * @param options Axios headers, timeout, cancellation signal, credentials, adapter, and other request options.
   * @returns The complete Axios response, including the typed handler payload, status, and headers.
   * @throws AxiosError for authentication, permission, validation, not-found, conflict, or transport failures; required permission: IDP accounting:import and active membership in this book..
   */
  importErpInvoice(book: import("./types.js").UUID, data: T.ImportErpInvoiceInput, options?: RequestOptions<T.ImportErpInvoiceInput>) {
    return this.client.request<T.ImportErpInvoiceResponse, T.ImportErpInvoiceInput>({ ...options, method: "POST", url: `/api/v1/accounting/books/${encodeURIComponent(book)}/imports/erp`, data: data });
  }
  /**
   * Post a customer invoice or supplier bill and its tax lines using configured accounts.
   * Calls `POST /api/v1/accounting/books/{book}/invoices` through the shared IDP-aware Faiber client.
   * @param book Backend path identifier `book`.
   * @param data Typed JSON request body.
   * @param options Axios headers, timeout, cancellation signal, credentials, adapter, and other request options.
   * @returns The complete Axios response, including the typed handler payload, status, and headers.
   * @throws AxiosError for authentication, permission, validation, not-found, conflict, or transport failures; required permission: IDP accounting:invoice and active membership in this book..
   */
  issueInvoice(book: import("./types.js").UUID, data: T.IssueInvoiceInput, options?: RequestOptions<T.IssueInvoiceInput>) {
    return this.client.request<T.IssueInvoiceResponse, T.IssueInvoiceInput>({ ...options, method: "POST", url: `/api/v1/accounting/books/${encodeURIComponent(book)}/invoices`, data: data });
  }
  /**
   * List access grants for this book, including revoked access.
   * Calls `GET /api/v1/accounting/books/{book}/members` through the shared IDP-aware Faiber client.
   * @param book Backend path identifier `book`.
   * @param params Typed query parameters; omitted members retain backend defaults.
   * @param options Axios headers, timeout, cancellation signal, credentials, adapter, and other request options.
   * @returns The complete Axios response, including the typed handler payload, status, and headers.
   * @throws AxiosError for authentication, permission, validation, not-found, conflict, or transport failures; required permission: IDP accounting:members and active membership in this book..
   */
  members(book: import("./types.js").UUID, params?: T.MembersQuery, options?: RequestOptions) {
    return this.client.request<T.MembersResponse>({ ...options, method: "GET", url: `/api/v1/accounting/books/${encodeURIComponent(book)}/members`, params });
  }
  /**
   * Grant or revoke another user’s access. The user must also have each IDP action permission.
   * Calls `POST /api/v1/accounting/books/{book}/members` through the shared IDP-aware Faiber client.
   * @param book Backend path identifier `book`.
   * @param data Typed JSON request body.
   * @param options Axios headers, timeout, cancellation signal, credentials, adapter, and other request options.
   * @returns The complete Axios response, including the typed handler payload, status, and headers.
   * @throws AxiosError for authentication, permission, validation, not-found, conflict, or transport failures; required permission: IDP accounting:members and active membership in this book..
   */
  setMember(book: import("./types.js").UUID, data: T.SetMemberInput, options?: RequestOptions<T.SetMemberInput>) {
    return this.client.request<T.SetMemberResponse, T.SetMemberInput>({ ...options, method: "POST", url: `/api/v1/accounting/books/${encodeURIComponent(book)}/members`, data: data });
  }
  /**
   * Apply a payment to an invoice or a refund to a credit. Clearing a cheque is atomic with settlement.
   * Calls `POST /api/v1/accounting/books/{book}/payments` through the shared IDP-aware Faiber client.
   * @param book Backend path identifier `book`.
   * @param data Typed JSON request body.
   * @param options Axios headers, timeout, cancellation signal, credentials, adapter, and other request options.
   * @returns The complete Axios response, including the typed handler payload, status, and headers.
   * @throws AxiosError for authentication, permission, validation, not-found, conflict, or transport failures; required permission: IDP accounting:settle and active membership in this book..
   */
  recordPayment(book: import("./types.js").UUID, data: T.RecordPaymentInput, options?: RequestOptions<T.RecordPaymentInput>) {
    return this.client.request<T.RecordPaymentResponse, T.RecordPaymentInput>({ ...options, method: "POST", url: `/api/v1/accounting/books/${encodeURIComponent(book)}/payments`, data: data });
  }
  /**
   * Create a fiscal period with inclusive, nonoverlapping boundaries.
   * Calls `POST /api/v1/accounting/books/{book}/periods` through the shared IDP-aware Faiber client.
   * @param book Backend path identifier `book`.
   * @param data Typed JSON request body.
   * @param options Axios headers, timeout, cancellation signal, credentials, adapter, and other request options.
   * @returns The complete Axios response, including the typed handler payload, status, and headers.
   * @throws AxiosError for authentication, permission, validation, not-found, conflict, or transport failures; required permission: IDP accounting:periods and active membership in this book..
   */
  openPeriod(book: import("./types.js").UUID, data: T.OpenPeriodInput, options?: RequestOptions<T.OpenPeriodInput>) {
    return this.client.request<T.OpenPeriodResponse, T.OpenPeriodInput>({ ...options, method: "POST", url: `/api/v1/accounting/books/${encodeURIComponent(book)}/periods`, data: data });
  }
  /**
   * Post an existing draft exactly once. A second user is required in dual approval books.
   * Calls `POST /api/v1/accounting/books/{book}/post` through the shared IDP-aware Faiber client.
   * @param book Backend path identifier `book`.
   * @param data Typed JSON request body.
   * @param options Axios headers, timeout, cancellation signal, credentials, adapter, and other request options.
   * @returns The complete Axios response, including the typed handler payload, status, and headers.
   * @throws AxiosError for authentication, permission, validation, not-found, conflict, or transport failures; required permission: IDP accounting:post and active membership in this book..
   */
  postJournal(book: import("./types.js").UUID, data: T.PostJournalInput, options?: RequestOptions<T.PostJournalInput>) {
    return this.client.request<T.PostJournalResponse, T.PostJournalInput>({ ...options, method: "POST", url: `/api/v1/accounting/books/${encodeURIComponent(book)}/post`, data: data });
  }
  /**
   * Match one unmatched bank row and payment with the same signed amount and bank account.
   * Calls `POST /api/v1/accounting/books/{book}/reconcile` through the shared IDP-aware Faiber client.
   * @param book Backend path identifier `book`.
   * @param data Typed JSON request body.
   * @param options Axios headers, timeout, cancellation signal, credentials, adapter, and other request options.
   * @returns The complete Axios response, including the typed handler payload, status, and headers.
   * @throws AxiosError for authentication, permission, validation, not-found, conflict, or transport failures; required permission: IDP accounting:reconcile and active membership in this book..
   */
  reconcilePayment(book: import("./types.js").UUID, data: T.ReconcilePaymentInput, options?: RequestOptions<T.ReconcilePaymentInput>) {
    return this.client.request<T.ReconcilePaymentResponse, T.ReconcilePaymentInput>({ ...options, method: "POST", url: `/api/v1/accounting/books/${encodeURIComponent(book)}/reconcile`, data: data });
  }
  /**
   * List up to 100 newest references per page, without amounts, participants or journal lines.
   * Calls `GET /api/v1/accounting/books/{book}/records` through the shared IDP-aware Faiber client.
   * @param book Backend path identifier `book`.
   * @param params Typed query parameters; omitted members retain backend defaults.
   * @param options Axios headers, timeout, cancellation signal, credentials, adapter, and other request options.
   * @returns The complete Axios response, including the typed handler payload, status, and headers.
   * @throws AxiosError for authentication, permission, validation, not-found, conflict, or transport failures; required permission: IDP accounting:list and active membership in this book..
   */
  records(book: import("./types.js").UUID, params?: T.RecordsQuery, options?: RequestOptions) {
    return this.client.request<T.RecordsResponse>({ ...options, method: "GET", url: `/api/v1/accounting/books/${encodeURIComponent(book)}/records`, params });
  }
  /**
   * Inspect the source document, ledger postings and links.
   * Calls `GET /api/v1/accounting/books/{book}/records/{id}` through the shared IDP-aware Faiber client.
   * @param book Backend path identifier `book`.
   * @param id Backend path identifier `id`.
   * @param options Axios headers, timeout, cancellation signal, credentials, adapter, and other request options.
   * @returns The complete Axios response, including the typed handler payload, status, and headers.
   * @throws AxiosError for authentication, permission, validation, not-found, conflict, or transport failures; required permission: IDP accounting:read and active membership in this book..
   */
  record(book: import("./types.js").UUID, id: import("./types.js").UUID, options?: RequestOptions) {
    return this.client.request<T.RecordResponse>({ ...options, method: "GET", url: `/api/v1/accounting/books/${encodeURIComponent(book)}/records/${encodeURIComponent(id)}` });
  }
  /**
   * Read trial balance, ledger movements, financial statements, aging, reconciliation or expense budgets. Monetary aggregates are decimal integer strings.
   * Calls `GET /api/v1/accounting/books/{book}/reports` through the shared IDP-aware Faiber client.
   * @param book Backend path identifier `book`.
   * @param params Typed query parameters; omitted members retain backend defaults.
   * @param options Axios headers, timeout, cancellation signal, credentials, adapter, and other request options.
   * @returns The complete Axios response, including the typed handler payload, status, and headers.
   * @throws AxiosError for authentication, permission, validation, not-found, conflict, or transport failures; required permission: IDP accounting:report and active membership in this book..
   */
  report(book: import("./types.js").UUID, params?: T.ReportQuery, options?: RequestOptions) {
    return this.client.request<T.ReportResponse>({ ...options, method: "GET", url: `/api/v1/accounting/books/${encodeURIComponent(book)}/reports`, params });
  }
  /**
   * Append a compensating journal for a posted manual entry in an open period.
   * Calls `POST /api/v1/accounting/books/{book}/reverse` through the shared IDP-aware Faiber client.
   * @param book Backend path identifier `book`.
   * @param data Typed JSON request body.
   * @param options Axios headers, timeout, cancellation signal, credentials, adapter, and other request options.
   * @returns The complete Axios response, including the typed handler payload, status, and headers.
   * @throws AxiosError for authentication, permission, validation, not-found, conflict, or transport failures; required permission: IDP accounting:reverse and active membership in this book..
   */
  reverseJournal(book: import("./types.js").UUID, data: T.ReverseJournalInput, options?: RequestOptions<T.ReverseJournalInput>) {
    return this.client.request<T.ReverseJournalResponse, T.ReverseJournalInput>({ ...options, method: "POST", url: `/api/v1/accounting/books/${encodeURIComponent(book)}/reverse`, data: data });
  }
  /**
   * Register a signed statement row with a unique reference.
   * Calls `POST /api/v1/accounting/books/{book}/statements` through the shared IDP-aware Faiber client.
   * @param book Backend path identifier `book`.
   * @param data Typed JSON request body.
   * @param options Axios headers, timeout, cancellation signal, credentials, adapter, and other request options.
   * @returns The complete Axios response, including the typed handler payload, status, and headers.
   * @throws AxiosError for authentication, permission, validation, not-found, conflict, or transport failures; required permission: IDP accounting:statement and active membership in this book..
   */
  recordBankLine(book: import("./types.js").UUID, data: T.RecordBankLineInput, options?: RequestOptions<T.RecordBankLineInput>) {
    return this.client.request<T.RecordBankLineResponse, T.RecordBankLineInput>({ ...options, method: "POST", url: `/api/v1/accounting/books/${encodeURIComponent(book)}/statements`, data: data });
  }
  /**
   * Export itemized invoice and tax data for review, in pages of 100. This does not submit a tax return.
   * Calls `GET /api/v1/accounting/books/{book}/tax-register` through the shared IDP-aware Faiber client.
   * @param book Backend path identifier `book`.
   * @param params Typed query parameters; omitted members retain backend defaults.
   * @param options Axios headers, timeout, cancellation signal, credentials, adapter, and other request options.
   * @returns The complete Axios response, including the typed handler payload, status, and headers.
   * @throws AxiosError for authentication, permission, validation, not-found, conflict, or transport failures; required permission: IDP accounting:export and active membership in this book..
   */
  taxRegister(book: import("./types.js").UUID, params?: T.TaxRegisterQuery, options?: RequestOptions) {
    return this.client.request<T.TaxRegisterResponse>({ ...options, method: "GET", url: `/api/v1/accounting/books/${encodeURIComponent(book)}/tax-register`, params });
  }
  /**
   * Remove a bank match in an open period and record the reason. Existing payment postings are retained.
   * Calls `POST /api/v1/accounting/books/{book}/unreconcile` through the shared IDP-aware Faiber client.
   * @param book Backend path identifier `book`.
   * @param data Typed JSON request body.
   * @param options Axios headers, timeout, cancellation signal, credentials, adapter, and other request options.
   * @returns The complete Axios response, including the typed handler payload, status, and headers.
   * @throws AxiosError for authentication, permission, validation, not-found, conflict, or transport failures; required permission: IDP accounting:unreconcile and active membership in this book..
   */
  unreconcilePayment(book: import("./types.js").UUID, data: T.UnreconcilePaymentInput, options?: RequestOptions<T.UnreconcilePaymentInput>) {
    return this.client.request<T.UnreconcilePaymentResponse, T.UnreconcilePaymentInput>({ ...options, method: "POST", url: `/api/v1/accounting/books/${encodeURIComponent(book)}/unreconcile`, data: data });
  }
  /**
   * Inspect the queue and supported event payloads.
   * Calls `GET /api/v1/integration/flow` through the shared IDP-aware Faiber client.
   * @param options Axios headers, timeout, cancellation signal, credentials, adapter, and other request options.
   * @returns The complete Axios response, including the typed handler payload, status, and headers.
   * @throws AxiosError for authentication, permission, validation, not-found, conflict, or transport failures; required permission: Public service metadata..
   */
  flow(options?: RequestOptions) {
    return this.client.request<T.FlowResponse>({ ...options, method: "GET", url: `/api/v1/integration/flow` });
  }
  /**
   * Check service liveness.
   * Calls `GET /health` through the shared IDP-aware Faiber client.
   * @param options Axios headers, timeout, cancellation signal, credentials, adapter, and other request options.
   * @returns The complete Axios response, including the typed handler payload, status, and headers.
   * @throws AxiosError for authentication, permission, validation, not-found, conflict, or transport failures; required permission: Public service metadata..
   */
  health(options?: RequestOptions) {
    return this.client.request<T.HealthResponse>({ ...options, method: "GET", url: `/health` });
  }
  /**
   * Check database access. A successful response is an empty body and 503 indicates failure.
   * Calls `GET /ready` through the shared IDP-aware Faiber client.
   * @param options Axios headers, timeout, cancellation signal, credentials, adapter, and other request options.
   * @returns The complete Axios response, including the typed handler payload, status, and headers.
   * @throws AxiosError for authentication, permission, validation, not-found, conflict, or transport failures; required permission: Public service metadata..
   */
  ready(options?: RequestOptions) {
    return this.client.request<T.ReadyResponse>({ ...options, method: "GET", url: `/ready` });
  }
}
