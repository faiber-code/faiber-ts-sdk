import type { ApiEnvelope, BackendJson, JsonObject, JsonValue, QueryParams, QueryValue } from "@faiber/sdk-core";

/** Generated route contracts. Dynamic payload members remain JSON-safe and are documented with their Rust source type. */
/** Backend response type: serde_json::Value. */
export type RoutesOpenapiGetResponse = import("@faiber/sdk-core").ServiceOpenApiDocument;

/** Backend query type: AccessQuery. */
export interface RoutesEffectiveAccessGetQuery extends QueryParams {
  "team_id"?: string | null;
  "project_id"?: string | null;
  "work_item_id"?: string | null;
}
/** Backend response type: EffectiveAccess. */
export interface RoutesEffectiveAccessGetResponseData extends JsonObject {
  "user_id": string;
  "workspace_id": string;
  "team_id": string | null;
  "project_id": string | null;
  "work_item_id": string | null;
  "capabilities": string[];
}
export interface RoutesEffectiveAccessGetResponse extends ApiEnvelope<RoutesEffectiveAccessGetResponseData> {
}

/** Backend request type: AgentProposalInput. */
export interface RoutesCreateAgentProposalPostInput extends JsonObject {
  "project_id": string;
  "work_item_id"?: string | null;
  "operation": string;
  "payload": JsonValue;
}
/** Backend response type: raw-response. */
export type RoutesCreateAgentProposalPostResponse = import("./types.js").TaskResponse<import("./types.js").AgentProposal>;

/** Backend response type: serde_json::Value. */
export type RoutesApproveAgentProposalPostResponse = import("./types.js").TaskResponse<import("./types.js").ApprovedAgentProposal>;

/** Backend request type: WorkspaceQuery. */
export type RoutesQueryPostInput = import("./workspace.js").WorkspaceQuery;
/** Backend response type: Value. */
export type RoutesQueryPostResponse = import("./types.js").TaskResponse<import("./workspace.js").WorkspaceQueryResult>;

/** Backend response type: serde_json::Value. */
export type RoutesRemoveDeleteApiV1AttachmentsIdResponse = import("./types.js").TaskResponse<import("./collaboration.js").DeletedAttachment>;

/** Backend response type: Attachment. */
export type RoutesStatusGetApiV1AttachmentsIdResponse = import("./types.js").TaskResponse<import("./collaboration.js").TaskAttachment>;

/** Backend request type: multipart/form-data. */
export type RoutesContentPutInput = FormData;
/** Backend response type: Attachment. */
export type RoutesContentPutResponse = import("./types.js").TaskResponse<import("./collaboration.js").TaskAttachment>;

/** Backend response type: raw-response. */
export type RoutesDownloadGetResponse = ArrayBuffer | Uint8Array;

/** Backend query type: undefined. */
export type CampaignsProxyAnyApiV1CampaignAssignmentsQuery = NonNullable<Parameters<import("./campaigns.js").RewardsApi["work"]>[0]>;
/** Backend response type: raw-response. */
export type CampaignsProxyAnyApiV1CampaignAssignmentsResponse = Awaited<ReturnType<import("./campaigns.js").RewardsApi["work"]>>["data"];

/** Backend response type: raw-response. */
export type CampaignsProxyAnyApiV1CampaignAssignmentsIdResponse = Awaited<ReturnType<import("./campaigns.js").RewardsApi["assignment"]>>["data"];

/** Backend request type: multipart/form-data. */
export type CampaignsProxyAnyApiV1CampaignAssignmentsIdFilesInput = Parameters<import("./campaigns.js").RewardsApi["upload"]>[1];
/** Backend response type: raw-response. */
export type CampaignsProxyAnyApiV1CampaignAssignmentsIdFilesResponse = Awaited<ReturnType<import("./campaigns.js").RewardsApi["upload"]>>["data"];

/** Backend request type: multipart/form-data. */
export type CampaignsProxyAnyApiV1CampaignAssignmentsIdReviewInput = Parameters<import("./campaigns.js").RewardsApi["review"]>[1];
/** Backend response type: raw-response. */
export type CampaignsProxyAnyApiV1CampaignAssignmentsIdReviewResponse = Awaited<ReturnType<import("./campaigns.js").RewardsApi["review"]>>["data"];

/** Backend request type: multipart/form-data. */
export type CampaignsProxyAnyApiV1CampaignAssignmentsIdSubmitInput = Parameters<import("./campaigns.js").RewardsApi["submit"]>[1];
/** Backend response type: raw-response. */
export type CampaignsProxyAnyApiV1CampaignAssignmentsIdSubmitResponse = Awaited<ReturnType<import("./campaigns.js").RewardsApi["submit"]>>["data"];

/** Backend response type: raw-response. */
export type CampaignsProxyAnyApiV1CampaignFilesIdResponse = Awaited<ReturnType<import("./campaigns.js").RewardsApi["file"]>>["data"];

/** Backend request type: multipart/form-data. */
export type CampaignsProxyAnyApiV1CampaignJobsIdStartInput = Parameters<import("./campaigns.js").RewardsApi["startJob"]>[1];
/** Backend response type: raw-response. */
export type CampaignsProxyAnyApiV1CampaignJobsIdStartResponse = Awaited<ReturnType<import("./campaigns.js").RewardsApi["startJob"]>>["data"];

/** Backend request type: multipart/form-data. */
export type CampaignsProxyAnyApiV1CampaignsInput = Parameters<import("./campaigns.js").RewardsApi["createCampaign"]>[0];
/** Backend query type: undefined. */
export type CampaignsProxyAnyApiV1CampaignsQuery = NonNullable<Parameters<import("./campaigns.js").RewardsApi["campaigns"]>[0]>;
/** Backend response type: raw-response. */
export type CampaignsProxyAnyApiV1CampaignsResponse = Awaited<ReturnType<import("./campaigns.js").RewardsApi["campaigns"]>>["data"] | Awaited<ReturnType<import("./campaigns.js").RewardsApi["createCampaign"]>>["data"];

/** Backend request type: multipart/form-data. */
export type CampaignsProxyAnyApiV1CampaignsIdInput = Parameters<import("./campaigns.js").RewardsApi["changeCampaign"]>[1];
/** Backend response type: raw-response. */
export type CampaignsProxyAnyApiV1CampaignsIdResponse = Awaited<ReturnType<import("./campaigns.js").RewardsApi["campaign"]>>["data"] | Awaited<ReturnType<import("./campaigns.js").RewardsApi["changeCampaign"]>>["data"];

/** Backend request type: multipart/form-data. */
export type CampaignsProxyAnyApiV1CampaignsIdJobsInput = Parameters<import("./campaigns.js").RewardsApi["addJob"]>[1];
/** Backend response type: raw-response. */
export type CampaignsProxyAnyApiV1CampaignsIdJobsResponse = Awaited<ReturnType<import("./campaigns.js").RewardsApi["addJob"]>>["data"];

/** Backend response type: serde_json::Value. */
export type RoutesConfigGetApiV1CollaborationConfigResponse = import("./types.js").TaskResponse<import("./collaboration.js").CollaborationConfig>;

/** Backend response type: raw-response. */
export type CommunityProxyGetApiV1CommunityGiftsResponse = import("./community.js").CommunityResponse<import("./community.js").CommunityGiftCatalog>;

/** Backend response type: raw-response. */
export type CommunityProxyGetApiV1CommunityMeResponse = import("./community.js").CommunityResponse<import("./community.js").CommunitySelf>;

/** Backend request type: multipart/form-data. */
export type CommunityProxyPostApiV1CommunityMeAnalyzeInput = import("./community.js").CommunityAnalysisInput;
/** Backend response type: raw-response. */
export type CommunityProxyPostApiV1CommunityMeAnalyzeResponse = import("./community.js").CommunityResponse<import("./community.js").CommunityAnalysis>;

/** Backend request type: multipart/form-data. */
export type CommunityProxyPostApiV1CommunityMePublishInput = import("./community.js").CommunityVisibilityInput;
/** Backend response type: raw-response. */
export type CommunityProxyPostApiV1CommunityMePublishResponse = import("./community.js").CommunityResponse<import("./community.js").CommunityVisibility>;

/** Backend response type: raw-response. */
export type CommunityProxyGetApiV1CommunityMessagesResponse = import("./community.js").CommunityResponse<import("./community.js").CommunityInbox>;

/** Backend query type: undefined. */
export type CommunityProxyGetApiV1CommunityPeopleQuery = import("./community.js").CommunityPeopleQuery;
/** Backend response type: raw-response. */
export type CommunityProxyGetApiV1CommunityPeopleResponse = import("./community.js").CommunityResponse<import("./community.js").CommunityPeople>;

/** Backend response type: raw-response. */
export type CommunityProxyGetApiV1CommunityPeopleIdResponse = import("./community.js").CommunityResponse<import("./community.js").CommunityPerson>;

/** Backend request type: multipart/form-data. */
export type CommunityProxyPostApiV1CommunityPeopleIdAskInput = import("./community.js").CommunityQuestionInput;
/** Backend response type: raw-response. */
export type CommunityProxyPostApiV1CommunityPeopleIdAskResponse = import("./community.js").CommunityResponse<import("./community.js").CommunityAnswer>;

/** Backend request type: multipart/form-data. */
export type CommunityProxyPostApiV1CommunityPeopleIdBlockInput = import("./community.js").CommunityToggleInput;
/** Backend response type: raw-response. */
export type CommunityProxyPostApiV1CommunityPeopleIdBlockResponse = import("./community.js").CommunityResponse<import("./community.js").CommunityBlock>;

/** Backend request type: multipart/form-data. */
export type CommunityProxyPostApiV1CommunityPeopleIdGiftsInput = import("./community.js").CommunityGiftInput;
/** Backend response type: raw-response. */
export type CommunityProxyPostApiV1CommunityPeopleIdGiftsResponse = import("./community.js").CommunityResponse<import("./community.js").CommunityGiftReceipt>;

/** Backend request type: multipart/form-data. */
export type CommunityProxyPostApiV1CommunityPeopleIdInterestInput = import("./community.js").CommunityToggleInput;
/** Backend response type: raw-response. */
export type CommunityProxyPostApiV1CommunityPeopleIdInterestResponse = import("./community.js").CommunityResponse<import("./community.js").CommunityInterest>;

/** Backend query type: undefined. */
export type CommunityProxyGetApiV1CommunityPeopleIdMessagesQuery = import("./community.js").CommunityMessagesQuery;
/** Backend response type: raw-response. */
export type CommunityProxyGetApiV1CommunityPeopleIdMessagesResponse = import("./community.js").CommunityResponse<import("./community.js").CommunityMessagePage>;

/** Backend request type: multipart/form-data. */
export type CommunityProxyPostApiV1CommunityPeopleIdMessagesInput = import("./community.js").CommunityMessageInput;
/** Backend response type: raw-response. */
export type CommunityProxyPostApiV1CommunityPeopleIdMessagesResponse = import("./community.js").CommunityResponse<import("./community.js").CommunityMessage>;

/** Backend request type: multipart/form-data. */
export type CommunityProxyPostApiV1CommunityPeopleIdMessagesMessageIdDeleteInput = import("./community.js").CommunityMessageDeleteInput;
/** Backend response type: raw-response. */
export type CommunityProxyPostApiV1CommunityPeopleIdMessagesMessageIdDeleteResponse = import("./community.js").CommunityResponse<import("./community.js").CommunityMessage>;

/** Backend request type: multipart/form-data. */
export type CommunityProxyPostApiV1CommunityPeopleIdMessagesMessageIdEditInput = import("./community.js").CommunityMessageEditInput;
/** Backend response type: raw-response. */
export type CommunityProxyPostApiV1CommunityPeopleIdMessagesMessageIdEditResponse = import("./community.js").CommunityResponse<import("./community.js").CommunityMessage>;

/** Backend request type: multipart/form-data. */
export type CommunityProxyPostApiV1CommunityPeopleIdMessagesMessageIdReactionInput = import("./community.js").CommunityMessageReactionInput;
/** Backend response type: raw-response. */
export type CommunityProxyPostApiV1CommunityPeopleIdMessagesMessageIdReactionResponse = import("./community.js").CommunityResponse<import("./community.js").CommunityMessage>;

/** Backend response type: stream. */
export type RoutesEventsGetResponse = import("./types.js").TaskEventStreamBody;

/** Backend response type: Value. */
export type FeedbackCapabilitiesGetApiV1FaiberFeedbackCapabilitiesResponse = import("./types.js").TaskResponse<import("./bridge-contracts.js").DeveloperFeedbackCapabilities>;

/** Backend query type: SearchQuery. */
export type FeedbackIndexGetApiV1FaiberFeedbackRequestsQuery = import("./bridge-contracts.js").DeveloperFeedbackQuery;
/** Backend response type: RequestPage. */
export type FeedbackIndexGetApiV1FaiberFeedbackRequestsResponse = import("./types.js").TaskResponse<import("./bridge-contracts.js").DeveloperFeedbackPage>;

/** Backend response type: RequestDetail. */
export type FeedbackShowGetApiV1FaiberFeedbackRequestsIdResponse = import("./types.js").TaskResponse<import("./bridge-contracts.js").DeveloperFeedbackDetail>;

/** Backend response type: Value. */
export type FeedbackAssigneesGetResponse = import("./types.js").TaskResponse<import("./feedback.js").FeedbackAssignees>;

/** Backend request type: InitializeAttachment. */
export type FeedbackInitializePostInput = import("./feedback.js").InitializeFeedbackAttachment;
/** Backend response type: AttachmentView. */
export type FeedbackInitializePostResponse = import("./types.js").TaskResponse<import("./feedback.js").FeedbackAttachment>;

/** Backend response type: AttachmentView. */
export type FeedbackCompletePostResponse = import("./types.js").TaskResponse<import("./feedback.js").FeedbackAttachment>;

/** Backend request type: binary byte stream. */
export type FeedbackUploadPutInput = Blob | ArrayBuffer | ArrayBufferView;
/** Backend response type: AttachmentView. */
export type FeedbackUploadPutResponse = import("./types.js").TaskResponse<import("./feedback.js").FeedbackAttachment>;

/** Backend response type: Value. */
export type FeedbackCapabilitiesGetResponse = import("./types.js").TaskResponse<import("./feedback.js").FeedbackCapabilities>;

/** Backend response type: Value. */
export type FeedbackGetPolicyGetResponse = import("./types.js").TaskResponse<import("./feedback.js").FeedbackPolicyResult>;

/** Backend request type: FeedbackPolicy. */
export type FeedbackPutPolicyPutInput = import("./feedback.js").FeedbackPolicy;
/** Backend response type: Value. */
export type FeedbackPutPolicyPutResponse = import("./types.js").TaskResponse<import("./feedback.js").FeedbackPolicyResult>;

/** Backend query type: ListQuery. */
export type FeedbackIndexGetQuery = import("./feedback.js").FeedbackListQuery;
/** Backend response type: RequestPage. */
export type FeedbackIndexGetResponse = import("./types.js").TaskResponse<import("./feedback.js").FeedbackPage>;

/** Backend request type: SubmitRequest. */
export type FeedbackCreatePostInput = import("./feedback.js").SubmitFeedbackRequest;
/** Backend response type: Value. */
export type FeedbackCreatePostResponse = import("./types.js").TaskResponse<import("./feedback.js").FeedbackRequest>;

/** Backend response type: RequestDetail. */
export type FeedbackShowGetResponse = import("./types.js").TaskResponse<import("./feedback.js").FeedbackDetail>;

/** Backend response type: raw-response. */
export type FeedbackContentGetResponse = ArrayBuffer | Uint8Array;

/** Backend request type: DecideRequest. */
export type FeedbackDecisionPostInput = import("./feedback.js").DecideFeedbackRequest;
/** Backend response type: Value. */
export type FeedbackDecisionPostResponse = import("./types.js").TaskResponse<import("./feedback.js").FeedbackRequest>;

/** Backend request type: UseGuestLink. */
export interface RoutesUseGuestLinkPostInput extends JsonObject {
  "token": string;
}
/** Backend response type: serde_json::Value. */
export type RoutesUseGuestLinkPostResponse = import("./types.js").TaskResponse<import("./wire.types.js").GuestLinkAccess>;

/** Backend response type: Value. */
export type FaiberSyncSettingsGetResponse = Awaited<ReturnType<import("./integrations.js").TaskIntegrationsApi["sync"]>>["data"];

/** Backend request type: Settings. */
export type FaiberSyncSavePutInput = Parameters<import("./integrations.js").TaskIntegrationsApi["saveSync"]>[1];
/** Backend response type: Value. */
export type FaiberSyncSavePutResponse = Awaited<ReturnType<import("./integrations.js").TaskIntegrationsApi["saveSync"]>>["data"];

/** Backend response type: Value. */
export type FaiberSyncRetryPostResponse = Awaited<ReturnType<import("./integrations.js").TaskIntegrationsApi["runSync"]>>["data"];

/** Backend request type: Notification. */
export type CampaignsNotificationPostInput = import("./bridge-contracts.js").CampaignNotificationInput;
/** Backend response type: Value. */
export type CampaignsNotificationPostResponse = import("./types.js").TaskResponse<import("./bridge-contracts.js").CampaignNotificationReceipt>;

/** Backend request type: Facts. */
export type CampaignsFactsPostInput = import("./bridge-contracts.js").CampaignReferralInput;
/** Backend response type: Value. */
export type CampaignsFactsPostResponse = import("./types.js").TaskResponse<import("./bridge-contracts.js").CampaignReferralFacts>;

/** Backend request type: Scope. */
export type CampaignsScopePostInput = import("./bridge-contracts.js").CampaignScopeInput;
/** Backend response type: Value. */
export type CampaignsScopePostResponse = import("./types.js").TaskResponse<import("./bridge-contracts.js").CampaignScopeResult>;

/** Backend query type: GiftQuery. */
export interface RoutesListGetQuery extends QueryParams {
  "page"?: number | null;
  "per_page"?: number | null;
  "search"?: string | null;
}
/** Backend response type: Value. */
export type RoutesListGetResponse = import("./types.js").TaskResponse<import("./wire.types.js").ManagedTrialGiftPage>;

/** Backend request type: CreateGift. */
export interface RoutesCreatePostApiV1InternalPlansGiftsInputLimits extends JsonObject {
  "tasks": number;
  "responses": number;
  "images"?: number;
  "shared_spaces": number;
  "members": number;
}
export interface RoutesCreatePostApiV1InternalPlansGiftsInput extends JsonObject {
  "request_id": string;
  "created_by": string;
  "max_uses"?: number;
  "label": string;
  "status": string;
  "expires_at": string;
  "limits": RoutesCreatePostApiV1InternalPlansGiftsInputLimits;
  "rotate_token"?: boolean;
}
/** Backend response type: Value. */
export type RoutesCreatePostApiV1InternalPlansGiftsResponse = import("./types.js").TaskResponse<import("./wire.types.js").ManagedTrialGift>;

/** Backend response type: Value. */
export type RoutesShowGetResponse = import("./types.js").TaskResponse<import("./wire.types.js").ManagedTrialGift>;

/** Backend request type: GiftSettings. */
export interface RoutesUpdatePutInputLimits extends JsonObject {
  "tasks": number;
  "responses": number;
  "images"?: number;
  "shared_spaces": number;
  "members": number;
}
export interface RoutesUpdatePutInput extends JsonObject {
  "max_uses"?: number;
  "label": string;
  "status": string;
  "expires_at": string;
  "limits": RoutesUpdatePutInputLimits;
  "rotate_token"?: boolean;
}
/** Backend response type: Value. */
export type RoutesUpdatePutResponse = import("./types.js").TaskResponse<import("./wire.types.js").ManagedTrialGift>;

/** Backend request type: ReserveInput. */
export type RoutesReserveInternalPostInputBucket = "storage_bytes" | "imports" | "research" | "audio_seconds";
export interface RoutesReserveInternalPostInput extends JsonObject {
  "id": string;
  "user_id": string;
  "project_id"?: string | null;
  "bucket": RoutesReserveInternalPostInputBucket;
  "units": number;
}
/** Backend response type: serde_json::Value. */
export type RoutesReserveInternalPostResponse = import("./types.js").TaskResponse<import("./wire.types.js").MemoryReservation>;

/** Backend request type: SettleInput. */
export type RoutesSettleInternalPostInputBucket = "storage_bytes" | "imports" | "research" | "audio_seconds";
export interface RoutesSettleInternalPostInput extends JsonObject {
  "completed_at"?: string | null;
  "user_id": string;
  "bucket": RoutesSettleInternalPostInputBucket;
  "completed_units": number;
}
/** Backend response type: serde_json::Value. */
export type RoutesSettleInternalPostResponse = import("./types.js").TaskResponse<import("./wire.types.js").MemorySettlement>;

/** Backend request type: Reserve. */
export type RoutesReservePostInputBucket = "tasks" | "images" | "responses";
export interface RoutesReservePostInput extends JsonObject {
  "id": string;
  "user_id": string;
  "project_id"?: string | null;
  "bucket"?: RoutesReservePostInputBucket;
}
/** Backend response type: Value. */
export type RoutesReservePostResponse = import("./types.js").TaskResponse<import("./wire.types.js").UsageReservation>;

/** Backend request type: Finish. */
export type RoutesFinishPostInputBucket = "tasks" | "images" | "responses";
export interface RoutesFinishPostInput extends JsonObject {
  "completed": boolean;
  "bucket"?: RoutesFinishPostInputBucket | null;
}
/** Backend response type: Value. */
export type RoutesFinishPostResponse = import("./types.js").TaskResponse<import("./wire.types.js").FinishedUsageReservation>;

/** Backend response type: Usage. */
export type RoutesOwnGetResponse = import("./types.js").TaskResponse<import("./collaboration.js").MemoryUsage>;

/** Backend query type: FolderQuery. */
export interface RoutesFoldersGetQuery extends QueryParams {
  "project_id": string;
}
/** Backend response type: Value. */
export type RoutesFoldersGetResponse = import("./types.js").TaskResponse<import("./workspace.js").NoteFolder[]>;

/** Backend response type: Value. */
export type RoutesGetGetApiV1NoteImportsIdResponse = import("./types.js").TaskResponse<import("./collaboration.js").NoteImportJob>;

/** Backend request type: Control. */
export type RoutesControlPostInput = import("./collaboration.js").ControlNoteImport;
/** Backend response type: Value. */
export type RoutesControlPostResponse = import("./types.js").TaskResponse<import("./collaboration.js").NoteImportJob>;

/** Backend request type: Apply. */
export type RoutesApplyPostApiV1NoteImportsIdApplyInput = import("./collaboration.js").ApplyNoteImport;
/** Backend response type: Value. */
export type RoutesApplyPostApiV1NoteImportsIdApplyResponse = import("./types.js").TaskResponse<import("./collaboration.js").NoteImportJob>;

/** Backend request type: SetCover. */
export type RoutesCoverPutInput = import("./collaboration.js").SetNoteCover;
/** Backend response type: NoteMedia. */
export type RoutesCoverPutResponse = import("./types.js").TaskResponse<import("./collaboration.js").NoteMedia>;

/** Backend response type: Value. */
export type RoutesDocumentGetResponse = import("./types.js").TaskResponse<import("./wire.types.js").NoteDocument>;

/** Backend request type: Update. */
export type RoutesUpdatePostInput = import("./wire.types.js").SaveNoteDocument;
/** Backend response type: Value. */
export type RoutesUpdatePostResponse = import("./types.js").TaskResponse<import("./wire.types.js").NoteDocument>;

/** Backend request type: Create. */
export type RoutesCreatePostApiV1NotesIdImportsInput = import("./collaboration.js").StartNoteImport;
/** Backend response type: Value. */
export type RoutesCreatePostApiV1NotesIdImportsResponse = import("./types.js").TaskResponse<import("./collaboration.js").NoteImportJob>;

/** Backend response type: Value. */
export type RoutesStatusGetApiV1NotesIdIndexingResponse = import("./types.js").TaskResponse<import("./collaboration.js").NoteIndexing>;

/** Backend response type: Value. */
export type RoutesRetryPostResponse = import("./types.js").TaskResponse<import("./collaboration.js").NoteIndexing>;

/** Backend response type: NoteMedia. */
export type RoutesGetGetApiV1NotesIdMediaResponse = import("./types.js").TaskResponse<import("./collaboration.js").NoteMedia>;

/** Backend request type: AddMedia. */
export type RoutesAddPostInput = import("./collaboration.js").AddNoteMedia;
/** Backend response type: NoteMedia. */
export type RoutesAddPostResponse = import("./types.js").TaskResponse<import("./collaboration.js").NoteMedia>;

/** Backend request type: RemoveMedia. */
export type RoutesRemoveDeleteApiV1NotesIdMediaAttachmentInput = import("./collaboration.js").RemoveNoteMedia;
/** Backend response type: NoteMedia. */
export type RoutesRemoveDeleteApiV1NotesIdMediaAttachmentResponse = import("./types.js").TaskResponse<import("./collaboration.js").NoteMedia>;

/** Backend request type: Authorization. */
export interface RoutesAuthorizePostInput extends JsonObject {
  "socket_id": string;
  "channel_name": string;
}
/** Backend response type: Value. */
export type RoutesAuthorizePostResponse = import("./wire.types.js").NoteRealtimeAuthorization;

/** Backend response type: Value. */
export type RoutesConfigGetApiV1NotesIdRealtimeConfigResponse = import("./types.js").TaskResponse<import("./wire.types.js").NoteRealtimeConfig>;

/** Backend request type: CreateSource. */
export type RoutesCreatePostApiV1NotesIdSourceImportsInput = import("./collaboration.js").StartSourceImport;
/** Backend response type: Value. */
export type RoutesCreatePostApiV1NotesIdSourceImportsResponse = import("./types.js").TaskResponse<import("./collaboration.js").NoteImportJob>;

/** Backend query type: CatalogQuery. */
export type RoutesCatalogGetApiV1NotesDataCatalogQuery = import("./wire.types.js").NoteDataCatalogQuery;
/** Backend response type: Value. */
export type RoutesCatalogGetApiV1NotesDataCatalogResponse = import("./types.js").TaskResponse<import("./wire.types.js").NoteDataCatalog>;

/** Backend request type: Query. */
export type RoutesSearchPostInput = import("./collaboration.js").NoteKnowledgeQuery;
/** Backend response type: Value. */
export type RoutesSearchPostResponse = import("./types.js").TaskResponse<import("./collaboration.js").NoteKnowledgeResult>;

/** Backend response type: Value. */
export type RoutesGetPreferencesGetResponse = import("./types.js").TaskResponse<import("./wire.types.js").NotificationPreferences>;

/** Backend request type: NotificationPreferencesInput. */
export interface RoutesPutPreferencesPutInput extends JsonObject {
  "sms_enabled"?: boolean;
  "email_enabled"?: boolean;
}
/** Backend response type: Value. */
export type RoutesPutPreferencesPutResponse = import("./types.js").TaskResponse<import("./wire.types.js").NotificationPreferences>;

/** Backend response type: Value. */
export type RoutesCapabilitiesGetResponse = Awaited<ReturnType<import("./offline.js").TaskOfflineOperations["capabilities"]>>["data"];

/** Backend request type: Change. */
export type RoutesApplyPostApiV1OfflineSyncInput = Parameters<import("./offline.js").TaskOfflineOperations["apply"]>[0];
/** Backend response type: Value. */
export type RoutesApplyPostApiV1OfflineSyncResponse = Awaited<ReturnType<import("./offline.js").TaskOfflineOperations["apply"]>>["data"];

/** Backend request type: PerformancePolicyInput. */
export interface RoutesUpsertPerformancePolicyPutInput extends JsonObject {
  "month": string;
  "team_id"?: string | null;
  "user_id"?: string | null;
  "minimum_completed_tasks"?: number;
  "target_points"?: number;
  "estimate_capacity_hours"?: number | null;
}
/** Backend response type: serde_json::Value. */
export type RoutesUpsertPerformancePolicyPutResponse = import("./types.js").TaskResponse<import("./wire.types.js").PerformancePolicy>;

/** Backend response type: Value. */
export type RoutesPreferencesGetResponse = import("./types.js").TaskResponse<import("./workspace.js").PlanningPreferencesResult>;

/** Backend request type: PlanningPreferences. */
export type RoutesSavePreferencesPutInput = import("./workspace.js").PlanningPreferences;
/** Backend response type: Value. */
export type RoutesSavePreferencesPutResponse = import("./types.js").TaskResponse<import("./workspace.js").PlanningPreferencesResult>;

/** Backend query type: ScopeQuery. */
export interface RoutesGetGetApiV1PlansQuery extends QueryParams {
  "project_id"?: string | null;
}
/** Backend response type: Value. */
export type RoutesGetGetApiV1PlansResponse = import("./types.js").TaskResponse<import("./wire.types.js").PlanAccount>;

/** Backend query type: IncomeQuery. */
export interface RoutesIncomeGetQuery extends QueryParams {
  "from": string;
  "to": string;
  "plan"?: string | null;
  "page"?: number | null;
}
/** Backend response type: Value. */
export type RoutesIncomeGetResponse = import("./types.js").TaskResponse<import("./types.js").IncomeReportData>;

/** Backend request type: MemoryLimits. */
export type RoutesConfigurePutInput = import("./collaboration.js").PlanMemoryLimits;
/** Backend response type: MemoryLimits. */
export type RoutesConfigurePutResponse = import("./types.js").TaskResponse<import("./collaboration.js").PlanMemoryLimits>;

/** Backend query type: UsersQuery. */
export interface RoutesUsersGetQuery extends QueryParams {
  "user_ids": string;
}
/** Backend response type: Value. */
export type RoutesUsersGetResponse = import("./types.js").TaskResponse<import("./types.js").AdminUserPlansData>;

/** Backend response type: Value. */
export type RoutesAdminUserGetResponse = Awaited<ReturnType<import("./integrations.js").TaskIntegrationsApi["billing"]>>["data"];

/** Backend request type: AdminAdjustment. */
export type RoutesAdminAdjustPostInput = Parameters<import("./integrations.js").TaskIntegrationsApi["adjustBilling"]>[1];
/** Backend response type: Value. */
export type RoutesAdminAdjustPostResponse = Awaited<ReturnType<import("./integrations.js").TaskIntegrationsApi["adjustBilling"]>>["data"];

/** Backend request type: Checkout. */
export interface RoutesCheckoutPostInput extends JsonObject {
  "plan": string;
  "amount_toman"?: number | null;
  "activate_reserved"?: string | null;
  "expected_until"?: string | null;
  "request_id": string;
}
/** Backend response type: Value. */
export type RoutesCheckoutPostResponse = import("./types.js").TaskResponse<import("./wire.types.js").PlanCheckoutResult>;

/** Backend request type: Redeem. */
export interface RoutesRedeemPostInput extends JsonObject {
  "token": string;
}
/** Backend response type: Value. */
export type RoutesRedeemPostResponse = import("./types.js").TaskResponse<import("./wire.types.js").PlanRedeemed>;

/** Backend response type: Value. */
export type RoutesGiftPostResponse = import("./types.js").TaskResponse<import("./wire.types.js").PlanGiftToken>;

/** Backend response type: Value. */
export type RoutesActivatePostResponse = import("./types.js").TaskResponse<{ status:string }>;

/** Backend response type: MemoryLimits. */
export type RoutesCatalogGetApiV1PlansMemoryLimitsResponse = import("./types.js").TaskResponse<import("./collaboration.js").PlanMemoryLimits>;

/** Backend response type: Value. */
export type RoutesReconcilePostResponse = import("./types.js").TaskResponse<import("./wire.types.js").PlanReconcile>;

/** Backend query type: PointHistoryQuery. */
export interface RoutesPointHistoryGetQuery extends QueryParams {
  "month"?: string | null;
  "user_id"?: string | null;
  "limit"?: number | null;
}
/** Backend response type: Vec<serde_json::Value>. */
export type RoutesPointHistoryGetResponse = import("./types.js").TaskResponse<import("./wire.types.js").PointHistoryEntry[]>;

/** Backend query type: ProjectListQuery. */
export interface RoutesListProjectsGetQuery extends QueryParams {
  "cursor"?: string | null;
  "limit"?: number | null;
  "mode"?: QueryValue | null;
  "status"?: string | null;
  "q"?: string | null;
}
/** Backend response type: Vec<ProjectView>. */
export type RoutesListProjectsGetResponse = import("./types.js").TaskPageResponse<import("./types.js").Project>;

/** Backend request type: CreateProject. */
export type RoutesCreateProjectPostInput = import("./types.js").CreateProjectInput;
/** Backend response type: raw-response. */
export type RoutesCreateProjectPostResponse = import("./types.js").TaskResponse<import("./types.js").Project>;

/** Backend response type: raw-response. */
export type RoutesGetProjectGetResponse = import("./types.js").TaskResponse<import("./types.js").Project>;

/** Backend request type: UpdateProject. */
export type RoutesUpdateProjectPatchInput = import("./types.js").UpdateProjectInput;
/** Backend response type: raw-response. */
export type RoutesUpdateProjectPatchResponse = import("./types.js").TaskResponse<import("./types.js").Project>;

/** Backend response type: raw-response. */
export type RoutesOptionsGetResponse = Awaited<ReturnType<import("./board.js").TaskBoard["accessOptions"]>>["data"];

/** Backend response type: Workflow. */
export type RoutesGetGetApiV1ProjectsIdBoardWorkflowResponse = import("./types.js").TaskResponse<import("./collaboration.js").BoardWorkflow>;

/** Backend request type: SaveWorkflow. */
export type RoutesPutPutApiV1ProjectsIdBoardWorkflowInput = import("./collaboration.js").SaveBoardWorkflow;
/** Backend response type: Workflow. */
export type RoutesPutPutApiV1ProjectsIdBoardWorkflowResponse = import("./types.js").TaskResponse<import("./collaboration.js").BoardWorkflow>;

/** Backend response type: Value. */
export type RoutesProjectChecklistsGetResponse = import("./types.js").TaskResponse<import("./types.js").ChecklistSnapshot[]>;

/** Backend query type: HistoryQuery. */
export interface CampaignsReadGetQuery extends QueryParams {
  "before"?: string | null;
}
/** Backend response type: Value. */
export type CampaignsReadGetResponse = Awaited<ReturnType<import("./campaigns.js").RewardsApi["dox"]>>["data"] | Awaited<ReturnType<import("./space-rewards.js").SpaceRewardsApi["read"]>>["data"];

/** Backend request type: Input. */
export type CampaignsConfigurePostInput = Parameters<import("./space-rewards.js").SpaceRewardsApi["configure"]>[1];
/** Backend response type: Value. */
export type CampaignsConfigurePostResponse = Awaited<ReturnType<import("./space-rewards.js").SpaceRewardsApi["configure"]>>["data"];

/** Backend request type: ProductInput. */
export type CampaignsProductPostInput = Parameters<import("./space-rewards.js").SpaceRewardsApi["product"]>[1];
/** Backend response type: Value. */
export type CampaignsProductPostResponse = Awaited<ReturnType<import("./space-rewards.js").SpaceRewardsApi["product"]>>["data"];

/** Backend request type: PurchaseInput. */
export type CampaignsPurchasePostInput = Parameters<import("./space-rewards.js").SpaceRewardsApi["purchase"]>[1];
/** Backend response type: Value. */
export type CampaignsPurchasePostResponse = Awaited<ReturnType<import("./space-rewards.js").SpaceRewardsApi["purchase"]>>["data"];

/** Backend request type: GrantAccess. */
export interface RoutesGrantProjectAccessPostInput extends JsonObject {
  "user_id": string;
  "profile_key": string;
  "expires_at"?: string | null;
}
/** Backend response type: serde_json::Value. */
export type RoutesGrantProjectAccessPostResponse = import("./types.js").TaskResponse<import("./types.js").GrantProjectAccessResult>;

/** Backend response type: Value. */
export type RoutesMembersGetResponse = import("./types.js").TaskResponse<import("./types.js").ProjectMember[]>;

/** Backend response type: Value. */
export type RoutesRemoveMemberDeleteResponse = import("./types.js").TaskResponse<import("./types.js").RemovalResult>;

/** Backend response type: Usage. */
export type RoutesGetGetApiV1ProjectsIdMemoryUsageResponse = import("./types.js").TaskResponse<import("./collaboration.js").MemoryUsage>;

/** Backend query type: QueueQuery. */
export interface CampaignsQueueReadGetQuery extends QueryParams {
  "task"?: string | null;
}
/** Backend response type: Value. */
export type CampaignsQueueReadGetResponse = Awaited<ReturnType<import("./space-rewards.js").SpaceRewardsApi["queue"]>>["data"];

/** Backend request type: Decision. */
export type CampaignsDecidePostInput = Parameters<import("./space-rewards.js").SpaceRewardsApi["decide"]>[2];
/** Backend response type: Value. */
export type CampaignsDecidePostResponse = Awaited<ReturnType<import("./space-rewards.js").SpaceRewardsApi["decide"]>>["data"];

/** Backend query type: ListQuery. */
export type CampaignsListGetQuery = NonNullable<Parameters<import("./space-rewards.js").SpaceRewardsApi["tasks"]>[1]>;
/** Backend response type: Value. */
export type CampaignsListGetResponse = Awaited<ReturnType<import("./space-rewards.js").SpaceRewardsApi["tasks"]>>["data"];

/** Backend query type: TransactionQuery. */
export type CampaignsTransactionsGetQuery = NonNullable<Parameters<import("./space-rewards.js").SpaceRewardsApi["transactions"]>[1]>;
/** Backend response type: Value. */
export type CampaignsTransactionsGetResponse = Awaited<ReturnType<import("./space-rewards.js").SpaceRewardsApi["transactions"]>>["data"];

/** Backend query type: Filters. */
export interface RoutesGetGetApiV1ProjectsIdReportQuery extends QueryParams {
  "from": string;
  "to": string;
}
/** Backend response type: Report. */
export interface RoutesGetGetApiV1ProjectsIdReportResponseDataTasksTimes extends JsonObject {
  "user_id": string;
  "period_seconds": number;
  "total_seconds": number;
}
export interface RoutesGetGetApiV1ProjectsIdReportResponseDataTasks extends JsonObject {
  "id": string;
  "title": string;
  "status": string;
  "priority": string;
  "owner_id": string;
  "created_at": string;
  "due_at": string | null;
  "completed_at": string | null;
  "completed_by": string | null;
  "period_seconds": number;
  "total_seconds": number;
  "times": RoutesGetGetApiV1ProjectsIdReportResponseDataTasksTimes[];
  "history_available": boolean;
}
export interface RoutesGetGetApiV1ProjectsIdReportResponseData extends JsonObject {
  "project_id": string;
  "from": string;
  "to": string;
  "generated_at": string;
  "tasks": RoutesGetGetApiV1ProjectsIdReportResponseDataTasks[];
}
export interface RoutesGetGetApiV1ProjectsIdReportResponse extends ApiEnvelope<RoutesGetGetApiV1ProjectsIdReportResponseData> {
}

/** Backend response type: Vec<WorkflowStateView>. */
export interface RoutesWorkflowStatesGetResponseItem extends JsonObject {
  "key": string;
  "name": JsonValue;
  "category": string;
  "position": number;
  "wip_limit": number | null;
}
export interface RoutesWorkflowStatesGetResponse extends ApiEnvelope<RoutesWorkflowStatesGetResponseItem[]> {
}

/** Backend response type: raw-response. */
export type RoutesEnsurePersonalProjectPostResponse = import("./types.js").ProjectResponse;

/** Backend request type: CreateSharedProject. */
export interface RoutesCreateSharedProjectPostInput extends JsonObject {
  "name": string;
  "description"?: string;
}
/** Backend response type: raw-response. */
export type RoutesCreateSharedProjectPostResponse = import("./types.js").ProjectResponse;

/** Backend query type: ReportQuery. */
export interface RoutesReportSummaryGetQuery extends QueryParams {
  "project_id": string;
}
/** Backend response type: ReportSummary. */
export interface RoutesReportSummaryGetResponseData extends JsonObject {
  "total": number;
  "completed": number;
  "overdue": number;
  "in_progress": number;
  "completion_rate": number;
}
export interface RoutesReportSummaryGetResponse extends ApiEnvelope<RoutesReportSummaryGetResponseData> {
}

/** Backend query type: MonitoringQuery. */
export interface RoutesTeamMonitoringGetQuery extends QueryParams {
  "month"?: string | null;
  "team_id"?: string | null;
}
/** Backend response type: serde_json::Value. */
export type RoutesTeamMonitoringGetResponse = import("./types.js").TaskResponse<import("./wire.types.js").TeamMonitoring>;

/** Backend request type: ProposalInput. */
export type RoutesProposePostInput = import("./workspace.js").ReviewProposalInput;
/** Backend response type: Value. */
export type RoutesProposePostResponse = import("./types.js").TaskResponse<import("./workspace.js").ReviewProposal>;

/** Backend response type: Value. */
export type RoutesGetGetApiV1ReviewProposalsIdResponse = import("./types.js").TaskResponse<import("./workspace.js").ReviewProposal>;

/** Backend request type: ProposalInput. */
export type RoutesRevisePutInput = import("./workspace.js").ReviewProposalInput;
/** Backend response type: Value. */
export type RoutesRevisePutResponse = import("./types.js").TaskResponse<import("./workspace.js").ReviewProposal>;

/** Backend response type: Value. */
export type RoutesApplyPostApiV1ReviewProposalsIdApplyResponse = import("./types.js").TaskResponse<import("./workspace.js").ReviewProposal>;

/** Backend response type: Value. */
export type RoutesRefreshPostResponse = import("./types.js").TaskResponse<import("./workspace.js").ReviewProposal>;

/** Backend request type: ProposalInput. */
export type RoutesValidateProposalPostInput = import("./workspace.js").ReviewProposalInput;
/** Backend response type: Value. */
export type RoutesValidateProposalPostResponse = import("./types.js").TaskResponse<import("./workspace.js").ReviewPreviewResult>;

/** Backend response type: Value. */
export type CampaignsOverviewGetResponse = Awaited<ReturnType<import("./campaigns.js").RewardsApi["overview"]>>["data"];

/** Backend request type: Checkin. */
export type CampaignsCheckinPostInput = Parameters<import("./campaigns.js").RewardsApi["checkin"]>[0];
/** Backend response type: Value. */
export type CampaignsCheckinPostResponse = Awaited<ReturnType<import("./campaigns.js").RewardsApi["checkin"]>>["data"];

/** Backend request type: Purchase. */
export type CampaignsPackPostInput = Parameters<import("./campaigns.js").RewardsApi["buyPack"]>[0];
/** Backend response type: Value. */
export type CampaignsPackPostResponse = Awaited<ReturnType<import("./campaigns.js").RewardsApi["buyPack"]>>["data"];

/** Backend response type: Value. */
export type CampaignsReconcilePackPostResponse = Awaited<ReturnType<import("./campaigns.js").RewardsApi["reconcilePack"]>>["data"];

/** Backend request type: RefundPurchase. */
export type CampaignsRefundPackPostInput = Parameters<import("./campaigns.js").RewardsApi["refundPack"]>[1];
/** Backend response type: Value. */
export type CampaignsRefundPackPostResponse = Awaited<ReturnType<import("./campaigns.js").RewardsApi["refundPack"]>>["data"];

/** Backend request type: Purchase. */
export type CampaignsRedeemPostInput = Parameters<import("./campaigns.js").RewardsApi["redeem"]>[0];
/** Backend response type: Value. */
export type CampaignsRedeemPostResponse = Awaited<ReturnType<import("./campaigns.js").RewardsApi["redeem"]>>["data"];

/** Backend request type: RiskAppeal. */
export type CampaignsRiskAppealPostInput = Parameters<import("./campaigns.js").RewardsApi["appealRisk"]>[0];
/** Backend response type: Value. */
export type CampaignsRiskAppealPostResponse = Awaited<ReturnType<import("./campaigns.js").RewardsApi["appealRisk"]>>["data"];

/** Backend query type: SprintListQuery. */
export interface RoutesListSprintsGetQuery extends QueryParams {
  "team_id"?: string | null;
  "project_id"?: string | null;
  "status"?: string | null;
}
/** Backend response type: Vec<SprintView>. */
export interface RoutesListSprintsGetResponseItem extends JsonObject {
  "id": string;
  "team_id": string;
  "project_id": string | null;
  "name": string;
  "goal": string;
  "status": string;
  "starts_at": string | null;
  "ends_at": string | null;
  "capacity": number | null;
  "version": number;
}
export interface RoutesListSprintsGetResponse extends ApiEnvelope<RoutesListSprintsGetResponseItem[]> {
}

/** Backend request type: CreateSprint. */
export interface RoutesCreateSprintPostInput extends JsonObject {
  "team_id": string;
  "project_id"?: string | null;
  "name": string;
  "goal"?: string;
  "starts_at"?: string | null;
  "ends_at"?: string | null;
  "capacity"?: number | null;
}
/** Backend response type: raw-response. */
export type RoutesCreateSprintPostResponse = import("./types.js").TaskResponse<import("./types.js").Sprint>;

/** Backend response type: raw-response. */
export type RoutesCompleteSprintPostResponse = import("./types.js").TaskResponse<import("./types.js").Sprint>;

/** Backend response type: raw-response. */
export type RoutesStartSprintPostResponse = import("./types.js").TaskResponse<import("./types.js").Sprint>;

/** Backend response type: Vec<TeamView>. */
export interface RoutesListTeamsGetResponseItem extends JsonObject {
  "id": string;
  "key": string;
  "name": string;
  "description": string;
  "status": string;
  "member_ids": string[];
  "version": number;
}
export interface RoutesListTeamsGetResponse extends ApiEnvelope<RoutesListTeamsGetResponseItem[]> {
}

/** Backend request type: CreateTeam. */
export interface RoutesCreateTeamPostInput extends JsonObject {
  "key": string;
  "name": string;
  "description"?: string;
  "member_ids"?: string[];
}
/** Backend response type: raw-response. */
export type RoutesCreateTeamPostResponse = import("./types.js").TaskResponse<import("./wire.types.js").Team>;

/** Backend response type: raw-response. */
export type RoutesGetTeamGetResponse = import("./types.js").TaskResponse<import("./wire.types.js").Team>;

/** Backend request type: UpdateTeam. */
export interface RoutesUpdateTeamPatchInput extends JsonObject {
  "name"?: string | null;
  "description"?: string | null;
  "status"?: string | null;
  "member_ids"?: string[] | null;
}
/** Backend response type: raw-response. */
export type RoutesUpdateTeamPatchResponse = import("./types.js").TaskResponse<import("./wire.types.js").Team>;

/** Backend query type: Period. */
export interface RoutesMetricsGetApiV1WorkBoardIdStatisticsQuery extends QueryParams {
  "edges": string;
  "mine"?: boolean;
}
/** Backend response type: raw-response. */
export type RoutesMetricsGetApiV1WorkBoardIdStatisticsResponse = Awaited<ReturnType<import("./board.js").TaskBoard["statistics"]>>["data"];

/** Backend request type: Search. */
export interface RoutesSearchPostApiV1WorkBoardSearchInput extends JsonObject {
  "project_id"?: string | null;
  "parent_id"?: string | null;
  "mine": boolean;
  "q"?: string | null;
  "priority"?: string | null;
  "focus"?: string | null;
  "page"?: number | null;
  "size"?: number | null;
  "board": boolean;
  "sort"?: string | null;
  "lane"?: string | null;
  "basis"?: string | null;
  "from"?: string | null;
  "before"?: string | null;
}
/** Backend response type: raw-response. */
export type RoutesSearchPostApiV1WorkBoardSearchResponse = Awaited<ReturnType<import("./board.js").TaskBoard["search"]>>["data"];

/** Backend query type: WorkItemListQuery. */
export interface RoutesListWorkItemsGetQuery extends QueryParams {
  "cursor"?: string | null;
  "limit"?: number | null;
  "project_id"?: string | null;
  "sprint_id"?: string | null;
  "owner_id"?: string | null;
  "team_id"?: string | null;
  "status"?: string | null;
  "q"?: string | null;
  "sort"?: string | null;
}
/** Backend response type: serde_json::Value. */
export type RoutesListWorkItemsGetResponse = import("./types.js").TaskPageResponse<import("./types.js").WorkItem>;

/** Backend request type: CreateWorkItem. */
export type RoutesCreateWorkItemPostInput = import("./types.js").CreateWorkItemInput;
/** Backend response type: raw-response. */
export type RoutesCreateWorkItemPostResponse = import("./types.js").TaskResponse<import("./types.js").WorkItem>;

/** Backend response type: no-content. */
export type RoutesRemoveWorkItemDeleteResponse = import("./wire.types.js").DeletedWorkItemResponse;

/** Backend query type: WorkItemDetailQuery. */
export interface RoutesGetWorkItemGetQuery extends QueryParams {
  "cursor"?: string | null;
}
/** Backend response type: raw-response. */
export type RoutesGetWorkItemGetResponse = import("./types.js").TaskResponse<import("./types.js").WorkItem>;

/** Backend request type: UpdateWorkItem. */
export type RoutesUpdateWorkItemPatchInput = import("./types.js").UpdateWorkItemInput;
/** Backend response type: raw-response. */
export type RoutesUpdateWorkItemPatchResponse = import("./types.js").TaskResponse<import("./types.js").WorkItem>;

/** Backend query type: ActivityQuery. */
export interface RoutesWorkItemActivityGetQuery extends QueryParams {
  "offset"?: number;
}
/** Backend response type: Vec<serde_json::Value>. */
export type RoutesWorkItemActivityGetResponse = import("./types.js").TaskResponse<import("./wire.types.js").WorkItemActivity[]>;

/** Backend request type: CreateUpload. */
export type RoutesCreatePostApiV1WorkItemsIdAttachmentsInput = import("./collaboration.js").CreateAttachment;
/** Backend response type: Attachment. */
export type RoutesCreatePostApiV1WorkItemsIdAttachmentsResponse = import("./types.js").TaskResponse<import("./collaboration.js").TaskAttachment>;

/** Backend response type: Value. */
export type RoutesWorkItemChecklistGetResponse = import("./types.js").TaskResponse<import("./types.js").ChecklistSnapshot>;

/** Backend request type: ChecklistInput. */
export interface RoutesReplaceChecklistPutInputItems extends JsonObject {
  "id": string;
  "title": string;
  "done": boolean;
}
export interface RoutesReplaceChecklistPutInput extends JsonObject {
  "items": RoutesReplaceChecklistPutInputItems[];
}
/** Backend response type: Value. */
export type RoutesReplaceChecklistPutResponse = import("./types.js").TaskResponse<import("./types.js").ChecklistResult>;

/** Backend response type: Vec<CommentView>. */
export interface RoutesListCommentsGetResponseItemAttachments extends JsonObject {
  "id": string;
  "work_item_id": string;
  "filename": string;
  "content_type": string;
  "size_bytes": number;
  "source_page_path"?: string | null;
  "source_page_url"?: string | null;
  "status": string;
  "purpose": string;
  "version": number;
}
export interface RoutesListCommentsGetResponseItem extends JsonObject {
  "source_author_name"?: string | null;
  "id": string;
  "work_item_id": string;
  "author_id": string;
  "body": string;
  "mentions": string[];
  "version": number;
  "created_at": string;
  "attachments": RoutesListCommentsGetResponseItemAttachments[];
}
export interface RoutesListCommentsGetResponse extends ApiEnvelope<RoutesListCommentsGetResponseItem[]> {
}

/** Backend request type: CreateComment. */
export interface RoutesCreateCommentPostInput extends JsonObject {
  "body"?: string;
  "mentions"?: string[];
  "attachment_ids"?: string[];
  "request_id"?: string | null;
}
/** Backend response type: raw-response. */
export type RoutesCreateCommentPostResponse = import("./types.js").TaskResponse<import("./types.js").Comment>;

/** Backend response type: no-content. */
export type RoutesRemoveCommentDeleteResponse = void;

/** Backend request type: UpdateComment. */
export interface RoutesUpdateCommentPatchInput extends JsonObject {
  "body": string;
}
/** Backend response type: raw-response. */
export type RoutesUpdateCommentPatchResponse = Awaited<ReturnType<import("./index.js").TaskApi["updateComment"]>>["data"];

/** Backend query type: CommentPageQuery. */
export interface RoutesCommentPageGetQuery extends QueryParams {
  "before"?: string | null;
}
/** Backend response type: CommentPage. */
export type RoutesCommentPageGetResponse = import("./types.js").TaskResponse<import("./types.js").CommentPage>;

/** Backend response type: Vec<CommitLinkView>. */
export interface RoutesListCommitsGetResponseItem extends JsonObject {
  "id": string;
  "work_item_id": string;
  "linked_by": string;
  "sandbox_project": string;
  "commit_sha": string;
  "subject": string;
  "branch": string | null;
  "repository_label": string | null;
  "committed_at": string | null;
  "metadata": JsonValue;
  "created_at": string;
}
export interface RoutesListCommitsGetResponse extends ApiEnvelope<RoutesListCommitsGetResponseItem[]> {
}

/** Backend request type: AttachCommit. */
export interface RoutesAttachCommitPostInput extends JsonObject {
  "commit_sha": string;
  "subject"?: string;
  "branch"?: string | null;
  "repository_label"?: string | null;
  "committed_at"?: string | null;
  "metadata"?: JsonValue;
}
/** Backend response type: raw-response. */
export type RoutesAttachCommitPostResponse = import("./types.js").TaskResponse<import("./wire.types.js").CommitLink>;

/** Backend response type: Value. */
export type CampaignsTaskReadGetResponse = Awaited<ReturnType<import("./campaigns.js").RewardsApi["taskDoxState"]>>["data"] | Awaited<ReturnType<import("./space-rewards.js").SpaceRewardsApi["task"]>>["data"];

/** Backend request type: Input. */
export type CampaignsTaskChangePostInput = Parameters<import("./space-rewards.js").SpaceRewardsApi["changeTask"]>[1];
/** Backend response type: Value. */
export type CampaignsTaskChangePostResponse = Awaited<ReturnType<import("./space-rewards.js").SpaceRewardsApi["changeTask"]>>["data"];

/** Backend request type: PointEntryInput. */
export interface RoutesAddPointsPostInput extends JsonObject {
  "user_id": string;
  "entry_type": string;
  "points": number;
  "reason"?: string;
}
/** Backend response type: raw-response. */
export type RoutesAddPointsPostResponse = import("./types.js").TaskResponse<import("./wire.types.js").PointEntry>;

/** Backend response type: Value. */
export type RoutesRemoveDeleteApiV1WorkItemsIdReminderResponse = import("./types.js").TaskResponse<import("./types.js").RemovalResult>;

/** Backend response type: Value. */
export type RoutesGetGetApiV1WorkItemsIdReminderResponse = import("./types.js").TaskResponse<import("./types.js").Reminder | null>;

/** Backend request type: Input. */
export type RoutesPutPutApiV1WorkItemsIdReminderInput = import("./types.js").ReminderInput;
/** Backend response type: Value. */
export type RoutesPutPutApiV1WorkItemsIdReminderResponse = import("./types.js").TaskResponse<import("./types.js").Reminder>;

/** Backend request type: TransitionWorkItem. */
export interface RoutesTransitionWorkItemPostInput extends JsonObject {
  "status": string;
  "rank"?: string | null;
}
/** Backend response type: raw-response. */
export type RoutesTransitionWorkItemPostResponse = import("./types.js").TaskResponse<import("./types.js").WorkItem>;

/** Backend response type: Vec<WorkLogView>. */
export interface RoutesListWorkLogsGetResponseItem extends JsonObject {
  "id": string;
  "work_item_id": string;
  "author_id": string;
  "body": string;
  "minutes": number | null;
  "log_type": string;
  "created_at": string;
}
export interface RoutesListWorkLogsGetResponse extends ApiEnvelope<RoutesListWorkLogsGetResponseItem[]> {
}

/** Backend request type: CreateWorkLog. */
export interface RoutesCreateWorkLogPostInput extends JsonObject {
  "body": string;
  "minutes"?: number | null;
  "log_type"?: string;
}
/** Backend response type: raw-response. */
export type RoutesCreateWorkLogPostResponse = import("./types.js").TaskResponse<import("./wire.types.js").WorkLog>;

/** Backend response type: Vec<WorkSessionView>. */
export interface RoutesListWorkSessionsGetResponseItem extends JsonObject {
  "id": string;
  "workspace_id": string;
  "work_item_id": string;
  "user_id": string;
  "client_id": string;
  "state": string;
  "runtime_state": string;
  "started_at": string;
  "ended_at": string | null;
  "last_heartbeat_at": string;
  "active_seconds": number;
  "idle_seconds": number;
  "elapsed_seconds": number;
  "stop_reason": string | null;
  "metadata": JsonValue;
  "version": number;
}
export interface RoutesListWorkSessionsGetResponse extends ApiEnvelope<RoutesListWorkSessionsGetResponseItem[]> {
}

/** Backend request type: StartWorkSession. */
export interface RoutesStartWorkSessionPostInput extends JsonObject {
  "client_id": string;
  "metadata"?: JsonValue;
}
/** Backend response type: raw-response. */
export type RoutesStartWorkSessionPostResponse = import("./types.js").TaskResponse<import("./wire.types.js").StartedWorkSession>;

/** Backend request type: HeartbeatWorkSession. */
export interface RoutesHeartbeatWorkSessionPostInput extends JsonObject {
  "active_seconds"?: number;
  "idle_seconds"?: number;
  "state": string;
  "observed_at"?: string | null;
}
/** Backend response type: WorkSessionView. */
export interface RoutesHeartbeatWorkSessionPostResponseData extends JsonObject {
  "id": string;
  "workspace_id": string;
  "work_item_id": string;
  "user_id": string;
  "client_id": string;
  "state": string;
  "runtime_state": string;
  "started_at": string;
  "ended_at": string | null;
  "last_heartbeat_at": string;
  "active_seconds": number;
  "idle_seconds": number;
  "elapsed_seconds": number;
  "stop_reason": string | null;
  "metadata": JsonValue;
  "version": number;
}
export interface RoutesHeartbeatWorkSessionPostResponse extends ApiEnvelope<RoutesHeartbeatWorkSessionPostResponseData> {
}

/** Backend request type: StopWorkSession. */
export interface RoutesStopWorkSessionPostInput extends JsonObject {
  "reason"?: string | null;
}
/** Backend response type: WorkSessionView. */
export interface RoutesStopWorkSessionPostResponseData extends JsonObject {
  "id": string;
  "workspace_id": string;
  "work_item_id": string;
  "user_id": string;
  "client_id": string;
  "state": string;
  "runtime_state": string;
  "started_at": string;
  "ended_at": string | null;
  "last_heartbeat_at": string;
  "active_seconds": number;
  "idle_seconds": number;
  "elapsed_seconds": number;
  "stop_reason": string | null;
  "metadata": JsonValue;
  "version": number;
}
export interface RoutesStopWorkSessionPostResponse extends ApiEnvelope<RoutesStopWorkSessionPostResponseData> {
}

/** Backend response type: Vec<WorkSessionView>. */
export interface RoutesActiveWorkSessionsGetResponseItem extends JsonObject {
  "id": string;
  "workspace_id": string;
  "work_item_id": string;
  "user_id": string;
  "client_id": string;
  "state": string;
  "runtime_state": string;
  "started_at": string;
  "ended_at": string | null;
  "last_heartbeat_at": string;
  "active_seconds": number;
  "idle_seconds": number;
  "elapsed_seconds": number;
  "stop_reason": string | null;
  "metadata": JsonValue;
  "version": number;
}
export interface RoutesActiveWorkSessionsGetResponse extends ApiEnvelope<RoutesActiveWorkSessionsGetResponseItem[]> {
}

/** Backend response type: WorkspaceSummary. */
export interface RoutesWorkspaceGetResponseData extends JsonObject {
  "id": string;
  "sandbox_id": string;
  "name": string;
  "version": number;
}
export interface RoutesWorkspaceGetResponse extends ApiEnvelope<RoutesWorkspaceGetResponseData> {
}

/** Backend response type: raw-response. */
export type RoutesReadyGetHealthDependenciesResponse = import("./types.js").TaskResponse<import("./wire.types.js").Readiness>;

/** Backend response type: Health. */
export interface RoutesLiveGetResponseData extends JsonObject {
  "service": string;
  "version": string;
  "status": string;
}
export interface RoutesLiveGetResponse extends ApiEnvelope<RoutesLiveGetResponseData> {
}

/** Backend response type: raw-response. */
export type RoutesReadyGetHealthReadyResponse = import("./types.js").TaskResponse<import("./wire.types.js").Readiness>;

/** Backend response type: raw-response. */
export type RoutesMetricsGetResponse = string;
