/** ISO calendar dates and integer quantities. Monetary values are integer minor units. */
export type ErpDate = string;
export type ErpUuid = string;
export type ErpPermission = "configure_all"|"list_own"|"list_all"|"read_own"|"read_all"|"master_all"|"create"|"update_own"|"update_all"|"approve_own"|"approve_all"|"inspect_own"|"inspect_all"|"fulfill_own"|"fulfill_all"|"cancel_own"|"cancel_all"|"return_own"|"return_all"|"plan_all"|"report_all"|"audit_own"|"audit_all"|"export_own"|"export_all"|"acknowledge_own"|"acknowledge_all";
export type ErpModule = "procurement"|"sales"|"manufacturing"|"quality"|"planning"|"maintenance"|"projects";
export type ErpCatalogKind = "warehouse"|"partner"|"item"|"project"|"center";
export type ErpOrderKind = "purchase"|"sale"|"transfer"|"produce"|"forecast"|"maintenance"|"stocktake"|"scrap"|"receive"|"issue";
export type ErpStatus = "draft"|"approved"|"inspected"|"rejected"|"partial"|"completed"|"cancelled";
export interface ErpEnvelope<T> { status: "success"; message: "ok"; data: T }
export interface ErpRevision {revision: number}
export interface ErpSettings extends ErpRevision {
  modules: ErpModule[];
  currency: string;
  independent_approval: boolean;
}
export interface ErpSession {
  organization_id: ErpUuid;
  user_id: ErpUuid;
  grants: ErpPermission[];
  settings: ErpSettings;
  available_modules: ErpModule[];
}
export interface ErpComponent {sku: string; quantity: number}
export interface ErpMasterWrite extends ErpRevision {
  name: string;
  unit?: string;
  barcode?: string;
  tracked?: boolean;
  inspect?: boolean;
  safety?: number;
  lead_days?: number;
  recipe?: ErpComponent[];
  capacity_minutes?: number;
  budget?: number;
}
export interface ErpMaster extends Required<ErpMasterWrite> {active: boolean}
export interface ErpCatalogEntry extends ErpRevision {kind: ErpCatalogKind; code: string; name: string; active: boolean}
export interface ErpOrderLine {
  sku: string;
  quantity: number;
  lot?: string;
  expires?: ErpDate | null;
  unit_price?: number;
  tax_bps?: number;
}
export interface ErpBid {supplier: string; prices: number[]}
export interface ErpDraft {
  reference: string;
  kind: ErpOrderKind;
  date: ErpDate;
  due: ErpDate;
  warehouse?: string;
  destination?: string;
  partner?: string;
  project?: string;
  center?: string;
  minutes?: number;
  note?: string;
  bids?: ErpBid[];
  lines: ErpOrderLine[];
}
export interface ErpOrderEdit extends ErpRevision {draft: ErpDraft}
export interface ErpOrderHeader extends ErpRevision {own?:boolean; id: ErpUuid; reference: string; kind: ErpOrderKind; status: ErpStatus}
export interface ErpOrderResult extends ErpRevision {id: ErpUuid}
export interface ErpHold {sku:string;lot:string;quantity:number;expires:ErpDate|null}
export interface ErpInspection {pass:boolean;note:string}
export interface ErpCheck extends ErpRevision {inspection:ErpInspection}
export interface ErpFulfillment extends ErpRevision {quantities?:number[]}
/** Quantities follow original order-line order, including zeros. Omit for all remaining units on the invoice. */
export interface ErpReturnInput extends ErpRevision {invoice_id:ErpUuid;date:ErpDate;note:string;quantities?:number[]}
export interface ErpShipment {invoice_id:ErpUuid;quantities:number[]}
export interface ErpReturn extends ErpShipment {credit_id:ErpUuid;date:ErpDate;note:string;gross:number;actor:ErpUuid}
export interface ErpCancellation extends ErpRevision {note:string}
export interface ErpOrder extends ErpOrderResult {
  creator: ErpUuid;
  editor: ErpUuid;
  approver: ErpUuid|null;
  status: ErpStatus;
  draft: Required<ErpDraft> & {lines: Required<ErpOrderLine>[]};
  gross: number;
  currency: string;
  needs_check: boolean;
  inspections: ErpInspection[];
  holds: ErpHold[];
  done: number[];
  cancellation: string|null;
  shipments: ErpShipment[];
  returns: ErpReturn[];
  returned_gross: number;
}
export interface ErpBalance {
  available: number;
  inbound:number;
  demand:number;
  safety:number;
  suggested:number;
  make:boolean;
  release:ErpDate|null;
}
export type ErpRequirements = Record<string,ErpBalance>;
export interface ErpLocation {warehouse:string;sku:string;lot:string}
export interface ErpBin extends ErpLocation {quantity:number;reserved:number;expires:ErpDate|null;available:number}
export interface ErpEvent {seq:number;actor:ErpUuid;occurred_at:string}
export interface ErpMove extends ErpLocation, ErpEvent {
  credit_id?:ErpUuid|null;
  order_id:ErpUuid;
  delta:number;
  hold:number;
  balance:number;
  reserved:number;
}
export interface ErpSummary {open:number;overdue:number;awaiting:number;rejected:number;expiring:number;pending:number}
export interface ErpReceipt {receipt:string}
/** Immutable orders in earlier audit rows predate the returns module. */
export type ErpOrderSnapshot = Omit<ErpOrder, "shipments"|"returns"|"returned_gross"> &
  Partial<Pick<ErpOrder,"shipments"|"returns"|"returned_gross">>;
export type ErpAuditEntry = ErpEvent & {record:string} & (
  {action:"master"|"toggle";snapshot:ErpMaster} |
  {action:"configure";snapshot:ErpSettings} |
  {action:"acknowledge";snapshot:ErpReceipt} |
  {action:"create"|"update"|"approve"|"inspect"|"cancel"|"fulfill"|"return";snapshot:ErpOrderSnapshot}
);
export interface ErpInvoiceLine {description:string;quantity:number;unit_price:number;tax_bps:number;original_line?:number}
export interface ErpInvoice {
  source:"erp";
  external_id:ErpUuid;
  credit_for?:ErpUuid;
  direction:"purchase"|"sale";
  date:ErpDate;
  due:ErpDate;
  counterparty:string;
  currency:string;
  lines:ErpInvoiceLine[];
}
export interface ErpOutboxEntry {own?:boolean; id:ErpUuid;order_id:ErpUuid;invoice:ErpInvoice;receipt:string|null;created_at:string}
export interface ErpPage {limit?:number;offset?:number}
export interface ErpCatalogFilter extends ErpPage {kind?:ErpCatalogKind;search?:string}
export interface ErpOrderFilter extends ErpPage {kind?:ErpOrderKind;status?:ErpStatus;search?:string}
export interface ErpLocationFilter extends ErpPage {warehouse?:string;sku?:string;lot?:string}
export interface ErpPlanningFilter {warehouse:string;through?:ErpDate}
export interface ErpAuditFilter extends ErpPage {search?:string;seq?:number}
export interface ErpInvoiceFilter extends ErpPage {status?:"all";id?:ErpUuid}
export interface ErpHealth {status:"healthy";service:"infera-erp"}
export interface ErpFlowField {name:string;field_type:string;required:boolean;description:string}
export interface ErpFlowEvent {event_name:string;payload_fields:ErpFlowField[]}
export interface ErpFlowMetadata {status:"success";data:{queue:string;events:ErpFlowEvent[]}}
export interface ErpPathParameter {name:string;in:"path";required:true;schema:{type:"string"}}
export interface ErpOperationInfo {
  responses:{"200":{description:string}};
  "x-permissions":string[];
  parameters:ErpPathParameter[];
}
export interface ErpOpenApi {
  openapi:"3.0.3";
  info:{title:string;version:string};
  paths:Record<string,Record<string,ErpOperationInfo>>;
}
