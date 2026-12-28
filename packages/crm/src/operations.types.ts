import type { ApiEnvelope, BackendJson, JsonObject, JsonValue, QueryParams, QueryValue } from "@faiber/sdk-core";

/** Generated route contracts. Dynamic payload members remain JSON-safe and are documented with their Rust source type. */
/** Backend response type: api. */
export type RouterStatusRouteGetResponse = import("./types.js").CrmHealthResponse;

/** Backend response type: api. */
export type RouterApiNotFoundAnyResponse = import("./types.js").CrmApiFallbackResponse;

/** Backend response type: api. */
export type RouterApiPathNotFoundAnyResponse = import("./types.js").CrmApiFallbackResponse;

/** Backend response type: raw-response. */
export type ApiCatalogueGetResponse = Awaited<ReturnType<import("./acquisition.js").CrmAcquisition["catalogue"]>>["data"];

/** Backend request type: Input. */
export type ApiCreatePostApiV1AcquisitionInput = import("./acquisition.js").AcquisitionInput;
/** Backend response type: raw-response. */
export type ApiCreatePostApiV1AcquisitionResponse = Awaited<ReturnType<import("./acquisition.js").CrmAcquisition["create"]>>["data"];

/** Backend request type: Input. */
export type ApiUpdatePatchInput = import("./acquisition.js").AcquisitionInput;
/** Backend response type: raw-response. */
export type ApiUpdatePatchResponse = Awaited<ReturnType<import("./acquisition.js").CrmAcquisition["revise"]>>["data"];

/** Backend query type: Window. */
export interface ApiStatisticsGetApiV1AcquisitionStatisticsQuery extends QueryParams {
  "edges": string;
  "source_id"?: string | null;
  "campaign_id"?: string | null;
}
/** Backend response type: raw-response. */
export type ApiStatisticsGetApiV1AcquisitionStatisticsResponse = Awaited<ReturnType<import("./acquisition.js").CrmAcquisition["statistics"]>>["data"];

/** Backend query type: ListQuery. */
export type ApiActivitiesGetQuery = import("./contracts.types.js").CrmActivityListQuery;
/** Backend response type: ListData<ActivityResponse>. */
export type ApiActivitiesGetResponse = import("./types.js").CrmActivityListResponse;

/** Backend request type: CreateActivity. */
export type ApiCreateActivityPostInput = import("./contracts.types.js").CrmActivityCreateInput;
/** Backend response type: ActivityResponse. */
export interface ApiCreateActivityPostResponseDataProfile extends JsonObject {
  "id": string;
  "user_id": string | null;
  "email": string | null;
  "phone": string | null;
  "national_code": string | null;
  "first_name": JsonValue | null;
  "last_name": JsonValue | null;
  "status": string | null;
  "employee_type": string | null;
  "avatar": string | null;
}
export interface ApiCreateActivityPostResponseData extends JsonObject {
  "id": string;
  "lead_id": string | null;
  "deal_id": string | null;
  "contact_id": string | null;
  "company_id": string | null;
  "owner_user_id": string;
  "activity_type": string;
  "direction": string | null;
  "subject": string | null;
  "body": string | null;
  "outcome": string | null;
  "occurred_at": string;
  "duration_seconds": number | null;
  "metadata": JsonValue;
  "created_at": string;
  "profile": ApiCreateActivityPostResponseDataProfile | null;
}
export type ApiCreateActivityPostResponse = import("./types.js").CrmApiResponse<ApiCreateActivityPostResponseData>;

/** Backend response type: raw-response. */
export type ApiDetailGetApiV1ActivitiesIdResponse = Awaited<ReturnType<import("./journal.js").CrmActivityJournal["read"]>>["data"];

/** Backend request type: Search. */
export interface ApiListPostInputFilters extends JsonObject {
  "from"?: string | null;
  "before"?: string | null;
  "kind"?: string | null;
  "direction"?: string | null;
  "mine"?: boolean;
  "link"?: string | null;
  "record_id"?: string | null;
  "query"?: string | null;
}
export interface ApiListPostInput extends JsonObject {
  "filters"?: ApiListPostInputFilters;
  "cursor"?: string | null;
  "limit"?: number | null;
}
/** Backend response type: raw-response. */
export type ApiListPostResponse = Awaited<ReturnType<import("./journal.js").CrmActivityJournal["list"]>>["data"];

/** Backend request type: Search. */
export interface ApiSearchPostInputFilters extends JsonObject {
  "from"?: string | null;
  "before"?: string | null;
  "kind"?: string | null;
  "direction"?: string | null;
  "mine"?: boolean;
  "link"?: string | null;
  "record_id"?: string | null;
  "query"?: string | null;
}
export interface ApiSearchPostInput extends JsonObject {
  "filters"?: ApiSearchPostInputFilters;
  "cursor"?: string | null;
  "limit"?: number | null;
}
/** Backend response type: raw-response. */
export type ApiSearchPostResponse = Awaited<ReturnType<import("./journal.js").CrmActivityJournal["search"]>>["data"];

/** Backend request type: Statistics. */
export interface ApiStatisticsPostInputFilters extends JsonObject {
  "from"?: string | null;
  "before"?: string | null;
  "kind"?: string | null;
  "direction"?: string | null;
  "mine"?: boolean;
  "link"?: string | null;
  "record_id"?: string | null;
  "query"?: string | null;
}
export interface ApiStatisticsPostInput extends JsonObject {
  "filters"?: ApiStatisticsPostInputFilters;
  "edges": string[];
}
/** Backend response type: raw-response. */
export type ApiStatisticsPostResponse = Awaited<ReturnType<import("./journal.js").CrmActivityJournal["statistics"]>>["data"];

/** Backend request type: CreateActivityWithReminder. */
export type ApiCreateActivityWithReminderPostInput = import("./contracts.types.js").CrmActivityReminderCreateInput;
/** Backend response type: ActivityWithReminder. */
export interface ApiCreateActivityWithReminderPostResponseDataActivityProfile extends JsonObject {
  "id": string;
  "user_id": string | null;
  "email": string | null;
  "phone": string | null;
  "national_code": string | null;
  "first_name": JsonValue | null;
  "last_name": JsonValue | null;
  "status": string | null;
  "employee_type": string | null;
  "avatar": string | null;
}
export interface ApiCreateActivityWithReminderPostResponseDataActivity extends JsonObject {
  "id": string;
  "lead_id": string | null;
  "deal_id": string | null;
  "contact_id": string | null;
  "company_id": string | null;
  "owner_user_id": string;
  "activity_type": string;
  "direction": string | null;
  "subject": string | null;
  "body": string | null;
  "outcome": string | null;
  "occurred_at": string;
  "duration_seconds": number | null;
  "metadata": JsonValue;
  "created_at": string;
  "profile": ApiCreateActivityWithReminderPostResponseDataActivityProfile | null;
}
export interface ApiCreateActivityWithReminderPostResponseDataReminder extends JsonObject {
  "id": string;
  "lead_id": string | null;
  "deal_id": string | null;
  "contact_id": string | null;
  "company_id": string | null;
  "profile_id": string | null;
  "assignee_user_id": string;
  "created_by": string;
  "title": string;
  "description": string | null;
  "task_type": string;
  "priority": string;
  "status": string;
  "due_at": string | null;
  "completed_at": string | null;
  "version": number;
  "created_at": string;
  "updated_at": string;
}
export interface ApiCreateActivityWithReminderPostResponseData extends JsonObject {
  "activity": ApiCreateActivityWithReminderPostResponseDataActivity;
  "reminder": ApiCreateActivityWithReminderPostResponseDataReminder;
}
export type ApiCreateActivityWithReminderPostResponse = import("./types.js").CrmApiResponse<ApiCreateActivityWithReminderPostResponseData>;

/** Backend query type: ListQuery. */
export type ApiAutomationJobsGetQuery = import("./contracts.types.js").CrmJobListQuery;
/** Backend response type: ListData<DurableJob>. */
export type ApiAutomationJobsGetResponse = import("./types.js").CrmAutomationJobListResponse;

/** Backend request type: Cancel. */
export interface ApiCancelPostInput extends JsonObject {
  "revision": string;
}
/** Backend response type: raw-response. */
export type ApiCancelPostResponse = Awaited<ReturnType<import("./monitor.js").CrmAutomationMonitor["cancel"]>>["data"];

/** Backend query type: Filters. */
export interface ApiListGetApiV1AutomationMonitorListQuery extends QueryParams {
  "kind": QueryValue;
  "subscription_id"?: string | null;
  "outcome"?: string | null;
  "from"?: string | null;
  "before"?: string | null;
  "cursor"?: string | null;
  "limit"?: number | null;
}
/** Backend response type: raw-response. */
export type ApiListGetApiV1AutomationMonitorListResponse = Awaited<ReturnType<import("./monitor.js").CrmAutomationMonitor["list"]>>["data"];

/** Backend query type: Filters. */
export interface ApiRecordsGetQuery extends QueryParams {
  "kind": QueryValue;
  "subscription_id"?: string | null;
  "outcome"?: string | null;
  "from"?: string | null;
  "before"?: string | null;
  "cursor"?: string | null;
  "limit"?: number | null;
}
/** Backend response type: raw-response. */
export type ApiRecordsGetResponse = Awaited<ReturnType<import("./monitor.js").CrmAutomationMonitor["records"]>>["data"];

/** Backend query type: RecordQuery. */
export interface ApiDetailGetApiV1AutomationMonitorRecordsIdQuery extends QueryParams {
  "kind": QueryValue;
}
/** Backend response type: raw-response. */
export type ApiDetailGetApiV1AutomationMonitorRecordsIdResponse = Awaited<ReturnType<import("./monitor.js").CrmAutomationMonitor["detail"]>>["data"];

/** Backend query type: Counts. */
export interface ApiStatisticsGetApiV1AutomationMonitorStatisticsQuery extends QueryParams {
  "kind": QueryValue;
  "edges": string;
  "subscription_id"?: string | null;
}
/** Backend response type: raw-response. */
export type ApiStatisticsGetApiV1AutomationMonitorStatisticsResponse = Awaited<ReturnType<import("./monitor.js").CrmAutomationMonitor["statistics"]>>["data"];

/** Backend response type: raw-response. */
export type ApiSubscriptionsGetResponse = Awaited<ReturnType<import("./monitor.js").CrmAutomationMonitor["subscriptions"]>>["data"];

/** Backend request type: Switch. */
export interface ApiChangePatchInput extends JsonObject {
  "is_active": boolean;
  "revision": string;
}
/** Backend response type: raw-response. */
export type ApiChangePatchResponse = Awaited<ReturnType<import("./monitor.js").CrmAutomationMonitor["setActive"]>>["data"];

/** Backend response type: Vec<WebhookSubscription>. */
export interface ApiAutomationWebhooksGetResponseItem extends JsonObject {
  "id": string;
  "name": string;
  "endpoint_url": string;
  "event_types": string[];
  "is_active": boolean;
  "created_by": string;
  "created_at": string;
  "updated_at": string;
  "delivery_count": number;
  "failed_delivery_count": number;
}
export type ApiAutomationWebhooksGetResponse = import("./types.js").CrmApiResponse<ApiAutomationWebhooksGetResponseItem[]>;

/** Backend response type: serde_json::Value. */
export type ApiBoardGetResponse = import("./types.js").CrmBoardResponse;

/** Backend response type: Vec<Campaign>. */
export interface ApiCampaignsGetResponseItem extends JsonObject {
  "id": string;
  "source_id": string | null;
  "name": string;
  "slug": string;
  "status": string;
  "starts_at": string | null;
  "ends_at": string | null;
  "budget": number | null;
  "actual_cost": number | null;
  "currency": string;
  "metadata": JsonValue;
  "version": number;
  "created_at": string;
  "updated_at": string;
}
export type ApiCampaignsGetResponse = import("./types.js").CrmApiResponse<ApiCampaignsGetResponseItem[]>;

/** Backend request type: CreateCampaign. */
export type ApiCreateCampaignPostInput = import("./contracts.types.js").CrmCampaignCreateInput;
/** Backend response type: Campaign. */
export interface ApiCreateCampaignPostResponseData extends JsonObject {
  "id": string;
  "source_id": string | null;
  "name": string;
  "slug": string;
  "status": string;
  "starts_at": string | null;
  "ends_at": string | null;
  "budget": number | null;
  "actual_cost": number | null;
  "currency": string;
  "metadata": JsonValue;
  "version": number;
  "created_at": string;
  "updated_at": string;
}
export type ApiCreateCampaignPostResponse = import("./types.js").CrmApiResponse<ApiCreateCampaignPostResponseData>;

/** Backend query type: ListQuery. */
export type ApiCompaniesGetQuery = import("./contracts.types.js").CrmSearchQuery;
/** Backend response type: ListData<Company>. */
export type ApiCompaniesGetResponse = import("./types.js").CrmCompanyListResponse;

/** Backend request type: CreateCompany. */
export interface ApiCreateCompanyPostInput extends JsonObject {
  "name": string;
  "legal_name"?: string | null;
  "domain"?: string | null;
  "industry"?: string | null;
  "employee_count"?: number | null;
  "annual_revenue"?: number | null;
  "phone"?: string | null;
  "email"?: string | null;
  "website"?: string | null;
  "owner_user_id"?: string | null;
  "team_id"?: string | null;
  "address"?: JsonValue;
  "custom_data"?: JsonValue;
}
/** Backend response type: Company. */
export interface ApiCreateCompanyPostResponseData extends JsonObject {
  "archived_at": string | null;
  "id": string;
  "owner_user_id": string | null;
  "team_id": string | null;
  "name": string;
  "legal_name": string | null;
  "domain": string | null;
  "industry": string | null;
  "employee_count": number | null;
  "annual_revenue": number | null;
  "phone": string | null;
  "email": string | null;
  "website": string | null;
  "address": JsonValue;
  "custom_data": JsonValue;
  "version": number;
  "created_by": string;
  "created_at": string;
  "updated_at": string;
}
export type ApiCreateCompanyPostResponse = import("./types.js").CrmApiResponse<ApiCreateCompanyPostResponseData>;

/** Backend response type: Company. */
export interface ApiCompanyGetResponseData extends JsonObject {
  "archived_at": string | null;
  "id": string;
  "owner_user_id": string | null;
  "team_id": string | null;
  "name": string;
  "legal_name": string | null;
  "domain": string | null;
  "industry": string | null;
  "employee_count": number | null;
  "annual_revenue": number | null;
  "phone": string | null;
  "email": string | null;
  "website": string | null;
  "address": JsonValue;
  "custom_data": JsonValue;
  "version": number;
  "created_by": string;
  "created_at": string;
  "updated_at": string;
}
export type ApiCompanyGetResponse = import("./types.js").CrmApiResponse<ApiCompanyGetResponseData>;

/** Backend request type: UpdateCompany. */
export interface ApiUpdateCompanyPatchInput extends JsonObject {
  "clear_fields"?: string[];
  "version": number;
  "name"?: string | null;
  "legal_name"?: string | null;
  "domain"?: string | null;
  "industry"?: string | null;
  "employee_count"?: number | null;
  "annual_revenue"?: number | null;
  "phone"?: string | null;
  "email"?: string | null;
  "website"?: string | null;
}
/** Backend response type: Company. */
export interface ApiUpdateCompanyPatchResponseData extends JsonObject {
  "archived_at": string | null;
  "id": string;
  "owner_user_id": string | null;
  "team_id": string | null;
  "name": string;
  "legal_name": string | null;
  "domain": string | null;
  "industry": string | null;
  "employee_count": number | null;
  "annual_revenue": number | null;
  "phone": string | null;
  "email": string | null;
  "website": string | null;
  "address": JsonValue;
  "custom_data": JsonValue;
  "version": number;
  "created_by": string;
  "created_at": string;
  "updated_at": string;
}
export type ApiUpdateCompanyPatchResponse = import("./types.js").CrmApiResponse<ApiUpdateCompanyPatchResponseData>;

/** Backend query type: ListQuery. */
export type ApiContactsGetQuery = import("./contracts.types.js").CrmContactListQuery;
/** Backend response type: ListData<Contact>. */
export type ApiContactsGetResponse = import("./types.js").CrmContactListResponse;

/** Backend request type: CreateContact. */
export interface ApiCreateContactPostInput extends JsonObject {
  "company_id"?: string | null;
  "first_name": string;
  "last_name"?: string | null;
  "job_title"?: string | null;
  "email"?: string | null;
  "phone"?: string | null;
  "preferred_channel"?: string | null;
  "owner_user_id"?: string | null;
  "team_id"?: string | null;
  "profile_id"?: string | null;
  "consent"?: JsonValue;
  "custom_data"?: JsonValue;
}
/** Backend response type: Contact. */
export interface ApiCreateContactPostResponseData extends JsonObject {
  "archived_at": string | null;
  "id": string;
  "company_id": string | null;
  "owner_user_id": string | null;
  "team_id": string | null;
  "profile_id": string | null;
  "first_name": string;
  "last_name": string | null;
  "job_title": string | null;
  "email": string | null;
  "phone": string | null;
  "preferred_channel": string | null;
  "lifecycle_status": string;
  "consent": JsonValue;
  "custom_data": JsonValue;
  "version": number;
  "created_by": string;
  "created_at": string;
  "updated_at": string;
}
export type ApiCreateContactPostResponse = import("./types.js").CrmApiResponse<ApiCreateContactPostResponseData>;

/** Backend response type: Contact. */
export interface ApiContactGetResponseData extends JsonObject {
  "archived_at": string | null;
  "id": string;
  "company_id": string | null;
  "owner_user_id": string | null;
  "team_id": string | null;
  "profile_id": string | null;
  "first_name": string;
  "last_name": string | null;
  "job_title": string | null;
  "email": string | null;
  "phone": string | null;
  "preferred_channel": string | null;
  "lifecycle_status": string;
  "consent": JsonValue;
  "custom_data": JsonValue;
  "version": number;
  "created_by": string;
  "created_at": string;
  "updated_at": string;
}
export type ApiContactGetResponse = import("./types.js").CrmApiResponse<ApiContactGetResponseData>;

/** Backend request type: UpdateContact. */
export type ApiUpdateContactPatchInput = import("./contracts.types.js").CrmContactUpdateInput;
/** Backend response type: Contact. */
export interface ApiUpdateContactPatchResponseData extends JsonObject {
  "archived_at": string | null;
  "id": string;
  "company_id": string | null;
  "owner_user_id": string | null;
  "team_id": string | null;
  "profile_id": string | null;
  "first_name": string;
  "last_name": string | null;
  "job_title": string | null;
  "email": string | null;
  "phone": string | null;
  "preferred_channel": string | null;
  "lifecycle_status": string;
  "consent": JsonValue;
  "custom_data": JsonValue;
  "version": number;
  "created_by": string;
  "created_at": string;
  "updated_at": string;
}
export type ApiUpdateContactPatchResponse = import("./types.js").CrmApiResponse<ApiUpdateContactPatchResponseData>;

/** Backend response type: Workspace. */
export interface ApiContextGetResponseData extends JsonObject {
  "id": string;
  "name": string;
  "locale": string;
  "timezone": string;
  "currency": string;
  "ai_mode": string;
  "project_id": string | null;
  "project_owner_user_id": string | null;
  "agentic_enabled": boolean;
  "settings": JsonValue;
  "version": number;
}
export type ApiContextGetResponse = import("./types.js").CrmApiResponse<ApiContextGetResponseData>;

/** Backend query type: ListQuery. */
export type ApiDealsGetQuery = import("./contracts.types.js").CrmDealListQuery;
/** Backend response type: ListData<Deal>. */
export type ApiDealsGetResponse = import("./types.js").CrmDealListResponse;

/** Backend request type: CreateDeal. */
export interface ApiCreateDealPostInput extends JsonObject {
  "pipeline_id"?: string | null;
  "stage_id"?: string | null;
  "lead_id"?: string | null;
  "company_id"?: string | null;
  "primary_contact_id"?: string | null;
  "owner_user_id"?: string | null;
  "team_id"?: string | null;
  "name": string;
  "amount": number;
  "currency"?: string | null;
  "probability"?: number | null;
  "expected_close_date"?: string | null;
  "recurring_amount"?: number | null;
  "recurring_interval"?: string | null;
  "custom_data"?: JsonValue;
}
/** Backend response type: Deal. */
export interface ApiCreateDealPostResponseData extends JsonObject {
  "id": string;
  "pipeline_id": string;
  "stage_id": string;
  "lead_id": string | null;
  "company_id": string | null;
  "primary_contact_id": string | null;
  "owner_user_id": string | null;
  "team_id": string | null;
  "name": string;
  "amount": number;
  "currency": string;
  "probability": number;
  "expected_close_date": string | null;
  "closed_at": string | null;
  "status": string;
  "loss_reason": string | null;
  "recurring_amount": number | null;
  "recurring_interval": string | null;
  "custom_data": JsonValue;
  "version": number;
  "created_by": string;
  "created_at": string;
  "updated_at": string;
}
export type ApiCreateDealPostResponse = import("./types.js").CrmApiResponse<ApiCreateDealPostResponseData>;

/** Backend response type: Deal. */
export interface ApiDealGetResponseData extends JsonObject {
  "id": string;
  "pipeline_id": string;
  "stage_id": string;
  "lead_id": string | null;
  "company_id": string | null;
  "primary_contact_id": string | null;
  "owner_user_id": string | null;
  "team_id": string | null;
  "name": string;
  "amount": number;
  "currency": string;
  "probability": number;
  "expected_close_date": string | null;
  "closed_at": string | null;
  "status": string;
  "loss_reason": string | null;
  "recurring_amount": number | null;
  "recurring_interval": string | null;
  "custom_data": JsonValue;
  "version": number;
  "created_by": string;
  "created_at": string;
  "updated_at": string;
}
export type ApiDealGetResponse = import("./types.js").CrmApiResponse<ApiDealGetResponseData>;

/** Backend request type: UpdateDeal. */
export interface ApiUpdateDealPatchInput extends JsonObject {
  "version": number;
  "name"?: string | null;
  "amount"?: number | null;
  "currency"?: string | null;
  "probability"?: number | null;
  "expected_close_date"?: string | null;
  "recurring_amount"?: number | null;
  "recurring_interval"?: string | null;
}
/** Backend response type: Deal. */
export interface ApiUpdateDealPatchResponseData extends JsonObject {
  "id": string;
  "pipeline_id": string;
  "stage_id": string;
  "lead_id": string | null;
  "company_id": string | null;
  "primary_contact_id": string | null;
  "owner_user_id": string | null;
  "team_id": string | null;
  "name": string;
  "amount": number;
  "currency": string;
  "probability": number;
  "expected_close_date": string | null;
  "closed_at": string | null;
  "status": string;
  "loss_reason": string | null;
  "recurring_amount": number | null;
  "recurring_interval": string | null;
  "custom_data": JsonValue;
  "version": number;
  "created_by": string;
  "created_at": string;
  "updated_at": string;
}
export type ApiUpdateDealPatchResponse = import("./types.js").CrmApiResponse<ApiUpdateDealPatchResponseData>;

/** Backend request type: AssignRecord. */
export interface ApiAssignDealPatchInput extends JsonObject {
  "team_id"?: string | null;
  "owner_user_id"?: string | null;
  "version": number;
}
/** Backend response type: Deal. */
export interface ApiAssignDealPatchResponseData extends JsonObject {
  "id": string;
  "pipeline_id": string;
  "stage_id": string;
  "lead_id": string | null;
  "company_id": string | null;
  "primary_contact_id": string | null;
  "owner_user_id": string | null;
  "team_id": string | null;
  "name": string;
  "amount": number;
  "currency": string;
  "probability": number;
  "expected_close_date": string | null;
  "closed_at": string | null;
  "status": string;
  "loss_reason": string | null;
  "recurring_amount": number | null;
  "recurring_interval": string | null;
  "custom_data": JsonValue;
  "version": number;
  "created_by": string;
  "created_at": string;
  "updated_at": string;
}
export type ApiAssignDealPatchResponse = import("./types.js").CrmApiResponse<ApiAssignDealPatchResponseData>;

/** Backend request type: MoveStage. */
export interface ApiMoveDealStagePatchInput extends JsonObject {
  "stage_id": string;
  "version": number;
  "loss_reason"?: string | null;
}
/** Backend response type: Deal. */
export interface ApiMoveDealStagePatchResponseData extends JsonObject {
  "id": string;
  "pipeline_id": string;
  "stage_id": string;
  "lead_id": string | null;
  "company_id": string | null;
  "primary_contact_id": string | null;
  "owner_user_id": string | null;
  "team_id": string | null;
  "name": string;
  "amount": number;
  "currency": string;
  "probability": number;
  "expected_close_date": string | null;
  "closed_at": string | null;
  "status": string;
  "loss_reason": string | null;
  "recurring_amount": number | null;
  "recurring_interval": string | null;
  "custom_data": JsonValue;
  "version": number;
  "created_by": string;
  "created_at": string;
  "updated_at": string;
}
export type ApiMoveDealStagePatchResponse = import("./types.js").CrmApiResponse<ApiMoveDealStagePatchResponseData>;

/** Backend request type: Browse. */
export interface ApiIndexPostApiV1DirectoryCompaniesInput extends JsonObject {
  "q"?: string | null;
  "page"?: number | null;
  "size"?: number | null;
  "mine": boolean;
  "archived": boolean;
  "status"?: string | null;
  "company_id"?: string | null;
  "profile_id"?: string | null;
}
/** Backend response type: raw-response. */
export type ApiIndexPostApiV1DirectoryCompaniesResponse = Awaited<ReturnType<import("./directory.js").CustomerDirectoryApi["companies"]>>["data"];

/** Backend request type: Archive. */
export interface ApiArchivePostApiV1DirectoryCompaniesIdArchiveInput extends JsonObject {
  "version": number;
  "archived": boolean;
}
/** Backend response type: raw-response. */
export type ApiArchivePostApiV1DirectoryCompaniesIdArchiveResponse = Awaited<ReturnType<import("./directory.js").CustomerDirectoryApi["archive"]>>["data"];

/** Backend request type: Browse. */
export interface ApiIndexPostApiV1DirectoryCompaniesLabelsInput extends JsonObject {
  "q"?: string | null;
  "page"?: number | null;
  "size"?: number | null;
  "mine": boolean;
  "archived": boolean;
  "status"?: string | null;
  "company_id"?: string | null;
  "profile_id"?: string | null;
}
/** Backend response type: raw-response. */
export type ApiIndexPostApiV1DirectoryCompaniesLabelsResponse = Awaited<ReturnType<import("./directory.js").CustomerDirectoryApi["labels"]>>["data"];

/** Backend request type: Browse. */
export interface ApiIndexPostApiV1DirectoryContactsInput extends JsonObject {
  "q"?: string | null;
  "page"?: number | null;
  "size"?: number | null;
  "mine": boolean;
  "archived": boolean;
  "status"?: string | null;
  "company_id"?: string | null;
  "profile_id"?: string | null;
}
/** Backend response type: raw-response. */
export type ApiIndexPostApiV1DirectoryContactsResponse = Awaited<ReturnType<import("./directory.js").CustomerDirectoryApi["contacts"]>>["data"];

/** Backend request type: Archive. */
export interface ApiArchivePostApiV1DirectoryContactsIdArchiveInput extends JsonObject {
  "version": number;
  "archived": boolean;
}
/** Backend response type: raw-response. */
export type ApiArchivePostApiV1DirectoryContactsIdArchiveResponse = Awaited<ReturnType<import("./directory.js").CustomerDirectoryApi["archive"]>>["data"];

/** Backend request type: Browse. */
export interface ApiIndexPostApiV1DirectoryContactsLabelsInput extends JsonObject {
  "q"?: string | null;
  "page"?: number | null;
  "size"?: number | null;
  "mine": boolean;
  "archived": boolean;
  "status"?: string | null;
  "company_id"?: string | null;
  "profile_id"?: string | null;
}
/** Backend response type: raw-response. */
export type ApiIndexPostApiV1DirectoryContactsLabelsResponse = Awaited<ReturnType<import("./directory.js").CustomerDirectoryApi["labels"]>>["data"];

/** Backend query type: FindOfficeLeadQuery. */
export type ApiFindOfficeLeadGetQuery = import("./contracts.types.js").CrmOfficeLeadQuery;
/** Backend response type: Option<entity::lead::Model>. */
export type ApiFindOfficeLeadGetResponse = import("./types.js").CrmOfficeLeadResponse;

/** Backend query type: ListQuery. */
export type ApiLeadsGetQuery = import("./contracts.types.js").CrmLeadListQuery;
/** Backend response type: LeadPage. */
export type ApiLeadsGetResponse = import("./types.js").CrmLeadListResponse;

/** Backend request type: CreateLead. */
export interface ApiCreateLeadPostInput extends JsonObject {
  "pipeline_id"?: string | null;
  "stage_id"?: string | null;
  "company_id"?: string | null;
  "contact_id"?: string | null;
  "source_id"?: string | null;
  "campaign_id"?: string | null;
  "owner_user_id"?: string | null;
  "team_id"?: string | null;
  "profile_id"?: string | null;
  "title": string;
  "first_name"?: string | null;
  "last_name"?: string | null;
  "company_name"?: string | null;
  "email"?: string | null;
  "phone"?: string | null;
  "segment"?: string | null;
  "offer"?: string | null;
  "score"?: number | null;
  "estimated_value"?: number | null;
  "currency"?: string | null;
  "next_activity_at"?: string | null;
  "custom_data"?: JsonValue;
}
/** Backend response type: Lead. */
export interface ApiCreateLeadPostResponseData extends JsonObject {
  "id": string;
  "pipeline_id": string;
  "stage_id": string;
  "company_id": string | null;
  "contact_id": string | null;
  "source_id": string | null;
  "campaign_id": string | null;
  "owner_user_id": string | null;
  "team_id": string | null;
  "profile_id": string | null;
  "title": string;
  "first_name": string | null;
  "last_name": string | null;
  "company_name": string | null;
  "email": string | null;
  "phone": string | null;
  "segment": string | null;
  "offer": string | null;
  "status": string;
  "score": number;
  "estimated_value": number | null;
  "currency": string;
  "next_activity_at": string | null;
  "converted_at": string | null;
  "converted_deal_id": string | null;
  "loss_reason": string | null;
  "custom_data": JsonValue;
  "version": number;
  "created_by": string;
  "created_at": string;
  "updated_at": string;
}
export type ApiCreateLeadPostResponse = import("./types.js").CrmApiResponse<ApiCreateLeadPostResponseData>;

/** Backend response type: LeadResponse. */
export interface ApiLeadGetResponseDataProfile extends JsonObject {
  "id": string;
  "user_id": string | null;
  "email": string | null;
  "phone": string | null;
  "national_code": string | null;
  "first_name": JsonValue | null;
  "last_name": JsonValue | null;
  "status": string | null;
  "employee_type": string | null;
  "avatar": string | null;
}
export interface ApiLeadGetResponseDataCreator extends JsonObject {
  "id": string;
  "user_id": string | null;
  "email": string | null;
  "phone": string | null;
  "national_code": string | null;
  "first_name": JsonValue | null;
  "last_name": JsonValue | null;
  "status": string | null;
  "employee_type": string | null;
  "avatar": string | null;
}
export interface ApiLeadGetResponseDataOwner extends JsonObject {
  "id": string;
  "user_id": string | null;
  "email": string | null;
  "phone": string | null;
  "national_code": string | null;
  "first_name": JsonValue | null;
  "last_name": JsonValue | null;
  "status": string | null;
  "employee_type": string | null;
  "avatar": string | null;
}
export interface ApiLeadGetResponseData extends JsonObject {
  "id": string;
  "pipeline_id": string;
  "stage_id": string;
  "company_id": string | null;
  "contact_id": string | null;
  "source_id": string | null;
  "campaign_id": string | null;
  "owner_user_id": string | null;
  "team_id": string | null;
  "profile_id": string | null;
  "title": string;
  "first_name": string | null;
  "last_name": string | null;
  "company_name": string | null;
  "email": string | null;
  "phone": string | null;
  "segment": string | null;
  "offer": string | null;
  "status": string;
  "score": number;
  "estimated_value": number | null;
  "currency": string;
  "next_activity_at": string | null;
  "converted_at": string | null;
  "converted_deal_id": string | null;
  "loss_reason": string | null;
  "custom_data": JsonValue;
  "version": number;
  "created_by": string;
  "created_at": string;
  "updated_at": string;
  "profile": ApiLeadGetResponseDataProfile | null;
  "creator": ApiLeadGetResponseDataCreator | null;
  "owner": ApiLeadGetResponseDataOwner | null;
  "course": import("./types.js").CrmCourseSummary | null;
  "classroom": import("./types.js").CrmClassroomSummary | null;
  "term": import("./types.js").CrmTermSummary | null;
}
export type ApiLeadGetResponse = import("./types.js").CrmApiResponse<ApiLeadGetResponseData>;

/** Backend request type: UpdateLead. */
export type ApiUpdateLeadPatchInput = import("./contracts.types.js").CrmLeadUpdateInput;
/** Backend response type: Lead. */
export interface ApiUpdateLeadPatchResponseData extends JsonObject {
  "id": string;
  "pipeline_id": string;
  "stage_id": string;
  "company_id": string | null;
  "contact_id": string | null;
  "source_id": string | null;
  "campaign_id": string | null;
  "owner_user_id": string | null;
  "team_id": string | null;
  "profile_id": string | null;
  "title": string;
  "first_name": string | null;
  "last_name": string | null;
  "company_name": string | null;
  "email": string | null;
  "phone": string | null;
  "segment": string | null;
  "offer": string | null;
  "status": string;
  "score": number;
  "estimated_value": number | null;
  "currency": string;
  "next_activity_at": string | null;
  "converted_at": string | null;
  "converted_deal_id": string | null;
  "loss_reason": string | null;
  "custom_data": JsonValue;
  "version": number;
  "created_by": string;
  "created_at": string;
  "updated_at": string;
}
export type ApiUpdateLeadPatchResponse = import("./types.js").CrmApiResponse<ApiUpdateLeadPatchResponseData>;

/** Backend request type: AssignRecord. */
export interface ApiAssignLeadPatchInput extends JsonObject {
  "team_id"?: string | null;
  "owner_user_id"?: string | null;
  "version": number;
}
/** Backend response type: Lead. */
export interface ApiAssignLeadPatchResponseData extends JsonObject {
  "id": string;
  "pipeline_id": string;
  "stage_id": string;
  "company_id": string | null;
  "contact_id": string | null;
  "source_id": string | null;
  "campaign_id": string | null;
  "owner_user_id": string | null;
  "team_id": string | null;
  "profile_id": string | null;
  "title": string;
  "first_name": string | null;
  "last_name": string | null;
  "company_name": string | null;
  "email": string | null;
  "phone": string | null;
  "segment": string | null;
  "offer": string | null;
  "status": string;
  "score": number;
  "estimated_value": number | null;
  "currency": string;
  "next_activity_at": string | null;
  "converted_at": string | null;
  "converted_deal_id": string | null;
  "loss_reason": string | null;
  "custom_data": JsonValue;
  "version": number;
  "created_by": string;
  "created_at": string;
  "updated_at": string;
}
export type ApiAssignLeadPatchResponse = import("./types.js").CrmApiResponse<ApiAssignLeadPatchResponseData>;

/** Backend request type: Link. */
export interface ApiAssignPatchInput extends JsonObject {
  "version": number;
  "source_id"?: string | null;
  "campaign_id"?: string | null;
  "clear": boolean;
}
/** Backend response type: raw-response. */
export type ApiAssignPatchResponse = Awaited<ReturnType<import("./acquisition.js").CrmAcquisition["assign"]>>["data"];

/** Backend response type: Vec<LeadHistoryEvent>. */
export interface ApiLeadHistoryGetResponseItemProfile extends JsonObject {
  "id": string;
  "user_id": string | null;
  "email": string | null;
  "phone": string | null;
  "national_code": string | null;
  "first_name": JsonValue | null;
  "last_name": JsonValue | null;
  "status": string | null;
  "employee_type": string | null;
  "avatar": string | null;
}
export interface ApiLeadHistoryGetResponseItem extends JsonObject {
  "id": string;
  "event_type": string;
  "actor_user_id": string | null;
  "profile": ApiLeadHistoryGetResponseItemProfile | null;
  "data": JsonValue;
  "occurred_at": string;
}
export type ApiLeadHistoryGetResponse = import("./types.js").CrmApiResponse<ApiLeadHistoryGetResponseItem[]>;

/** Backend response type: serde_json::Value. */
export type ApiDeleteLeadRemindersDeleteResponse = import("./types.js").CrmLeadReminderDeletionResponse;

/** Backend response type: DeletionResult. */
export interface ApiRemoveLeadFromSosDeleteResponseData extends JsonObject {
  "id": string;
  "deleted": boolean;
}
export type ApiRemoveLeadFromSosDeleteResponse = import("./types.js").CrmApiResponse<ApiRemoveLeadFromSosDeleteResponseData>;

/** Backend response type: SosLead. */
export interface ApiAddLeadToSosPostResponseData extends JsonObject {
  "id": string;
  "lead_id": string;
  "created_by": string;
  "created_at": string;
}
export type ApiAddLeadToSosPostResponse = import("./types.js").CrmApiResponse<ApiAddLeadToSosPostResponseData>;

/** Backend request type: MoveStage. */
export interface ApiMoveLeadStagePatchInput extends JsonObject {
  "stage_id": string;
  "version": number;
  "loss_reason"?: string | null;
}
/** Backend response type: Lead. */
export interface ApiMoveLeadStagePatchResponseData extends JsonObject {
  "id": string;
  "pipeline_id": string;
  "stage_id": string;
  "company_id": string | null;
  "contact_id": string | null;
  "source_id": string | null;
  "campaign_id": string | null;
  "owner_user_id": string | null;
  "team_id": string | null;
  "profile_id": string | null;
  "title": string;
  "first_name": string | null;
  "last_name": string | null;
  "company_name": string | null;
  "email": string | null;
  "phone": string | null;
  "segment": string | null;
  "offer": string | null;
  "status": string;
  "score": number;
  "estimated_value": number | null;
  "currency": string;
  "next_activity_at": string | null;
  "converted_at": string | null;
  "converted_deal_id": string | null;
  "loss_reason": string | null;
  "custom_data": JsonValue;
  "version": number;
  "created_by": string;
  "created_at": string;
  "updated_at": string;
}
export type ApiMoveLeadStagePatchResponse = import("./types.js").CrmApiResponse<ApiMoveLeadStagePatchResponseData>;

/** Backend query type: ListQuery. */
export type ApiLightLeadsGetQuery = import("./contracts.types.js").CrmLeadListQuery;
/** Backend response type: LeadPage. */
export type ApiLightLeadsGetResponse = import("./types.js").CrmLeadListResponse;

/** Backend response type: Vec<PipelineWithStages>. */
export type ApiPipelinesGetResponse = import("./types.js").CrmPipelinesResponse;

/** Backend request type: UpdatePipeline. */
export interface ApiUpdatePipelinePatchInput extends JsonObject {
  "version": number;
  "name"?: string | null;
  "priority"?: number | null;
  "hint"?: string | null;
  "daily_quota"?: number | null;
  "can_create_lead"?: boolean | null;
  "acquire_flags"?: JsonValue | null;
  "actions"?: JsonValue | null;
  "is_active"?: boolean | null;
}
/** Backend response type: Pipeline. */
export interface ApiUpdatePipelinePatchResponseData extends JsonObject {
  "id": string;
  "name": string;
  "slug": string;
  "entity_type": string;
  "team_id": string | null;
  "is_default": boolean;
  "is_active": boolean;
  "priority": number;
  "hint": string | null;
  "daily_quota": number;
  "can_create_lead": boolean;
  "acquire_flags": JsonValue;
  "actions": JsonValue;
  "version": number;
}
export type ApiUpdatePipelinePatchResponse = import("./types.js").CrmApiResponse<ApiUpdatePipelinePatchResponseData>;

/** Backend response type: api. */
export type ApiArchiveDeleteResponse = Awaited<ReturnType<import("./design.js").CrmPipelineDesign["archive"]>>["data"];

/** Backend response type: api. */
export type ApiReadGetResponse = Awaited<ReturnType<import("./design.js").CrmPipelineDesign["read"]>>["data"];

/** Backend request type: Settings. */
export interface ApiEditPatchInput extends JsonObject {
  "name": string;
  "hint"?: string | null;
  "daily_quota": number;
  "is_active": boolean;
}
/** Backend response type: api. */
export type ApiEditPatchResponse = Awaited<ReturnType<import("./design.js").CrmPipelineDesign["revise"]>>["data"];

/** Backend request type: Order. */
export interface ApiOrderPatchInput extends JsonObject {
  "stages": string[];
}
/** Backend response type: api. */
export type ApiOrderPatchResponse = Awaited<ReturnType<import("./design.js").CrmPipelineDesign["order"]>>["data"];

/** Backend request type: StageInput. */
export interface ApiAddStagePostInput extends JsonObject {
  "name": string;
  "stage_type": string;
  "probability": number;
  "sla_minutes"?: number | null;
  "is_active": boolean;
}
/** Backend response type: api. */
export type ApiAddStagePostResponse = Awaited<ReturnType<import("./design.js").CrmPipelineDesign["add"]>>["data"];

/** Backend response type: api. */
export type ApiRemoveStageDeleteResponse = Awaited<ReturnType<import("./design.js").CrmPipelineDesign["remove"]>>["data"];

/** Backend request type: StageInput. */
export interface ApiEditStagePatchInput extends JsonObject {
  "name": string;
  "stage_type": string;
  "probability": number;
  "sla_minutes"?: number | null;
  "is_active": boolean;
}
/** Backend response type: api. */
export type ApiEditStagePatchResponse = Awaited<ReturnType<import("./design.js").CrmPipelineDesign["edit"]>>["data"];

/** Backend response type: api. */
export type ApiListGetApiV1PipelinesDesignResponse = Awaited<ReturnType<import("./design.js").CrmPipelineDesign["list"]>>["data"];

/** Backend request type: NewPipeline. */
export interface ApiCreatePostApiV1PipelinesDesignInputStages extends JsonObject {
  "name": string;
  "stage_type": string;
  "probability": number;
  "sla_minutes"?: number | null;
  "is_active": boolean;
}
export interface ApiCreatePostApiV1PipelinesDesignInput extends JsonObject {
  "name": string;
  "entity_type": string;
  "hint"?: string | null;
  "daily_quota": number;
  "stages": ApiCreatePostApiV1PipelinesDesignInputStages[];
}
/** Backend response type: api. */
export type ApiCreatePostApiV1PipelinesDesignResponse = Awaited<ReturnType<import("./design.js").CrmPipelineDesign["create"]>>["data"];

/** Backend response type: ReportRun. */
export interface ApiReportRunGetResponseData extends JsonObject {
  "id": string;
  "report_type": string;
  "period_start": string;
  "period_end": string;
  "status": string;
  "deterministic_summary": JsonValue | null;
  "ai_job_id": string | null;
  "ai_interpretation": JsonValue | null;
  "error": string | null;
  "requested_by": string;
  "created_at": string;
  "completed_at": string | null;
}
export type ApiReportRunGetResponse = import("./types.js").CrmApiResponse<ApiReportRunGetResponseData>;

/** Backend response type: JsonValue. */
export type ApiRequestAgenticInsightPostResponse = import("./types.js").CrmAgenticInsightResponse;

/** Backend response type: serde_json::Value. */
export type ApiReportCatalogGetResponse = import("./types.js").CrmReportCatalogResponse;

/** Backend query type: ReportQuery. */
export type ApiOverviewGetQuery = import("./types.js").CrmReportPeriod;
/** Backend response type: super::types::Overview. */
export type ApiOverviewGetResponse = import("./types.js").CrmOverviewResponse;

/** Backend query type: ReportQuery. */
export type ApiRefreshReportsPostQuery = import("./types.js").CrmReportPeriod;
/** Backend response type: JsonValue. */
export type ApiRefreshReportsPostResponse = import("./types.js").CrmReportRefreshResponse;

/** Backend query type: RunQuery. */
export interface ApiListGetApiV1ReportsRunsQuery extends QueryParams {
  "cursor"?: string | null;
  "status"?: string | null;
  "limit"?: number | null;
}
/** Backend response type: raw-response. */
export type ApiListGetApiV1ReportsRunsResponse = Awaited<ReturnType<import("./index.js").CrmApi["listReportRuns"]>>["data"];

/** Backend query type: Window. */
export interface ApiInsightsGetQuery extends QueryParams {
  "edges": string;
  "scope"?: QueryValue | null;
}
/** Backend response type: raw-response. */
export type ApiInsightsGetResponse = Awaited<ReturnType<import("./index.js").CrmApi["salesInsights"]>>["data"];

/** Backend response type: Vec<SosLead>. */
export interface ApiListSosLeadsGetResponseItem extends JsonObject {
  "id": string;
  "lead_id": string;
  "created_by": string;
  "created_at": string;
}
export type ApiListSosLeadsGetResponse = import("./types.js").CrmApiResponse<ApiListSosLeadsGetResponseItem[]>;

/** Backend response type: Vec<Source>. */
export interface ApiSourcesGetResponseItem extends JsonObject {
  "id": string;
  "name": string;
  "slug": string;
  "channel": string;
  "is_active": boolean;
  "created_at": string;
  "updated_at": string;
}
export type ApiSourcesGetResponse = import("./types.js").CrmApiResponse<ApiSourcesGetResponseItem[]>;

/** Backend request type: CreateSource. */
export interface ApiCreateSourcePostInput extends JsonObject {
  "name": string;
  "slug": string;
  "channel"?: string | null;
}
/** Backend response type: Source. */
export interface ApiCreateSourcePostResponseData extends JsonObject {
  "id": string;
  "name": string;
  "slug": string;
  "channel": string;
  "is_active": boolean;
  "created_at": string;
  "updated_at": string;
}
export type ApiCreateSourcePostResponse = import("./types.js").CrmApiResponse<ApiCreateSourcePostResponseData>;

/** Backend response type: DailyStats. */
export type ApiDailyStatsGetResponse = import("./types.js").CrmDailyStatsResponse;

/** Backend response type: LeadStats. */
export type ApiLeadStatsGetResponse = import("./types.js").CrmLeadStatsResponse;

/** Backend query type: ListQuery. */
export type ApiTasksGetQuery = import("./contracts.types.js").CrmTaskListQuery;
/** Backend response type: ListData<TaskResponse>. */
export type ApiTasksGetResponse = import("./types.js").CrmTaskListResponse;

/** Backend request type: CreateTask. */
export type ApiCreateTaskPostInput = import("./contracts.types.js").CrmTaskCreateInput;
/** Backend response type: Task. */
export interface ApiCreateTaskPostResponseData extends JsonObject {
  "id": string;
  "lead_id": string | null;
  "deal_id": string | null;
  "contact_id": string | null;
  "company_id": string | null;
  "profile_id": string | null;
  "assignee_user_id": string;
  "created_by": string;
  "title": string;
  "description": string | null;
  "task_type": string;
  "priority": string;
  "status": string;
  "due_at": string | null;
  "completed_at": string | null;
  "version": number;
  "created_at": string;
  "updated_at": string;
}
export type ApiCreateTaskPostResponse = import("./types.js").CrmApiResponse<ApiCreateTaskPostResponseData>;

/** Backend response type: DeletionResult. */
export interface ApiDeleteTaskDeleteResponseData extends JsonObject {
  "id": string;
  "deleted": boolean;
}
export type ApiDeleteTaskDeleteResponse = import("./types.js").CrmApiResponse<ApiDeleteTaskDeleteResponseData>;

/** Backend request type: UpdateTaskStatus. */
export type ApiUpdateTaskStatusPatchInput = import("./contracts.types.js").CrmTaskStatusInput;
/** Backend response type: Task. */
export interface ApiUpdateTaskStatusPatchResponseData extends JsonObject {
  "id": string;
  "lead_id": string | null;
  "deal_id": string | null;
  "contact_id": string | null;
  "company_id": string | null;
  "profile_id": string | null;
  "assignee_user_id": string;
  "created_by": string;
  "title": string;
  "description": string | null;
  "task_type": string;
  "priority": string;
  "status": string;
  "due_at": string | null;
  "completed_at": string | null;
  "version": number;
  "created_at": string;
  "updated_at": string;
}
export type ApiUpdateTaskStatusPatchResponse = import("./types.js").CrmApiResponse<ApiUpdateTaskStatusPatchResponseData>;

/** Backend response type: Vec<Team>. */
export interface ApiTeamsGetResponseItem extends JsonObject {
  "id": string;
  "name": string;
  "description": string | null;
  "manager_user_id": string | null;
  "is_active": boolean;
  "version": number;
  "member_count": number;
  "created_at": string;
  "updated_at": string;
}
export type ApiTeamsGetResponse = import("./types.js").CrmApiResponse<ApiTeamsGetResponseItem[]>;

/** Backend request type: CreateTeam. */
export interface ApiCreateTeamPostInput extends JsonObject {
  "name": string;
  "description"?: string | null;
  "manager_user_id"?: string | null;
}
/** Backend response type: Team. */
export interface ApiCreateTeamPostResponseData extends JsonObject {
  "id": string;
  "name": string;
  "description": string | null;
  "manager_user_id": string | null;
  "is_active": boolean;
  "version": number;
  "member_count": number;
  "created_at": string;
  "updated_at": string;
}
export type ApiCreateTeamPostResponse = import("./types.js").CrmApiResponse<ApiCreateTeamPostResponseData>;

/** Backend request type: VersionedDelete. */
export interface ApiDeleteTeamDeleteInput extends JsonObject {
  "version": number;
}
/** Backend response type: DeletionResult. */
export interface ApiDeleteTeamDeleteResponseData extends JsonObject {
  "id": string;
  "deleted": boolean;
}
export type ApiDeleteTeamDeleteResponse = import("./types.js").CrmApiResponse<ApiDeleteTeamDeleteResponseData>;

/** Backend response type: serde_json::Value. */
export type ApiTeamGetResponse = import("./types.js").CrmTeamDetailResponse;

/** Backend request type: TeamDetails. */
export interface ApiRevisePatchInput extends JsonObject {
  "name": string;
  "description": string;
  "manager_user_id"?: string | null;
}
/** Backend response type: Team. */
export type ApiRevisePatchResponse = Awaited<ReturnType<import("./teams.js").CrmTeamManagement["revise"]>>["data"];

/** Backend request type: AddTeamMember. */
export interface ApiAddTeamMemberPostInput extends JsonObject {
  "user_id": string;
  "title"?: string | null;
  "capacity"?: number | null;
}
/** Backend response type: TeamMember. */
export interface ApiAddTeamMemberPostResponseData extends JsonObject {
  "id": string;
  "team_id": string;
  "user_id": string;
  "title": string | null;
  "capacity": number;
  "is_active": boolean;
  "created_at": string;
  "updated_at": string;
}
export type ApiAddTeamMemberPostResponse = import("./types.js").CrmApiResponse<ApiAddTeamMemberPostResponseData>;

/** Backend response type: raw-response. */
export type ApiReviewGetResponse = Awaited<ReturnType<import("./teams.js").CrmTeamManagement["review"]>>["data"];

/** Backend request type: Changes. */
export interface ApiRosterPatchInputUpsert extends JsonObject {
  "user_id": string;
  "title": string;
  "capacity": number;
}
export interface ApiRosterPatchInput extends JsonObject {
  "upsert": ApiRosterPatchInputUpsert[];
  "remove": string[];
}
/** Backend response type: Team. */
export type ApiRosterPatchResponse = Awaited<ReturnType<import("./teams.js").CrmTeamManagement["roster"]>>["data"];

/** Backend response type: TeamMember. */
export interface ApiRemoveTeamMemberDeleteResponseData extends JsonObject {
  "id": string;
  "team_id": string;
  "user_id": string;
  "title": string | null;
  "capacity": number;
  "is_active": boolean;
  "created_at": string;
  "updated_at": string;
}
export type ApiRemoveTeamMemberDeleteResponse = import("./types.js").CrmApiResponse<ApiRemoveTeamMemberDeleteResponseData>;

/** Backend query type: ListQuery. */
export type ApiListWorkflowsRouteGetApiV1WorkflowQuery = import("./contracts.types.js").CrmEntitySortQuery;
/** Backend response type: Vec<WorkflowResponse>. */
export type ApiListWorkflowsRouteGetApiV1WorkflowResponseItemActionsKind = "internal" | "external";
export interface ApiListWorkflowsRouteGetApiV1WorkflowResponseItemActions extends JsonObject {
  "key": string;
  "kind": ApiListWorkflowsRouteGetApiV1WorkflowResponseItemActionsKind;
  "form": string;
  "required": boolean;
}
export interface ApiListWorkflowsRouteGetApiV1WorkflowResponseItem extends JsonObject {
  "id": string;
  "name": string;
  "slug": string;
  "flags": string[];
  "acquire_flags": string[];
  "priority": number;
  "entity_type": string;
  "team_id": string | null;
  "is_default": boolean;
  "is_active": boolean;
  "daily_quota": number;
  "version": number;
  "can_create_lead": boolean;
  "actions": ApiListWorkflowsRouteGetApiV1WorkflowResponseItemActions[];
  "hint": string | null;
  "created_at": string;
  "updated_at": string;
}
export type ApiListWorkflowsRouteGetApiV1WorkflowResponse = import("./types.js").CrmApiResponse<ApiListWorkflowsRouteGetApiV1WorkflowResponseItem[]>;

/** Backend request type: CreateWorkflowRequest. */
export type ApiCreateWorkflowRoutePostApiV1WorkflowInput = import("./contracts.types.js").CrmWorkflowCreateInput;
/** Backend response type: WorkflowResponse. */
export type ApiCreateWorkflowRoutePostApiV1WorkflowResponseDataActionsKind = "internal" | "external";
export interface ApiCreateWorkflowRoutePostApiV1WorkflowResponseDataActions extends JsonObject {
  "key": string;
  "kind": ApiCreateWorkflowRoutePostApiV1WorkflowResponseDataActionsKind;
  "form": string;
  "required": boolean;
}
export interface ApiCreateWorkflowRoutePostApiV1WorkflowResponseData extends JsonObject {
  "id": string;
  "name": string;
  "slug": string;
  "flags": string[];
  "acquire_flags": string[];
  "priority": number;
  "entity_type": string;
  "team_id": string | null;
  "is_default": boolean;
  "is_active": boolean;
  "daily_quota": number;
  "version": number;
  "can_create_lead": boolean;
  "actions": ApiCreateWorkflowRoutePostApiV1WorkflowResponseDataActions[];
  "hint": string | null;
  "created_at": string;
  "updated_at": string;
}
export type ApiCreateWorkflowRoutePostApiV1WorkflowResponse = import("./types.js").CrmApiResponse<ApiCreateWorkflowRoutePostApiV1WorkflowResponseData>;

/** Backend query type: ListQuery. */
export type ApiListWorkflowNodesCompatRouteGetQuery = import("./contracts.types.js").CrmEntitySortQuery;
/** Backend response type: Vec<WorkflowNodeResponse>. */
export interface ApiListWorkflowNodesCompatRouteGetResponseItem extends JsonObject {
  "id": string;
  "lead_count": number;
  "name": string;
  "slug": string;
  "priority": number;
  "probability": number;
  "stage_type": string;
  "sla_minutes": number | null;
  "is_active": boolean;
  "workflow_id": string;
  "is_draggable_in": boolean;
  "is_draggable_out": boolean;
  "actions": JsonValue | null;
  "auto_win": boolean;
  "created_at": string;
  "updated_at": string;
}
export type ApiListWorkflowNodesCompatRouteGetResponse = import("./types.js").CrmApiResponse<ApiListWorkflowNodesCompatRouteGetResponseItem[]>;

/** Backend response type: bool. */
export type ApiDeleteWorkflowNodeCompatRouteDeleteResponse = import("./types.js").CrmApiResponse<boolean>;

/** Backend response type: WorkflowNodeResponse. */
export interface ApiShowWorkflowNodeCompatRouteGetResponseData extends JsonObject {
  "id": string;
  "lead_count": number;
  "name": string;
  "slug": string;
  "priority": number;
  "probability": number;
  "stage_type": string;
  "sla_minutes": number | null;
  "is_active": boolean;
  "workflow_id": string;
  "is_draggable_in": boolean;
  "is_draggable_out": boolean;
  "actions": JsonValue | null;
  "auto_win": boolean;
  "created_at": string;
  "updated_at": string;
}
export type ApiShowWorkflowNodeCompatRouteGetResponse = import("./types.js").CrmApiResponse<ApiShowWorkflowNodeCompatRouteGetResponseData>;

/** Backend request type: UpdateWorkflowNodeRequest. */
export type ApiUpdateWorkflowNodeCompatRoutePatchInput = import("./contracts.types.js").CrmWorkflowNodeUpdateInput;
/** Backend response type: WorkflowNodeResponse. */
export interface ApiUpdateWorkflowNodeCompatRoutePatchResponseData extends JsonObject {
  "id": string;
  "name": string;
  "slug": string;
  "priority": number;
  "probability": number;
  "stage_type": string;
  "sla_minutes": number | null;
  "is_active": boolean;
  "workflow_id": string;
  "is_draggable_in": boolean;
  "is_draggable_out": boolean;
  "actions": JsonValue | null;
  "auto_win": boolean;
  "created_at": string;
  "updated_at": string;
}
export type ApiUpdateWorkflowNodeCompatRoutePatchResponse = import("./types.js").CrmApiResponse<ApiUpdateWorkflowNodeCompatRoutePatchResponseData>;

/** Backend request type: CreateWorkflowNodeRequest. */
export type ApiCreateWorkflowNodeRoutePostApiV1WorkflowNodeIdInput = import("./contracts.types.js").CrmWorkflowNodeCreateInput;
/** Backend response type: WorkflowNodeResponse. */
export interface ApiCreateWorkflowNodeRoutePostApiV1WorkflowNodeIdResponseData extends JsonObject {
  "id": string;
  "name": string;
  "slug": string;
  "priority": number;
  "probability": number;
  "stage_type": string;
  "sla_minutes": number | null;
  "is_active": boolean;
  "workflow_id": string;
  "is_draggable_in": boolean;
  "is_draggable_out": boolean;
  "actions": JsonValue | null;
  "auto_win": boolean;
  "created_at": string;
  "updated_at": string;
}
export type ApiCreateWorkflowNodeRoutePostApiV1WorkflowNodeIdResponse = import("./types.js").CrmApiResponse<ApiCreateWorkflowNodeRoutePostApiV1WorkflowNodeIdResponseData>;

/** Backend request type: UpdateWorkflowNodeRequest. */
export type ApiUpdateWorkflowNodeCompatRoutePutInput = import("./contracts.types.js").CrmWorkflowNodeUpdateInput;
/** Backend response type: WorkflowNodeResponse. */
export interface ApiUpdateWorkflowNodeCompatRoutePutResponseData extends JsonObject {
  "id": string;
  "name": string;
  "slug": string;
  "priority": number;
  "probability": number;
  "stage_type": string;
  "sla_minutes": number | null;
  "is_active": boolean;
  "workflow_id": string;
  "is_draggable_in": boolean;
  "is_draggable_out": boolean;
  "actions": JsonValue | null;
  "auto_win": boolean;
  "created_at": string;
  "updated_at": string;
}
export type ApiUpdateWorkflowNodeCompatRoutePutResponse = import("./types.js").CrmApiResponse<ApiUpdateWorkflowNodeCompatRoutePutResponseData>;

/** Backend response type: DeletionResult. */
export interface ApiDeleteWorkflowRouteDeleteApiV1WorkflowIdResponseData extends JsonObject {
  "id": string;
  "deleted": boolean;
}
export type ApiDeleteWorkflowRouteDeleteApiV1WorkflowIdResponse = import("./types.js").CrmApiResponse<ApiDeleteWorkflowRouteDeleteApiV1WorkflowIdResponseData>;

/** Backend response type: WorkflowResponse. */
export type ApiShowWorkflowRouteGetApiV1WorkflowIdResponseDataActionsKind = "internal" | "external";
export interface ApiShowWorkflowRouteGetApiV1WorkflowIdResponseDataActions extends JsonObject {
  "key": string;
  "kind": ApiShowWorkflowRouteGetApiV1WorkflowIdResponseDataActionsKind;
  "form": string;
  "required": boolean;
}
export interface ApiShowWorkflowRouteGetApiV1WorkflowIdResponseData extends JsonObject {
  "id": string;
  "name": string;
  "slug": string;
  "flags": string[];
  "acquire_flags": string[];
  "priority": number;
  "entity_type": string;
  "team_id": string | null;
  "is_default": boolean;
  "is_active": boolean;
  "daily_quota": number;
  "version": number;
  "can_create_lead": boolean;
  "actions": ApiShowWorkflowRouteGetApiV1WorkflowIdResponseDataActions[];
  "hint": string | null;
  "created_at": string;
  "updated_at": string;
}
export type ApiShowWorkflowRouteGetApiV1WorkflowIdResponse = import("./types.js").CrmApiResponse<ApiShowWorkflowRouteGetApiV1WorkflowIdResponseData>;

/** Backend request type: UpdateWorkflowRequest. */
export type ApiUpdateWorkflowRoutePatchApiV1WorkflowIdInput = import("./contracts.types.js").CrmWorkflowUpdateInput;
/** Backend response type: WorkflowResponse. */
export type ApiUpdateWorkflowRoutePatchApiV1WorkflowIdResponseDataActionsKind = "internal" | "external";
export interface ApiUpdateWorkflowRoutePatchApiV1WorkflowIdResponseDataActions extends JsonObject {
  "key": string;
  "kind": ApiUpdateWorkflowRoutePatchApiV1WorkflowIdResponseDataActionsKind;
  "form": string;
  "required": boolean;
}
export interface ApiUpdateWorkflowRoutePatchApiV1WorkflowIdResponseData extends JsonObject {
  "id": string;
  "name": string;
  "slug": string;
  "flags": string[];
  "acquire_flags": string[];
  "priority": number;
  "entity_type": string;
  "team_id": string | null;
  "is_default": boolean;
  "is_active": boolean;
  "daily_quota": number;
  "version": number;
  "can_create_lead": boolean;
  "actions": ApiUpdateWorkflowRoutePatchApiV1WorkflowIdResponseDataActions[];
  "hint": string | null;
  "created_at": string;
  "updated_at": string;
}
export type ApiUpdateWorkflowRoutePatchApiV1WorkflowIdResponse = import("./types.js").CrmApiResponse<ApiUpdateWorkflowRoutePatchApiV1WorkflowIdResponseData>;

/** Backend request type: UpdateWorkflowRequest. */
export type ApiUpdateWorkflowRoutePutInput = import("./contracts.types.js").CrmWorkflowUpdateInput;
/** Backend response type: WorkflowResponse. */
export type ApiUpdateWorkflowRoutePutResponseDataActionsKind = "internal" | "external";
export interface ApiUpdateWorkflowRoutePutResponseDataActions extends JsonObject {
  "key": string;
  "kind": ApiUpdateWorkflowRoutePutResponseDataActionsKind;
  "form": string;
  "required": boolean;
}
export interface ApiUpdateWorkflowRoutePutResponseData extends JsonObject {
  "id": string;
  "name": string;
  "slug": string;
  "flags": string[];
  "acquire_flags": string[];
  "priority": number;
  "entity_type": string;
  "team_id": string | null;
  "is_default": boolean;
  "is_active": boolean;
  "daily_quota": number;
  "version": number;
  "can_create_lead": boolean;
  "actions": ApiUpdateWorkflowRoutePutResponseDataActions[];
  "hint": string | null;
  "created_at": string;
  "updated_at": string;
}
export type ApiUpdateWorkflowRoutePutResponse = import("./types.js").CrmApiResponse<ApiUpdateWorkflowRoutePutResponseData>;

/** Backend query type: ListQuery. */
export type ApiListWorkflowsRouteGetApiV1WorkflowsQuery = import("./contracts.types.js").CrmEntitySortQuery;
/** Backend response type: Vec<WorkflowResponse>. */
export type ApiListWorkflowsRouteGetApiV1WorkflowsResponseItemActionsKind = "internal" | "external";
export interface ApiListWorkflowsRouteGetApiV1WorkflowsResponseItemActions extends JsonObject {
  "key": string;
  "kind": ApiListWorkflowsRouteGetApiV1WorkflowsResponseItemActionsKind;
  "form": string;
  "required": boolean;
}
export interface ApiListWorkflowsRouteGetApiV1WorkflowsResponseItem extends JsonObject {
  "id": string;
  "name": string;
  "slug": string;
  "flags": string[];
  "acquire_flags": string[];
  "priority": number;
  "entity_type": string;
  "team_id": string | null;
  "is_default": boolean;
  "is_active": boolean;
  "daily_quota": number;
  "version": number;
  "can_create_lead": boolean;
  "actions": ApiListWorkflowsRouteGetApiV1WorkflowsResponseItemActions[];
  "hint": string | null;
  "created_at": string;
  "updated_at": string;
}
export type ApiListWorkflowsRouteGetApiV1WorkflowsResponse = import("./types.js").CrmApiResponse<ApiListWorkflowsRouteGetApiV1WorkflowsResponseItem[]>;

/** Backend request type: CreateWorkflowRequest. */
export type ApiCreateWorkflowRoutePostApiV1WorkflowsInput = import("./contracts.types.js").CrmWorkflowCreateInput;
/** Backend response type: WorkflowResponse. */
export type ApiCreateWorkflowRoutePostApiV1WorkflowsResponseDataActionsKind = "internal" | "external";
export interface ApiCreateWorkflowRoutePostApiV1WorkflowsResponseDataActions extends JsonObject {
  "key": string;
  "kind": ApiCreateWorkflowRoutePostApiV1WorkflowsResponseDataActionsKind;
  "form": string;
  "required": boolean;
}
export interface ApiCreateWorkflowRoutePostApiV1WorkflowsResponseData extends JsonObject {
  "id": string;
  "name": string;
  "slug": string;
  "flags": string[];
  "acquire_flags": string[];
  "priority": number;
  "entity_type": string;
  "team_id": string | null;
  "is_default": boolean;
  "is_active": boolean;
  "daily_quota": number;
  "version": number;
  "can_create_lead": boolean;
  "actions": ApiCreateWorkflowRoutePostApiV1WorkflowsResponseDataActions[];
  "hint": string | null;
  "created_at": string;
  "updated_at": string;
}
export type ApiCreateWorkflowRoutePostApiV1WorkflowsResponse = import("./types.js").CrmApiResponse<ApiCreateWorkflowRoutePostApiV1WorkflowsResponseData>;

/** Backend response type: DeletionResult. */
export interface ApiDeleteWorkflowRouteDeleteApiV1WorkflowsIdResponseData extends JsonObject {
  "id": string;
  "deleted": boolean;
}
export type ApiDeleteWorkflowRouteDeleteApiV1WorkflowsIdResponse = import("./types.js").CrmApiResponse<ApiDeleteWorkflowRouteDeleteApiV1WorkflowsIdResponseData>;

/** Backend response type: WorkflowResponse. */
export type ApiShowWorkflowRouteGetApiV1WorkflowsIdResponseDataActionsKind = "internal" | "external";
export interface ApiShowWorkflowRouteGetApiV1WorkflowsIdResponseDataActions extends JsonObject {
  "key": string;
  "kind": ApiShowWorkflowRouteGetApiV1WorkflowsIdResponseDataActionsKind;
  "form": string;
  "required": boolean;
}
export interface ApiShowWorkflowRouteGetApiV1WorkflowsIdResponseData extends JsonObject {
  "id": string;
  "name": string;
  "slug": string;
  "flags": string[];
  "acquire_flags": string[];
  "priority": number;
  "entity_type": string;
  "team_id": string | null;
  "is_default": boolean;
  "is_active": boolean;
  "daily_quota": number;
  "version": number;
  "can_create_lead": boolean;
  "actions": ApiShowWorkflowRouteGetApiV1WorkflowsIdResponseDataActions[];
  "hint": string | null;
  "created_at": string;
  "updated_at": string;
}
export type ApiShowWorkflowRouteGetApiV1WorkflowsIdResponse = import("./types.js").CrmApiResponse<ApiShowWorkflowRouteGetApiV1WorkflowsIdResponseData>;

/** Backend request type: UpdateWorkflowRequest. */
export type ApiUpdateWorkflowRoutePatchApiV1WorkflowsIdInput = import("./contracts.types.js").CrmWorkflowUpdateInput;
/** Backend response type: WorkflowResponse. */
export type ApiUpdateWorkflowRoutePatchApiV1WorkflowsIdResponseDataActionsKind = "internal" | "external";
export interface ApiUpdateWorkflowRoutePatchApiV1WorkflowsIdResponseDataActions extends JsonObject {
  "key": string;
  "kind": ApiUpdateWorkflowRoutePatchApiV1WorkflowsIdResponseDataActionsKind;
  "form": string;
  "required": boolean;
}
export interface ApiUpdateWorkflowRoutePatchApiV1WorkflowsIdResponseData extends JsonObject {
  "id": string;
  "name": string;
  "slug": string;
  "flags": string[];
  "acquire_flags": string[];
  "priority": number;
  "entity_type": string;
  "team_id": string | null;
  "is_default": boolean;
  "is_active": boolean;
  "daily_quota": number;
  "version": number;
  "can_create_lead": boolean;
  "actions": ApiUpdateWorkflowRoutePatchApiV1WorkflowsIdResponseDataActions[];
  "hint": string | null;
  "created_at": string;
  "updated_at": string;
}
export type ApiUpdateWorkflowRoutePatchApiV1WorkflowsIdResponse = import("./types.js").CrmApiResponse<ApiUpdateWorkflowRoutePatchApiV1WorkflowsIdResponseData>;

/** Backend response type: Vec<WorkflowAssignment>. */
export interface ApiListWorkflowAssignmentsGetResponseItem extends JsonObject {
  "id": string;
  "workflow_id": string;
  "team_id": string | null;
  "user_id": string | null;
  "created_by": string;
  "created_at": string;
}
export type ApiListWorkflowAssignmentsGetResponse = import("./types.js").CrmApiResponse<ApiListWorkflowAssignmentsGetResponseItem[]>;

/** Backend request type: CreateWorkflowAssignment. */
export interface ApiCreateWorkflowAssignmentPostInput extends JsonObject {
  "team_id"?: string | null;
  "user_id"?: string | null;
}
/** Backend response type: WorkflowAssignment. */
export interface ApiCreateWorkflowAssignmentPostResponseData extends JsonObject {
  "id": string;
  "workflow_id": string;
  "team_id": string | null;
  "user_id": string | null;
  "created_by": string;
  "created_at": string;
}
export type ApiCreateWorkflowAssignmentPostResponse = import("./types.js").CrmApiResponse<ApiCreateWorkflowAssignmentPostResponseData>;

/** Backend response type: DeletionResult. */
export interface ApiDeleteWorkflowAssignmentDeleteResponseData extends JsonObject {
  "id": string;
  "deleted": boolean;
}
export type ApiDeleteWorkflowAssignmentDeleteResponse = import("./types.js").CrmApiResponse<ApiDeleteWorkflowAssignmentDeleteResponseData>;

/** Backend query type: ListQuery. */
export type ApiListWorkflowNodesRouteGetQuery = import("./contracts.types.js").CrmEntitySortQuery;
/** Backend response type: Vec<WorkflowNodeResponse>. */
export interface ApiListWorkflowNodesRouteGetResponseItem extends JsonObject {
  "id": string;
  "lead_count": number;
  "name": string;
  "slug": string;
  "priority": number;
  "probability": number;
  "stage_type": string;
  "sla_minutes": number | null;
  "is_active": boolean;
  "workflow_id": string;
  "is_draggable_in": boolean;
  "is_draggable_out": boolean;
  "actions": JsonValue | null;
  "auto_win": boolean;
  "created_at": string;
  "updated_at": string;
}
export type ApiListWorkflowNodesRouteGetResponse = import("./types.js").CrmApiResponse<ApiListWorkflowNodesRouteGetResponseItem[]>;

/** Backend request type: CreateWorkflowNodeRequest. */
export type ApiCreateWorkflowNodeRoutePostApiV1WorkflowsWorkflowIdNodesInput = import("./contracts.types.js").CrmWorkflowNodeCreateInput;
/** Backend response type: WorkflowNodeResponse. */
export interface ApiCreateWorkflowNodeRoutePostApiV1WorkflowsWorkflowIdNodesResponseData extends JsonObject {
  "id": string;
  "name": string;
  "slug": string;
  "priority": number;
  "probability": number;
  "stage_type": string;
  "sla_minutes": number | null;
  "is_active": boolean;
  "workflow_id": string;
  "is_draggable_in": boolean;
  "is_draggable_out": boolean;
  "actions": JsonValue | null;
  "auto_win": boolean;
  "created_at": string;
  "updated_at": string;
}
export type ApiCreateWorkflowNodeRoutePostApiV1WorkflowsWorkflowIdNodesResponse = import("./types.js").CrmApiResponse<ApiCreateWorkflowNodeRoutePostApiV1WorkflowsWorkflowIdNodesResponseData>;

/** Backend response type: DeletionResult. */
export interface ApiDeleteWorkflowNodeRouteDeleteResponseData extends JsonObject {
  "id": string;
  "deleted": boolean;
}
export type ApiDeleteWorkflowNodeRouteDeleteResponse = import("./types.js").CrmApiResponse<ApiDeleteWorkflowNodeRouteDeleteResponseData>;

/** Backend response type: WorkflowNodeResponse. */
export interface ApiShowWorkflowNodeRouteGetResponseData extends JsonObject {
  "id": string;
  "lead_count": number;
  "name": string;
  "slug": string;
  "priority": number;
  "probability": number;
  "stage_type": string;
  "sla_minutes": number | null;
  "is_active": boolean;
  "workflow_id": string;
  "is_draggable_in": boolean;
  "is_draggable_out": boolean;
  "actions": JsonValue | null;
  "auto_win": boolean;
  "created_at": string;
  "updated_at": string;
}
export type ApiShowWorkflowNodeRouteGetResponse = import("./types.js").CrmApiResponse<ApiShowWorkflowNodeRouteGetResponseData>;

/** Backend request type: UpdateWorkflowNodeRequest. */
export type ApiUpdateWorkflowNodeRoutePatchInput = import("./contracts.types.js").CrmWorkflowNodeUpdateInput;
/** Backend response type: WorkflowNodeResponse. */
export interface ApiUpdateWorkflowNodeRoutePatchResponseData extends JsonObject {
  "id": string;
  "name": string;
  "slug": string;
  "priority": number;
  "probability": number;
  "stage_type": string;
  "sla_minutes": number | null;
  "is_active": boolean;
  "workflow_id": string;
  "is_draggable_in": boolean;
  "is_draggable_out": boolean;
  "actions": JsonValue | null;
  "auto_win": boolean;
  "created_at": string;
  "updated_at": string;
}
export type ApiUpdateWorkflowNodeRoutePatchResponse = import("./types.js").CrmApiResponse<ApiUpdateWorkflowNodeRoutePatchResponseData>;

/** Backend response type: Vec<WorkflowResponse>. */
export type ApiMemberWorkflowsGetResponseItemActionsKind = "internal" | "external";
export interface ApiMemberWorkflowsGetResponseItemActions extends JsonObject {
  "key": string;
  "kind": ApiMemberWorkflowsGetResponseItemActionsKind;
  "form": string;
  "required": boolean;
}
export interface ApiMemberWorkflowsGetResponseItem extends JsonObject {
  "id": string;
  "name": string;
  "slug": string;
  "flags": string[];
  "acquire_flags": string[];
  "priority": number;
  "entity_type": string;
  "team_id": string | null;
  "is_default": boolean;
  "is_active": boolean;
  "daily_quota": number;
  "version": number;
  "can_create_lead": boolean;
  "actions": ApiMemberWorkflowsGetResponseItemActions[];
  "hint": string | null;
  "created_at": string;
  "updated_at": string;
}
export type ApiMemberWorkflowsGetResponse = import("./types.js").CrmApiResponse<ApiMemberWorkflowsGetResponseItem[]>;

/** Backend query type: super::types::WorklogListQuery. */
export type ApiWorklogsGetQuery = import("./contracts.types.js").CrmEntitySortQuery;
/** Backend response type: Vec<WorklogResponse>. */
export interface ApiWorklogsGetResponseItem extends JsonObject {
  "id": string;
  "log_type": string;
  "assignee_id": string;
  "profile_id": string;
  "start_date": string;
  "duration": number;
  "description": string | null;
  "created_at": string;
  "updated_at": string;
}
export type ApiWorklogsGetResponse = import("./types.js").CrmApiResponse<ApiWorklogsGetResponseItem[]>;

/** Backend response type: raw-response. */
export type ApiSettingsGetResponse = Awaited<ReturnType<import("./monitor.js").CrmAutomationMonitor["settings"]>>["data"];

/** Backend request type: UpdateWorkspace. */
export type ApiUpdateWorkspacePatchInput = import("./contracts.types.js").CrmWorkspaceUpdateInput;
/** Backend response type: Workspace. */
export interface ApiUpdateWorkspacePatchResponseData extends JsonObject {
  "id": string;
  "name": string;
  "locale": string;
  "timezone": string;
  "currency": string;
  "ai_mode": string;
  "project_id": string | null;
  "project_owner_user_id": string | null;
  "agentic_enabled": boolean;
  "settings": JsonValue;
  "version": number;
}
export type ApiUpdateWorkspacePatchResponse = import("./types.js").CrmApiResponse<ApiUpdateWorkspacePatchResponseData>;

/** Backend response type: api. */
export type RouterStatusRouteGetHealthResponse = import("./types.js").CrmHealthResponse;

/** Backend response type: api. */
export type RouterStatusRouteGetLivezResponse = import("./types.js").CrmHealthResponse;

/** Backend response type: api. */
export type RouterReadinessRouteGetResponse = import("./types.js").CrmReadinessResponse;

/** Backend response type: api. */
export type RouterStatusRouteGetUpResponse = import("./types.js").CrmHealthResponse;
