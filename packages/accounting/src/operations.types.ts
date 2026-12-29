import type { ApiEnvelope, BackendJson, JsonObject, JsonValue, QueryParams, QueryValue } from "@faiber/sdk-core";

/** Generated route contracts. Dynamic payload members remain JSON-safe and are documented with their Rust source type. */
/** Backend response type: raw. */
export type OpenApiResponse = import("./types.js").AccountingOpenApi;

/** Backend response type: api. */
export type BooksResponse = import("./types.js").Success<import("./types.js").BookDirectory>;

/** Backend request type: Book. */
export type CreateBookInput = import("./types.js").NewBook;
/** Backend response type: api. */
export type CreateBookResponse = import("./types.js").Success<import("./types.js").Mutation>;

/** Backend request type: Account. */
export type CreateAccountInput = import("./types.js").Account;
/** Backend response type: api. */
export type CreateAccountResponse = import("./types.js").Success<import("./types.js").Mutation>;

/** Backend request type: Asset. */
export type RegisterAssetInput = import("./types.js").Asset;
/** Backend response type: api. */
export type RegisterAssetResponse = import("./types.js").Success<import("./types.js").Mutation>;

/** Backend query type: reports::Query. */
export type AuditQuery = import("./types.js").PageFilter;
/** Backend response type: api. */
export type AuditResponse = import("./types.js").Success<import("./types.js").AuditEntry[]>;

/** Backend request type: Target. */
export type BounceChequeInput = import("./types.js").Target;
/** Backend response type: api. */
export type BounceChequeResponse = import("./types.js").Success<import("./types.js").Mutation>;

/** Backend request type: Budget. */
export type CreateBudgetInput = import("./types.js").Budget;
/** Backend response type: api. */
export type CreateBudgetResponse = import("./types.js").Success<import("./types.js").Mutation>;

/** Backend request type: Cheque. */
export type RegisterChequeInput = import("./types.js").Cheque;
/** Backend response type: api. */
export type RegisterChequeResponse = import("./types.js").Success<import("./types.js").Mutation>;

/** Backend request type: Target. */
export type ClosePeriodInput = import("./types.js").Target;
/** Backend response type: api. */
export type ClosePeriodResponse = import("./types.js").Success<import("./types.js").Mutation>;

/** Backend request type: Billing. */
export type IssueCreditInput = import("./types.js").ManualCredit;
/** Backend response type: api. */
export type IssueCreditResponse = import("./types.js").Success<import("./types.js").Mutation>;

/** Backend request type: Target. */
export type DepreciateAssetInput = import("./types.js").Target;
/** Backend response type: api. */
export type DepreciateAssetResponse = import("./types.js").Success<import("./types.js").Mutation>;

/** Backend request type: Draft. */
export type CreateDraftInput = import("./types.js").Draft;
/** Backend response type: api. */
export type CreateDraftResponse = import("./types.js").Success<import("./types.js").Mutation>;

/** Backend request type: Billing. */
export type ImportErpInvoiceInput = import("./types.js").ErpBilling;
/** Backend response type: api. */
export type ImportErpInvoiceResponse = import("./types.js").Success<import("./types.js").Mutation>;

/** Backend request type: Billing. */
export type IssueInvoiceInput = import("./types.js").ManualBilling;
/** Backend response type: api. */
export type IssueInvoiceResponse = import("./types.js").Success<import("./types.js").Mutation>;

/** Backend query type: reports::Query. */
export type MembersQuery = import("./types.js").PageFilter;
/** Backend response type: api. */
export type MembersResponse = import("./types.js").Success<import("./types.js").Membership[]>;

/** Backend request type: Member. */
export type SetMemberInput = import("./types.js").Membership;
/** Backend response type: api. */
export type SetMemberResponse = import("./types.js").Success<import("./types.js").Mutation>;

/** Backend request type: Payment. */
export type RecordPaymentInput = import("./types.js").Payment;
/** Backend response type: api. */
export type RecordPaymentResponse = import("./types.js").Success<import("./types.js").Mutation>;

/** Backend request type: Period. */
export type OpenPeriodInput = import("./types.js").Period;
/** Backend response type: api. */
export type OpenPeriodResponse = import("./types.js").Success<import("./types.js").Mutation>;

/** Backend request type: Target. */
export type PostJournalInput = import("./types.js").Target;
/** Backend response type: api. */
export type PostJournalResponse = import("./types.js").Success<import("./types.js").Mutation>;

/** Backend request type: MatchPayment. */
export type ReconcilePaymentInput = import("./types.js").Reconciliation;
/** Backend response type: api. */
export type ReconcilePaymentResponse = import("./types.js").Success<import("./types.js").Mutation>;

/** Backend query type: reports::Query. */
export type RecordsQuery = import("./types.js").RecordFilter;
/** Backend response type: api. */
export type RecordsResponse = import("./types.js").Success<import("./types.js").Summary[]>;

/** Backend response type: api. */
export type RecordResponse = import("./types.js").Success<import("./types.js").Detail>;

/** Backend query type: reports::Query. */
export type ReportQuery = import("./types.js").ReportFilter;
/** Backend response type: api. */
export type ReportResponse = import("./types.js").Success<import("./types.js").ReportRow[]>;

/** Backend request type: Reversal. */
export type ReverseJournalInput = import("./types.js").Reversal;
/** Backend response type: api. */
export type ReverseJournalResponse = import("./types.js").Success<import("./types.js").Mutation>;

/** Backend request type: Statement. */
export type RecordBankLineInput = import("./types.js").BankLine;
/** Backend response type: api. */
export type RecordBankLineResponse = import("./types.js").Success<import("./types.js").Mutation>;

/** Backend query type: reports::Query. */
export type TaxRegisterQuery = import("./types.js").RegisterFilter;
/** Backend response type: api. */
export type TaxRegisterResponse = import("./types.js").Success<import("./types.js").TaxRow[]>;

/** Backend request type: Unmatch. */
export type UnreconcilePaymentInput = import("./types.js").Unreconcile;
/** Backend response type: api. */
export type UnreconcilePaymentResponse = import("./types.js").Success<import("./types.js").Mutation>;

/** Backend response type: api. */
export type FlowResponse = import("./types.js").FlowMetadata;

/** Backend response type: raw. */
export type HealthResponse = import("./types.js").ServiceHealth;

/** Backend response type: no-content. */
export type ReadyResponse = import("./types.js").Readiness;
