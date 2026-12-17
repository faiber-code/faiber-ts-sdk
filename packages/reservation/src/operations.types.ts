import type { ApiEnvelope, BackendJson, JsonObject, JsonValue, QueryParams, QueryValue } from "@faiber/sdk-core";

/** Generated route contracts. Dynamic payload members remain JSON-safe and are documented with their Rust source type. */
/** Backend response type: serde_json::Value. */
export type RouterHealthGetResponse = import("./contracts.types.js").ReservationProcessHealthResponse;

/** Backend response type: utoipa::openapi::OpenApi. */
export type RouterOpenapiJsonGetResponse = import("@faiber/sdk-core").ServiceOpenApiDocument;

/** Backend query type: Filters. */
export interface DeskIndexGetQuery extends QueryParams {
  "service_id"?: number | null;
  "provider_id"?: number | null;
  "user_id"?: string | null;
  "status"?: string | null;
  "search"?: string | null;
  "from"?: QueryValue | null;
  "before"?: QueryValue | null;
  "basis"?: string | null;
  "descending"?: boolean | null;
  "page"?: number | null;
  "size"?: number | null;
  "summary"?: boolean | null;
}
/** Backend response type: raw-response. */
export type DeskIndexGetResponse = Awaited<ReturnType<import("./desk.js").BookingDesk["list"]>>["data"];

/** Backend request type: New. */
export interface DeskCreatePostApiV1BookingDeskInput extends JsonObject {
  "request_id": string;
  "user_id": string;
  "time_slot_id": number;
  "notes"?: string | null;
}
/** Backend response type: raw-response. */
export type DeskCreatePostApiV1BookingDeskResponse = Awaited<ReturnType<import("./desk.js").BookingDesk["create"]>>["data"];

/** Backend response type: raw-response. */
export type DeskDetailGetApiV1BookingDeskIdResponse = Awaited<ReturnType<import("./desk.js").BookingDesk["detail"]>>["data"];

/** Backend request type: Edit. */
export interface DeskUpdatePatchInput extends JsonObject {
  "request_id": string;
  "status"?: string | null;
  "notes"?: string | null;
}
/** Backend response type: raw-response. */
export type DeskUpdatePatchResponse = Awaited<ReturnType<import("./desk.js").BookingDesk["revise"]>>["data"];

/** Backend query type: Slots. */
export interface DeskAlternativesGetQuery extends QueryParams {
  "service_id": number;
  "provider_id"?: number | null;
  "from": QueryValue;
  "before": QueryValue;
  "page"?: number | null;
  "size"?: number | null;
}
/** Backend response type: raw-response. */
export type DeskAlternativesGetResponse = Awaited<ReturnType<import("./desk.js").BookingDesk["alternatives"]>>["data"];

/** Backend request type: Cancel. */
export interface DeskCancelPostInput extends JsonObject {
  "request_id": string;
}
/** Backend response type: raw-response. */
export type DeskCancelPostResponse = Awaited<ReturnType<import("./desk.js").BookingDesk["cancel"]>>["data"];

/** Backend request type: Move. */
export interface DeskMoveToPostInput extends JsonObject {
  "request_id": string;
  "time_slot_id": number;
  "slot_revision": string;
}
/** Backend response type: raw-response. */
export type DeskMoveToPostResponse = Awaited<ReturnType<import("./desk.js").BookingDesk["move"]>>["data"];

/** Backend query type: Week. */
export interface DeskWeekGetQuery extends QueryParams {
  "edges": string;
  "provider_id"?: number | null;
  "service_id"?: number | null;
  "day"?: number | null;
  "page"?: number | null;
  "size"?: number | null;
}
/** Backend response type: raw-response. */
export type DeskWeekGetResponse = Awaited<ReturnType<import("./desk.js").BookingDesk["availability"]>>["data"];

/** Backend response type: raw-response. */
export type DeskRemoveDeleteResponse = Awaited<ReturnType<import("./desk.js").BookingDesk["withdrawOpening"]>>["data"];

/** Backend response type: raw-response. */
export type DeskDetailGetApiV1BookingDeskAvailabilityIdResponse = Awaited<ReturnType<import("./desk.js").BookingDesk["opening"]>>["data"];

/** Backend request type: MoveTime. */
export interface DeskMoveToPatchInput extends JsonObject {
  "starts_at": BackendJson<"Time">;
}
/** Backend response type: raw-response. */
export type DeskMoveToPatchResponse = Awaited<ReturnType<import("./desk.js").BookingDesk["moveOpening"]>>["data"];

/** Backend query type: Catalog. */
export interface DeskCatalogGetQuery extends QueryParams {
  "kind": string;
  "service_id"?: number | null;
  "search"?: string | null;
  "active"?: boolean | null;
  "page"?: number | null;
  "size"?: number | null;
}
/** Backend response type: raw-response. */
export type DeskCatalogGetResponse = Awaited<ReturnType<import("./desk.js").BookingDesk["catalog"]>>["data"];

/** Backend query type: Filter. */
export interface DeskListGetQuery extends QueryParams {
  "page"?: number | null;
  "size"?: number | null;
  "search"?: string | null;
  "active"?: boolean | null;
}
/** Backend response type: raw-response. */
export type DeskListGetResponse = Awaited<ReturnType<import("./desk.js").BookingDesk["directory"]>>["data"];

/** Backend request type: Save. */
export interface DeskCreatePostApiV1BookingDeskDirectoryKindInputRecordProviderPayloadValue0 extends JsonObject {
  "name": string;
  "user_id"?: string | null;
  "capacity": number;
  "bio"?: string | null;
  "avatar_url"?: string | null;
  "is_active": boolean;
}
export interface DeskCreatePostApiV1BookingDeskDirectoryKindInputRecordServicePayloadValue0 extends JsonObject {
  "name": string;
  "duration_minutes": number;
  "buffer_minutes": number;
  "description"?: string | null;
  "image_url"?: string | null;
  "is_active": boolean;
}
export type DeskCreatePostApiV1BookingDeskDirectoryKindInputRecord = DeskCreatePostApiV1BookingDeskDirectoryKindInputRecordProviderPayloadValue0 | DeskCreatePostApiV1BookingDeskDirectoryKindInputRecordServicePayloadValue0;
export interface DeskCreatePostApiV1BookingDeskDirectoryKindInput extends JsonObject {
  "request_id": string;
  "record": DeskCreatePostApiV1BookingDeskDirectoryKindInputRecord;
}
/** Backend response type: raw-response. */
export type DeskCreatePostApiV1BookingDeskDirectoryKindResponse = Awaited<ReturnType<import("./desk.js").BookingDesk["add"]>>["data"];

/** Backend response type: raw-response. */
export type DeskShowGetApiV1BookingDeskDirectoryKindIdResponse = Awaited<ReturnType<import("./desk.js").BookingDesk["entry"]>>["data"];

/** Backend request type: Toggle. */
export interface DeskTogglePatchInput extends JsonObject {
  "request_id": string;
  "is_active": boolean;
}
/** Backend response type: raw-response. */
export type DeskTogglePatchResponse = Awaited<ReturnType<import("./desk.js").BookingDesk["toggle"]>>["data"];

/** Backend request type: Save. */
export interface DeskReplacePutApiV1BookingDeskDirectoryKindIdInputRecordProviderPayloadValue0 extends JsonObject {
  "name": string;
  "user_id"?: string | null;
  "capacity": number;
  "bio"?: string | null;
  "avatar_url"?: string | null;
  "is_active": boolean;
}
export interface DeskReplacePutApiV1BookingDeskDirectoryKindIdInputRecordServicePayloadValue0 extends JsonObject {
  "name": string;
  "duration_minutes": number;
  "buffer_minutes": number;
  "description"?: string | null;
  "image_url"?: string | null;
  "is_active": boolean;
}
export type DeskReplacePutApiV1BookingDeskDirectoryKindIdInputRecord = DeskReplacePutApiV1BookingDeskDirectoryKindIdInputRecordProviderPayloadValue0 | DeskReplacePutApiV1BookingDeskDirectoryKindIdInputRecordServicePayloadValue0;
export interface DeskReplacePutApiV1BookingDeskDirectoryKindIdInput extends JsonObject {
  "request_id": string;
  "record": DeskReplacePutApiV1BookingDeskDirectoryKindIdInputRecord;
}
/** Backend response type: raw-response. */
export type DeskReplacePutApiV1BookingDeskDirectoryKindIdResponse = Awaited<ReturnType<import("./desk.js").BookingDesk["replace"]>>["data"];

/** Backend request type: Remove. */
export interface DeskRemovePostInput extends JsonObject {
  "request_id": string;
}
/** Backend response type: raw-response. */
export type DeskRemovePostResponse = Awaited<ReturnType<import("./desk.js").BookingDesk["remove"]>>["data"];

/** Backend response type: raw-response. */
export type DeskShowGetApiV1BookingDeskPlanningProviderResponse = Awaited<ReturnType<import("./desk.js").BookingDesk["planning"]>>["data"];

/** Backend request type: Settings. */
export interface DeskReplacePutApiV1BookingDeskPlanningProviderInputSchedules extends JsonObject {
  "day_of_week": string;
  "start_time": string;
  "end_time": string;
  "is_active"?: boolean | null;
}
export interface DeskReplacePutApiV1BookingDeskPlanningProviderInput extends JsonObject {
  "request_id": string;
  "schedules": DeskReplacePutApiV1BookingDeskPlanningProviderInputSchedules[];
}
/** Backend response type: raw-response. */
export type DeskReplacePutApiV1BookingDeskPlanningProviderResponse = Awaited<ReturnType<import("./desk.js").BookingDesk["hours"]>>["data"];

/** Backend request type: Dates. */
export interface DeskGeneratePostInput extends JsonObject {
  "request_id": string;
  "service_id": number;
  "from_date": string;
  "to_date": string;
}
/** Backend response type: raw-response. */
export type DeskGeneratePostResponse = Awaited<ReturnType<import("./desk.js").BookingDesk["generate"]>>["data"];

/** Backend request type: Link. */
export interface DeskLinkPostInput extends JsonObject {
  "request_id": string;
  "service_id": number;
  "name": string;
}
/** Backend response type: raw-response. */
export type DeskLinkPostResponse = Awaited<ReturnType<import("./desk.js").BookingDesk["link"]>>["data"];

/** Backend request type: Dates. */
export interface DeskPreviewPostInput extends JsonObject {
  "request_id": string;
  "service_id": number;
  "from_date": string;
  "to_date": string;
}
/** Backend response type: raw-response. */
export type DeskPreviewPostResponse = Awaited<ReturnType<import("./desk.js").BookingDesk["preview"]>>["data"];

/** Backend request type: Link. */
export interface DeskUnlinkPostInput extends JsonObject {
  "request_id": string;
  "service_id": number;
  "name": string;
}
/** Backend response type: raw-response. */
export type DeskUnlinkPostResponse = Awaited<ReturnType<import("./desk.js").BookingDesk["unlink"]>>["data"];

/** Backend request type: Filters. */
export interface DeskSearchPostInput extends JsonObject {
  "service_id"?: number | null;
  "provider_id"?: number | null;
  "user_id"?: string | null;
  "status"?: string | null;
  "search"?: string | null;
  "from"?: BackendJson<"Time"> | null;
  "before"?: BackendJson<"Time"> | null;
  "basis"?: string | null;
  "descending"?: boolean | null;
  "page"?: number | null;
  "size"?: number | null;
  "summary"?: boolean | null;
}
/** Backend response type: raw-response. */
export type DeskSearchPostResponse = Awaited<ReturnType<import("./desk.js").BookingDesk["search"]>>["data"];

/** Backend query type: Slots. */
export interface DeskSlotsGetQuery extends QueryParams {
  "service_id": number;
  "provider_id"?: number | null;
  "from": QueryValue;
  "before": QueryValue;
  "page"?: number | null;
  "size"?: number | null;
}
/** Backend response type: raw-response. */
export type DeskSlotsGetResponse = Awaited<ReturnType<import("./desk.js").BookingDesk["slots"]>>["data"];

/** Backend query type: Report. */
export interface DeskStatisticsGetQuery extends QueryParams {
  "edges": string;
  "basis"?: string | null;
  "provider_id"?: number | null;
  "service_id"?: number | null;
}
/** Backend response type: raw-response. */
export type DeskStatisticsGetResponse = Awaited<ReturnType<import("./desk.js").BookingDesk["statistics"]>>["data"];

/** Backend response type: infera_flow_sdk::FlowIntegrationResponse. */
export type IntegrationFlowIntegrationShowGetResponse = import("./contracts.types.js").ReservationFlowIntegrationResponse;

/** Backend query type: PaginationQuery. */
export interface ProviderIndexGetQuery extends QueryParams {
  "page[number]"?: number | null;
  "page[size]"?: number | null;
}
/** Backend response type: crate::models::PagedResult<ProviderResponse>. */
export interface ProviderIndexGetResponseItem extends JsonObject {
  "id": number;
  "user_id": string | null;
  "name": string;
  "bio": string | null;
  "avatar_url": string | null;
  "is_active": boolean;
  "capacity": number;
  "created_at": string;
}
export interface ProviderIndexGetResponsePageMeta extends JsonObject {
  "page": number;
  "page_size": number;
  "total_items": number;
  "total_pages": number;
}
export interface ProviderIndexGetResponseData extends JsonObject {
  "data": ProviderIndexGetResponseItem[];
  "meta": ProviderIndexGetResponsePageMeta;
}
export interface ProviderIndexGetResponse extends ApiEnvelope<ProviderIndexGetResponseData> {
}

/** Backend request type: CreateProviderRequest. */
export interface ProviderStorePostInput extends JsonObject {
  "user_id"?: string | null;
  "name": string;
  "bio"?: string | null;
  "avatar_url"?: string | null;
  "is_active"?: boolean | null;
  "capacity"?: number | null;
}
/** Backend response type: ProviderResponse. */
export interface ProviderStorePostResponseData extends JsonObject {
  "id": number;
  "user_id": string | null;
  "name": string;
  "bio": string | null;
  "avatar_url": string | null;
  "is_active": boolean;
  "capacity": number;
  "created_at": string;
}
export interface ProviderStorePostResponse extends ApiEnvelope<ProviderStorePostResponseData> {
}

/** Backend response type: (). */
export type ProviderDestroyDeleteResponse = import("./contracts.types.js").ReservationMutationReceipt;

/** Backend response type: ProviderResponse. */
export interface ProviderShowGetResponseData extends JsonObject {
  "id": number;
  "user_id": string | null;
  "name": string;
  "bio": string | null;
  "avatar_url": string | null;
  "is_active": boolean;
  "capacity": number;
  "created_at": string;
}
export interface ProviderShowGetResponse extends ApiEnvelope<ProviderShowGetResponseData> {
}

/** Backend request type: UpdateProviderRequest. */
export interface ProviderUpdatePatchInput extends JsonObject {
  "user_id"?: string | null;
  "name"?: string | null;
  "bio"?: string | null;
  "avatar_url"?: string | null;
  "is_active"?: boolean | null;
  "capacity"?: number | null;
}
/** Backend response type: ProviderResponse. */
export interface ProviderUpdatePatchResponseData extends JsonObject {
  "id": number;
  "user_id": string | null;
  "name": string;
  "bio": string | null;
  "avatar_url": string | null;
  "is_active": boolean;
  "capacity": number;
  "created_at": string;
}
export interface ProviderUpdatePatchResponse extends ApiEnvelope<ProviderUpdatePatchResponseData> {
}

/** Backend query type: PaginationQuery. */
export interface ProviderCapacityReportGetQuery extends QueryParams {
  "page[number]"?: number | null;
  "page[size]"?: number | null;
}
/** Backend response type: super::capacity::CapacityReport. */
export interface ProviderCapacityReportGetResponseDataConflicts extends JsonObject {
  "starts_at": string;
  "ends_at": string;
  "occupied": number;
}
export interface ProviderCapacityReportGetResponseData extends JsonObject {
  "provider_id": number;
  "capacity": number;
  "peak_current_future": number;
  "observed_at": string;
  "conflicts": ProviderCapacityReportGetResponseDataConflicts[];
  "conflict_count": number;
  "has_more": boolean;
}
export interface ProviderCapacityReportGetResponse extends ApiEnvelope<ProviderCapacityReportGetResponseData> {
}

/** Backend response type: Vec<ServiceResponse>. */
export interface ProviderListServicesGetResponseItem extends JsonObject {
  "id": number;
  "name": string;
  "description": string | null;
  "image_url": string | null;
  "duration_minutes": number;
  "buffer_minutes": number;
  "is_active": boolean;
  "created_at": string;
}
export interface ProviderListServicesGetResponse extends ApiEnvelope<ProviderListServicesGetResponseItem[]> {
}

/** Backend request type: AssignServiceRequest. */
export interface ProviderAssignServicePostInput extends JsonObject {
  "service_id": number;
}
/** Backend response type: (). */
export type ProviderAssignServicePostResponse = import("./contracts.types.js").ReservationMutationReceipt;

/** Backend response type: (). */
export type ProviderRemoveServiceDeleteResponse = import("./contracts.types.js").ReservationMutationReceipt;

/** Backend response type: Vec<WorkScheduleResponse>. */
export interface WorkScheduleIndexGetResponseItem extends JsonObject {
  "id": number;
  "provider_id": number;
  "day_of_week": string;
  "start_time": string;
  "end_time": string;
  "is_active": boolean;
}
export interface WorkScheduleIndexGetResponse extends ApiEnvelope<WorkScheduleIndexGetResponseItem[]> {
}

/** Backend request type: UpsertScheduleRequest. */
export interface WorkScheduleUpsertPutInputSchedules extends JsonObject {
  "day_of_week": string;
  "start_time": string;
  "end_time": string;
  "is_active"?: boolean | null;
}
export interface WorkScheduleUpsertPutInput extends JsonObject {
  "schedules": WorkScheduleUpsertPutInputSchedules[];
}
/** Backend response type: Vec<WorkScheduleResponse>. */
export interface WorkScheduleUpsertPutResponseItem extends JsonObject {
  "id": number;
  "provider_id": number;
  "day_of_week": string;
  "start_time": string;
  "end_time": string;
  "is_active": boolean;
}
export interface WorkScheduleUpsertPutResponse extends ApiEnvelope<WorkScheduleUpsertPutResponseItem[]> {
}

/** Backend query type: ReservationListQuery. */
export interface ReservationIndexGetQuery extends QueryParams {
  "user_id"?: string | null;
  "provider_id"?: number | null;
  "service_id"?: number | null;
  "status"?: string | null;
  "starts_from"?: string | null;
  "starts_before"?: string | null;
  "page[number]"?: number | null;
  "page[size]"?: number | null;
}
/** Backend response type: PagedResult<ReservationResponse>. */
export interface ReservationIndexGetResponseItem extends JsonObject {
  "id": number;
  "time_slot_id": number;
  "provider_id": number;
  "service_id": number;
  "user_id": string;
  "status": string;
  "notes": string | null;
  "starts_at": string | null;
  "ends_at": string | null;
  "created_at": string;
}
export interface ReservationIndexGetResponsePageMeta extends JsonObject {
  "page": number;
  "page_size": number;
  "total_items": number;
  "total_pages": number;
}
export interface ReservationIndexGetResponseData extends JsonObject {
  "data": ReservationIndexGetResponseItem[];
  "meta": ReservationIndexGetResponsePageMeta;
}
export interface ReservationIndexGetResponse extends ApiEnvelope<ReservationIndexGetResponseData> {
}

/** Backend request type: CreateReservationRequest. */
export interface ReservationStorePostInput extends JsonObject {
  "time_slot_id": number;
  "user_id": string;
  "notes"?: string | null;
}
/** Backend response type: ReservationResponse. */
export interface ReservationStorePostResponseData extends JsonObject {
  "id": number;
  "time_slot_id": number;
  "provider_id": number;
  "service_id": number;
  "user_id": string;
  "status": string;
  "notes": string | null;
  "starts_at": string | null;
  "ends_at": string | null;
  "created_at": string;
}
export interface ReservationStorePostResponse extends ApiEnvelope<ReservationStorePostResponseData> {
}

/** Backend response type: (). */
export type ReservationCancelDeleteResponse = import("./contracts.types.js").ReservationMutationReceipt;

/** Backend response type: ReservationResponse. */
export interface ReservationShowGetResponseData extends JsonObject {
  "id": number;
  "time_slot_id": number;
  "provider_id": number;
  "service_id": number;
  "user_id": string;
  "status": string;
  "notes": string | null;
  "starts_at": string | null;
  "ends_at": string | null;
  "created_at": string;
}
export interface ReservationShowGetResponse extends ApiEnvelope<ReservationShowGetResponseData> {
}

/** Backend request type: UpdateReservationRequest. */
export interface ReservationUpdatePatchInput extends JsonObject {
  "status"?: string | null;
  "notes"?: string | null;
}
/** Backend response type: ReservationResponse. */
export interface ReservationUpdatePatchResponseData extends JsonObject {
  "id": number;
  "time_slot_id": number;
  "provider_id": number;
  "service_id": number;
  "user_id": string;
  "status": string;
  "notes": string | null;
  "starts_at": string | null;
  "ends_at": string | null;
  "created_at": string;
}
export interface ReservationUpdatePatchResponse extends ApiEnvelope<ReservationUpdatePatchResponseData> {
}

/** Backend query type: PaginationQuery. */
export interface ReservationServiceIndexGetQuery extends QueryParams {
  "page[number]"?: number | null;
  "page[size]"?: number | null;
}
/** Backend response type: crate::models::PagedResult<ServiceResponse>. */
export interface ReservationServiceIndexGetResponseItem extends JsonObject {
  "id": number;
  "name": string;
  "description": string | null;
  "image_url": string | null;
  "duration_minutes": number;
  "buffer_minutes": number;
  "is_active": boolean;
  "created_at": string;
}
export interface ReservationServiceIndexGetResponsePageMeta extends JsonObject {
  "page": number;
  "page_size": number;
  "total_items": number;
  "total_pages": number;
}
export interface ReservationServiceIndexGetResponseData extends JsonObject {
  "data": ReservationServiceIndexGetResponseItem[];
  "meta": ReservationServiceIndexGetResponsePageMeta;
}
export interface ReservationServiceIndexGetResponse extends ApiEnvelope<ReservationServiceIndexGetResponseData> {
}

/** Backend request type: CreateServiceRequest. */
export interface ReservationServiceStorePostInput extends JsonObject {
  "name": string;
  "description"?: string | null;
  "image_url"?: string | null;
  "duration_minutes": number;
  "buffer_minutes"?: number | null;
  "is_active"?: boolean | null;
}
/** Backend response type: ServiceResponse. */
export interface ReservationServiceStorePostResponseData extends JsonObject {
  "id": number;
  "name": string;
  "description": string | null;
  "image_url": string | null;
  "duration_minutes": number;
  "buffer_minutes": number;
  "is_active": boolean;
  "created_at": string;
}
export interface ReservationServiceStorePostResponse extends ApiEnvelope<ReservationServiceStorePostResponseData> {
}

/** Backend response type: (). */
export type ReservationServiceDestroyDeleteResponse = import("./contracts.types.js").ReservationMutationReceipt;

/** Backend response type: ServiceResponse. */
export interface ReservationServiceShowGetResponseData extends JsonObject {
  "id": number;
  "name": string;
  "description": string | null;
  "image_url": string | null;
  "duration_minutes": number;
  "buffer_minutes": number;
  "is_active": boolean;
  "created_at": string;
}
export interface ReservationServiceShowGetResponse extends ApiEnvelope<ReservationServiceShowGetResponseData> {
}

/** Backend request type: UpdateServiceRequest. */
export interface ReservationServiceUpdatePatchInput extends JsonObject {
  "name"?: string | null;
  "description"?: string | null;
  "image_url"?: string | null;
  "duration_minutes"?: number | null;
  "buffer_minutes"?: number | null;
  "is_active"?: boolean | null;
}
/** Backend response type: ServiceResponse. */
export interface ReservationServiceUpdatePatchResponseData extends JsonObject {
  "id": number;
  "name": string;
  "description": string | null;
  "image_url": string | null;
  "duration_minutes": number;
  "buffer_minutes": number;
  "is_active": boolean;
  "created_at": string;
}
export interface ReservationServiceUpdatePatchResponse extends ApiEnvelope<ReservationServiceUpdatePatchResponseData> {
}

/** Backend request type: GenerateSlotsRequest. */
export interface TimeSlotGeneratePostInput extends JsonObject {
  "provider_id": number;
  "service_id": number;
  "from_date": string;
  "to_date": string;
}
/** Backend response type: usize. */
export interface TimeSlotGeneratePostResponse extends ApiEnvelope<number> {
}

/** Backend response type: (). */
export type TimeSlotDestroyDeleteResponse = import("./contracts.types.js").ReservationMutationReceipt;

/** Backend response type: TimeSlotResponse. */
export interface TimeSlotShowGetResponseData extends JsonObject {
  "id": number;
  "provider_id": number;
  "service_id": number;
  "starts_at": string;
  "ends_at": string;
  "is_reserved": boolean;
  "reserved_by_user_id": string | null;
}
export interface TimeSlotShowGetResponse extends ApiEnvelope<TimeSlotShowGetResponseData> {
}

/** Backend request type: UpdateTimeSlotRequest. */
export interface TimeSlotUpdatePatchInput extends JsonObject {
  "provider_id"?: number | null;
  "service_id"?: number | null;
  "starts_at"?: string | null;
  "ends_at"?: string | null;
  "is_reserved"?: boolean | null;
}
/** Backend response type: TimeSlotResponse. */
export interface TimeSlotUpdatePatchResponseData extends JsonObject {
  "id": number;
  "provider_id": number;
  "service_id": number;
  "starts_at": string;
  "ends_at": string;
  "is_reserved": boolean;
  "reserved_by_user_id": string | null;
}
export interface TimeSlotUpdatePatchResponse extends ApiEnvelope<TimeSlotUpdatePatchResponseData> {
}

/** Backend query type: AvailableSlotsQuery. */
export interface TimeSlotAvailableGetQuery extends QueryParams {
  "service_id"?: number | null;
  "provider_id"?: number | null;
  "date"?: string | null;
}
/** Backend response type: Vec<TimeSlotResponse>. */
export interface TimeSlotAvailableGetResponseItem extends JsonObject {
  "id": number;
  "provider_id": number;
  "service_id": number;
  "starts_at": string;
  "ends_at": string;
  "is_reserved": boolean;
  "reserved_by_user_id": string | null;
}
export interface TimeSlotAvailableGetResponse extends ApiEnvelope<TimeSlotAvailableGetResponseItem[]> {
}

/** Backend response type: serde_json::Value. */
export type RouterHealthGetHealthResponse = import("./contracts.types.js").ReservationProcessHealthResponse;
