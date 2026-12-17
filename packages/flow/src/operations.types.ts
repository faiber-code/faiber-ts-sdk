import type { ApiEnvelope, BackendJson, JsonObject, JsonValue, QueryParams, QueryValue } from "@faiber/sdk-core";

/** Generated route contracts. Dynamic payload members remain JSON-safe and are documented with their Rust source type. */
/** Backend response type: HealthResponse. */
export type RouterStatusRouteGetResponse = import("./types.js").FlowHealthResponse;

/** Backend response type: Vec<crate::catalog::methods::CatalogActionView>. */
export type CatalogActionsGetResponse = import("./types.js").ActionCatalogResponse;

/** Backend response type: serde_json::Value. */
export type CatalogSyncPostResponse = import("./types.js").CatalogSyncResponse;

/** Backend response type: Vec<crate::catalog::methods::CatalogTriggerView>. */
export type CatalogTriggersGetResponse = import("./types.js").TriggerCatalogResponse;

/** Backend request type: serde_json::Value. */
export type EventEmitPostInput = import("./types.js").EmitFlowEventInput;
/** Backend response type: serde_json::Value. */
export type EventEmitPostResponse = import("./types.js").EmitFlowEventResponse;

/** Backend response type: Vec<FlowResponse>. */
export type FlowIndexGetResponse = import("./types.js").FlowListResponse;

/** Backend request type: CreateFlowRequest. */
export type FlowStorePostInput = import("./types.js").CreateFlowInput;
/** Backend response type: FlowResponse. */
export type FlowStorePostResponse = import("./types.js").FlowResponse;

/** Backend response type: serde_json::Value. */
export type FlowDestroyDeleteResponse = import("./types.js").FlowDeleteResponse;

/** Backend response type: FlowResponse. */
export type FlowShowGetResponse = import("./types.js").FlowResponse;

/** Backend request type: UpdateFlowRequest. */
export type FlowUpdatePutInput = import("./types.js").UpdateFlowInput;
/** Backend response type: FlowResponse. */
export type FlowUpdatePutResponse = import("./types.js").FlowResponse;

/** Backend response type: serde_json::Value. */
export type FlowValidatePostResponse = import("./types.js").FlowValidationResponse;

/** Backend request type: ImportFlowsRequest. */
export type FlowImportPostInput = import("./types.js").ImportFlowsInput;
/** Backend response type: ImportFlowsResponse. */
export type FlowImportPostResponse = import("./types.js").ImportFlowsResponse;

/** Backend response type: infera_flow_sdk::FlowIntegrationResponse. */
export type RouterIntegrationFlowGetResponse = import("./types.js").FlowIntegrationResponse;

/** Backend response type: api. */
export type OperationsCatalogGetResponse = Awaited<ReturnType<import("./automations.js").AutomationApi["catalog"]>>["data"];

/** Backend request type: Save. */
export type OperationsCreatePostInputPlanWhen = "success" | "failure" | "always";
export interface OperationsCreatePostInputPlan extends JsonObject {
  "trigger_key": string;
  "when": OperationsCreatePostInputPlanWhen;
  "push_template_id"?: number | null;
  "club_action"?: string | null;
}
export interface OperationsCreatePostInput extends JsonObject {
  "request_id": string;
  "name": string;
  "plan": OperationsCreatePostInputPlan;
}
/** Backend response type: api. */
export type OperationsCreatePostResponse = Awaited<ReturnType<import("./automations.js").AutomationApi["create"]>>["data"];

/** Backend request type: Removal. */
export interface OperationsRemoveDeleteInput extends JsonObject {
  "request_id": string;
}
/** Backend response type: api. */
export type OperationsRemoveDeleteResponse = Awaited<ReturnType<import("./automations.js").AutomationApi["remove"]>>["data"];

/** Backend response type: api. */
export type OperationsDetailGetResponse = Awaited<ReturnType<import("./automations.js").AutomationApi["detail"]>>["data"];

/** Backend request type: Save. */
export type OperationsEditPutInputPlanWhen = "success" | "failure" | "always";
export interface OperationsEditPutInputPlan extends JsonObject {
  "trigger_key": string;
  "when": OperationsEditPutInputPlanWhen;
  "push_template_id"?: number | null;
  "club_action"?: string | null;
}
export interface OperationsEditPutInput extends JsonObject {
  "request_id": string;
  "name": string;
  "plan": OperationsEditPutInputPlan;
}
/** Backend response type: api. */
export type OperationsEditPutResponse = Awaited<ReturnType<import("./automations.js").AutomationApi["edit"]>>["data"];

/** Backend request type: Switch. */
export interface OperationsStatusPatchInput extends JsonObject {
  "request_id": string;
  "enabled": boolean;
}
/** Backend response type: api. */
export type OperationsStatusPatchResponse = Awaited<ReturnType<import("./automations.js").AutomationApi["setEnabled"]>>["data"];

/** Backend request type: Filters. */
export interface OperationsSearchPostInput extends JsonObject {
  "q"?: string | null;
  "page"?: number | null;
  "page_size"?: number | null;
  "enabled"?: boolean | null;
}
/** Backend response type: api. */
export type OperationsSearchPostResponse = Awaited<ReturnType<import("./automations.js").AutomationApi["search"]>>["data"];

/** Backend query type: RunFilters. */
export interface OperationsRunsGetQuery extends QueryParams {
  "flow_id"?: string | null;
  "before"?: string | null;
  "status"?: string | null;
  "limit"?: number | null;
  "from"?: string | null;
  "until"?: string | null;
}
/** Backend response type: api. */
export type OperationsRunsGetResponse = Awaited<ReturnType<import("./automations.js").AutomationApi["history"]>>["data"];

/** Backend response type: api. */
export type OperationsRunGetResponse = Awaited<ReturnType<import("./automations.js").AutomationApi["run"]>>["data"];

/** Backend query type: RegistryQuery. */
export type RegistryActiveTriggersGetQuery = import("./types.js").ActiveTriggersQuery;
/** Backend response type: ActiveTriggersResponse. */
export type RegistryActiveTriggersGetResponse = import("./types.js").ActiveTriggersResponse;

/** Backend query type: RunsQuery. */
export type RunIndexGetQuery = import("./types.js").FlowRunsQuery;
/** Backend response type: Vec<crate::run::methods::FlowRunView>. */
export type RunIndexGetResponse = import("./types.js").FlowRunListResponse;

/** Backend response type: crate::run::methods::FlowRunDetailView. */
export type RunShowGetResponse = import("./types.js").FlowRunResponse;

/** Backend query type: Range. */
export interface RouterReportGetQuery extends QueryParams {
  "edges": string;
}
/** Backend response type: Value. */
export type RouterReportGetResponse = Awaited<ReturnType<import("./index.js").FlowApi["activity"]>>["data"];

/** Backend response type: HealthResponse. */
export type RouterStatusRouteGetHealthResponse = import("./types.js").FlowHealthResponse;

/** Backend response type: HealthResponse. */
export type RouterStatusRouteGetUpResponse = import("./types.js").FlowHealthResponse;
