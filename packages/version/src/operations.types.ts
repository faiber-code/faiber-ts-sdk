import type { ApiEnvelope, BackendJson, JsonObject, JsonValue, QueryParams, QueryValue } from "@faiber/sdk-core";

/** Generated route contracts. Dynamic payload members remain JSON-safe and are documented with their Rust source type. */
/** Backend response type: utoipa::openapi::OpenApi. */
export type RouterOpenapiJsonGetResponse = import("./types.js").VersionOpenApiDocument;

/** Backend request type: ApkRelease. */
export type RouterPublishApkPostInput = import("./contracts.types.js").ApkPublishInput;
/** Backend response type: serde_json::Value. */
export type RouterPublishApkPostResponse = import("./contracts.types.js").ApkPublishReceipt;

/** Backend response type: api. */
export type ManagementReleaseGetResponse = Awaited<ReturnType<import("./catalog.js").ReleaseCatalog["release"]>>["data"];

/** Backend request type: ReleaseNotes. */
export interface ManagementNotesPutInput extends JsonObject {
  "request_id": string;
  "description"?: string | null;
  "change_log"?: string | null;
}
/** Backend response type: api. */
export type ManagementNotesPutResponse = Awaited<ReturnType<import("./catalog.js").ReleaseCatalog["setNotes"]>>["data"];

/** Backend request type: SetStatus. */
export interface ManagementReleaseStatusPatchInput extends JsonObject {
  "request_id": string;
  "active": boolean;
}
/** Backend response type: api. */
export type ManagementReleaseStatusPatchResponse = Awaited<ReturnType<import("./catalog.js").ReleaseCatalog["setReleaseActive"]>>["data"];

/** Backend request type: Search. */
export interface ManagementReleasesPostInput extends JsonObject {
  "q"?: string | null;
  "active"?: boolean | null;
  "page": number;
  "page_size": number;
  "service_id"?: string | null;
  "channel"?: string | null;
  "from"?: string | null;
  "until"?: string | null;
}
/** Backend response type: api. */
export type ManagementReleasesPostResponse = Awaited<ReturnType<import("./catalog.js").ReleaseCatalog["releases"]>>["data"];

/** Backend response type: api. */
export type ManagementServiceGetResponse = Awaited<ReturnType<import("./catalog.js").ReleaseCatalog["service"]>>["data"];

/** Backend request type: ServiceTitle. */
export interface ManagementTitlePutInput extends JsonObject {
  "request_id": string;
  "title": string;
}
/** Backend response type: api. */
export type ManagementTitlePutResponse = Awaited<ReturnType<import("./catalog.js").ReleaseCatalog["setTitle"]>>["data"];

/** Backend request type: SetStatus. */
export interface ManagementServiceStatusPatchInput extends JsonObject {
  "request_id": string;
  "active": boolean;
}
/** Backend response type: api. */
export type ManagementServiceStatusPatchResponse = Awaited<ReturnType<import("./catalog.js").ReleaseCatalog["setServiceActive"]>>["data"];

/** Backend request type: Search. */
export interface ManagementServicesPostInput extends JsonObject {
  "q"?: string | null;
  "active"?: boolean | null;
  "page": number;
  "page_size": number;
  "service_id"?: string | null;
  "channel"?: string | null;
  "from"?: string | null;
  "until"?: string | null;
}
/** Backend response type: api. */
export type ManagementServicesPostResponse = Awaited<ReturnType<import("./catalog.js").ReleaseCatalog["services"]>>["data"];

/** Backend response type: ServiceListResponse. */
export type ServiceServicesIndexGetResponse = import("./types.js").ServicesResponse;

/** Backend response type: ServiceSingleResponse. */
export type ServiceServiceShowGetResponse = import("./types.js").ServiceResponse;

/** Backend response type: ServiceAllSingleResponse. */
export type ServiceServiceShowAllGetResponse = import("./types.js").ServiceVersionsResponse;

/** Backend query type: Range. */
export interface ManagementReportGetQuery extends QueryParams {
  "edges": string;
}
/** Backend response type: Value. */
export type ManagementReportGetResponse = Awaited<ReturnType<import("./index.js").VersionApi["activity"]>>["data"];

/** Backend response type: VersionSingleResponse. */
export type VersionVersionShowGetResponse = import("./types.js").VersionResponse;

/** Backend response type: HealthResponse. */
export type RouterStatusRouteGetResponse = import("./types.js").HealthResponse;
