import type { ApiEnvelope, BackendJson, JsonObject, JsonValue, QueryParams, QueryValue } from "@faiber/sdk-core";

/** Generated route contracts. Dynamic payload members remain JSON-safe and are documented with their Rust source type. */
/** Backend response type: raw. */
export type OpenApiResponse = import("./types.js").ErpOpenApi;

/** Backend query type: QueryParams. */
export type AuditQuery = import("./types.js").ErpAuditFilter;
/** Backend response type: api. */
export type AuditResponse = import("./types.js").ErpEnvelope<import("./types.js").ErpAuditEntry[]>;

/** Backend query type: QueryParams. */
export type CatalogQuery = import("./types.js").ErpCatalogFilter;
/** Backend response type: api. */
export type CatalogResponse = import("./types.js").ErpEnvelope<import("./types.js").ErpCatalogEntry[]>;

/** Backend response type: api. */
export type MasterResponse = import("./types.js").ErpEnvelope<import("./types.js").ErpMaster>;

/** Backend request type: Master. */
export type SaveMasterInput = import("./types.js").ErpMasterWrite;
/** Backend response type: api. */
export type SaveMasterResponse = import("./types.js").ErpEnvelope<null>;

/** Backend request type: Rev. */
export type ToggleMasterInput = import("./types.js").ErpRevision;
/** Backend response type: api. */
export type ToggleMasterResponse = import("./types.js").ErpEnvelope<null>;

/** Backend query type: QueryParams. */
export type MovementsQuery = import("./types.js").ErpLocationFilter;
/** Backend response type: api. */
export type MovementsResponse = import("./types.js").ErpEnvelope<import("./types.js").ErpMove[]>;

/** Backend query type: QueryParams. */
export type OrdersQuery = import("./types.js").ErpOrderFilter;
/** Backend response type: api. */
export type OrdersResponse = import("./types.js").ErpEnvelope<import("./types.js").ErpOrderHeader[]>;

/** Backend request type: Draft. */
export type CreateOrderInput = import("./types.js").ErpDraft;
/** Backend response type: api. */
export type CreateOrderResponse = import("./types.js").ErpEnvelope<import("./types.js").ErpOrderResult>;

/** Backend response type: api. */
export type OrderResponse = import("./types.js").ErpEnvelope<import("./types.js").ErpOrder>;

/** Backend request type: Edit. */
export type UpdateOrderInput = import("./types.js").ErpOrderEdit;
/** Backend response type: api. */
export type UpdateOrderResponse = import("./types.js").ErpEnvelope<import("./types.js").ErpOrderResult>;

/** Backend request type: Rev. */
export type ApproveInput = import("./types.js").ErpRevision;
/** Backend response type: api. */
export type ApproveResponse = import("./types.js").ErpEnvelope<import("./types.js").ErpOrderResult>;

/** Backend request type: Cancel. */
export type CancelInput = import("./types.js").ErpCancellation;
/** Backend response type: api. */
export type CancelResponse = import("./types.js").ErpEnvelope<import("./types.js").ErpOrderResult>;

/** Backend request type: Fulfill. */
export type FulfillInput = import("./types.js").ErpFulfillment;
/** Backend response type: api. */
export type FulfillResponse = import("./types.js").ErpEnvelope<import("./types.js").ErpOrderResult>;

/** Backend request type: Check. */
export type InspectInput = import("./types.js").ErpCheck;
/** Backend response type: api. */
export type InspectResponse = import("./types.js").ErpEnvelope<import("./types.js").ErpOrderResult>;

/** Backend request type: ReturnInput. */
export type ReturnGoodsInput = import("./types.js").ErpReturnInput;
/** Backend response type: api. */
export type ReturnGoodsResponse = import("./types.js").ErpEnvelope<import("./types.js").ErpOrderResult>;

/** Backend query type: QueryParams. */
export type OutboxQuery = import("./types.js").ErpInvoiceFilter;
/** Backend response type: api. */
export type OutboxResponse = import("./types.js").ErpEnvelope<import("./types.js").ErpOutboxEntry[]>;

/** Backend request type: Receipt. */
export type AcknowledgeInput = import("./types.js").ErpReceipt;
/** Backend response type: api. */
export type AcknowledgeResponse = import("./types.js").ErpEnvelope<null>;

/** Backend query type: QueryParams. */
export type PlanningQuery = import("./types.js").ErpPlanningFilter;
/** Backend response type: api. */
export type PlanningResponse = import("./types.js").ErpEnvelope<import("./types.js").ErpRequirements>;

/** Backend response type: api. */
export type SessionResponse = import("./types.js").ErpEnvelope<import("./types.js").ErpSession>;

/** Backend request type: Settings. */
export type ConfigureInput = import("./types.js").ErpSettings;
/** Backend response type: api. */
export type ConfigureResponse = import("./types.js").ErpEnvelope<null>;

/** Backend query type: QueryParams. */
export type StockQuery = import("./types.js").ErpLocationFilter;
/** Backend response type: api. */
export type StockResponse = import("./types.js").ErpEnvelope<import("./types.js").ErpBin[]>;

/** Backend response type: api. */
export type SummaryResponse = import("./types.js").ErpEnvelope<import("./types.js").ErpSummary>;

/** Backend response type: api. */
export type FlowResponse = import("./types.js").ErpFlowMetadata;

/** Backend response type: raw. */
export type HealthResponse = import("./types.js").ErpHealth;

/** Backend response type: no-content. */
export type ReadyResponse = "";
