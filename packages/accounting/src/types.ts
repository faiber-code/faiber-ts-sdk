export type UUID = string;
/** Gregorian YYYY-MM-DD. Convert display calendars at the boundary. */
export type LocalDate = string;
/** Integer minor units. Use rial for IRR, not toman. */
export type MinorUnits = number;
/** Exact integer aggregate, including totals too large for safe JS numbers. */
export type Aggregate = string;
export interface Success<T> { status:"success"; data:T }
export type AccountingFailure = "auth"|"denied"|"invalid"|"conflict"|"missing"|"periodClosed"|"unavailable";
export interface ErrorResponse { status:"error"; error:AccountingFailure }
export interface ServiceHealth { data:{service:"infera-accounting";status:"healthy"} }
export type Readiness = "";
export interface OpenApiParameter { name:string; in:"path"; required:true; schema:{type:"string"} }
export interface OpenApiOperation { parameters:OpenApiParameter[]; responses:{"200":{description:string}}; "x-permissions":string[] }
export interface AccountingOpenApi { openapi:"3.0.3"; info:{title:string;version:string}; paths:Record<string,Record<string,OpenApiOperation>> }
export interface FlowField { name:string;field_type:string;required:boolean;description:string }
export interface FlowEvent { event_name:string;payload_fields:FlowField[] }
export interface FlowCatalog {queue:string;events:FlowEvent[]}
export type FlowMetadata = Success<FlowCatalog>;
export type Action = "list"|"read"|"members"|"members_list"|"report"|"audit"|"export"|"create"|"chart"|"periods"|"close"|"draft"|"post"|"reverse"|"invoice"|"import"|"settle"|"cheque"|"statement"|"reconcile"|"unreconcile"|"credit"|"budget"|"asset"|"depreciate";
export type RecordKind = "account"|"period"|"journal"|"reversal"|"invoice"|"credit"|"payment"|"cheque"|"statement"|"budget"|"asset"|"depreciation";
export type RecordStatus = "registered"|"open"|"closed"|"draft"|"posted"|"reversed"|"pending"|"bounced"|"cleared"|"matched"|"unmatched"|"paid"|"credited"|"partial"|"depreciated";
export type AccountClass = "asset"|"liability"|"equity"|"income"|"expense";
export type Direction = "sale"|"purchase";
export interface NewBook { name:string;currency:string;separate_approval?:boolean }
export interface Book extends NewBook {id:UUID; own?:boolean; actions?:Action[]; separate_approval:boolean}
export interface BookDirectory { books:Book[];principal:UUID;actions:Action[] }
export interface Membership { principal:UUID;active:boolean }
export interface Mutation { id:UUID }
export interface Target { id:UUID }
export interface Account { code:string;name:string;class:AccountClass }
export interface Period {name:string;start:LocalDate;end:LocalDate}
export interface JournalLine { account:string;debit:MinorUnits;credit:MinorUnits;cost_center?:string }
export interface Posting extends JournalLine {position:number;class:AccountClass;cost_center:string}
export interface Draft { date:LocalDate;memo:string;lines:JournalLine[] }
export interface Reversal extends Target { date:LocalDate;reason:string }
export interface Item { description:string;quantity:number;unit_price:MinorUnits;tax_bps:number;original_line?:number }
export type Source = "manual"|"erp";
export interface Invoice<S extends Source = Source> { source:S;external_id:string;credit_for?:string;direction:Direction;date:LocalDate;due:LocalDate;counterparty:string;currency:string;lines:Item[] }
export interface Billing<S extends Source> { invoice:Invoice<S>;offset_account:string;control_account:string;tax_account:string }
export type ManualBilling = Billing<"manual">;
/** Reference the original external invoice ID and one-based source lines. */
export interface CreditItem extends Item {original_line:number}
export interface CreditInvoice<S extends Source> extends Invoice<S> {credit_for:string;lines:CreditItem[]}
export interface CreditBilling<S extends Source> extends Billing<S> {invoice:CreditInvoice<S>}
export type ManualCredit = CreditBilling<"manual">;
export type ErpBilling = Billing<"erp">;
export interface Payment extends Target {date:LocalDate;amount:MinorUnits;bank_account:string;reference:string;cheque?:UUID|null}
export interface Cheque extends Target {reference:string;bank:string;due:LocalDate;amount:MinorUnits}
export interface BankLine {reference:string;bank_account:string;date:LocalDate;amount:MinorUnits}
export interface Unreconcile extends Target {reason:string}
export interface Reconciliation extends Target {payment:UUID}
export interface Budget extends Target {account:string;amount:MinorUnits;cost_center?:string}
export interface Asset {date:LocalDate;name:string;reference:string;cost:MinorUnits;salvage:MinorUnits;months:number;expense_account:string;accumulated_account:string}
export interface Summary {id:UUID;kind:RecordKind;label:string;status:RecordStatus;date:LocalDate;end:LocalDate|null}
export interface DocumentFields {id:UUID;label:string;status:RecordStatus;effective:LocalDate;end_date:LocalDate|null;amount:MinorUnits;applied:MinorUnits;parent:UUID|null;actor:UUID;seq:number;created_at:string;postings:Posting[];related:UUID[]}
export interface DocumentByKind { account:Account;period:Period;journal:Draft;reversal:Reversal;invoice:ManualBilling|ErpBilling;credit:CreditBilling<Source>;payment:Payment;cheque:Cheque;statement:BankLine;budget:Budget;asset:Asset;depreciation:Target }
export type Detail = { [K in RecordKind]:DocumentFields & {kind:K;data:DocumentByKind[K]} }[RecordKind];
/** One-based page of 100 items. */
export interface PageFilter { page?:number }
export interface RecordFilter extends PageFilter {kind?:RecordKind}
export interface RegisterFilter extends PageFilter {from?:LocalDate;to?:LocalDate}
export type ReportKind = "trial"|"balance"|"income"|"aging"|"ledger"|"budget"|"reconciliation";
export interface ReportFilter extends RegisterFilter {kind?:ReportKind;account?:string;cost_center?:string}
export interface TrialRow {account:string;class:AccountClass;opening:Aggregate;debit:Aggregate;credit:Aggregate;closing:Aggregate}
export interface StatementRow {account?:string;class:AccountClass|"netIncome"|"unclosedEarnings";amount:Aggregate}
export interface LedgerRow extends JournalLine {date:LocalDate;journal:UUID;label:string;cost_center:string}
export interface AgingRow {id:UUID;label:string;direction:Direction;counterparty:string;due:LocalDate;days:number;balance:MinorUnits}
export interface BudgetRow {account:string;cost_center:string;start:LocalDate;end:LocalDate;budget:MinorUnits;actual:Aggregate}
export interface ReconciliationRow {id:UUID;kind:"statement"|"payment";label:string;date:LocalDate;account:string;amount:MinorUnits;status:"matched"|"unmatched";counterpart:UUID|null}
export type ReportRow = ReconciliationRow|TrialRow|StatementRow|LedgerRow|AgingRow|BudgetRow;
export interface AuditEntry {seq:number;actor:UUID;action:Action;record_id:UUID;recorded_at:string;request_id:UUID|null}
export interface TaxRow {id:UUID;invoice:Invoice;gross:MinorUnits;tax:MinorUnits}
