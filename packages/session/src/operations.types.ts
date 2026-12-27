import type { ApiEnvelope, BackendJson, JsonObject, JsonValue, QueryParams, QueryValue } from "@faiber/sdk-core";

/** Generated route contracts. Dynamic payload members remain JSON-safe and are documented with their Rust source type. */
/** Backend response type: api. */
export type RouterStatusRouteGetResponse = import("@faiber/sdk-core").ServiceHealthResponse;

/** Backend request type: Grant. */
export interface TeacherWalletGrantPostInput extends JsonObject {
  "request_id": string;
  "amount_toman": number;
  "description": string;
}
/** Backend response type: serde_json::Value. */
export type TeacherWalletGrantPostResponse = ApiEnvelope<{credited:true}>;

/** Backend response type: serde_json::Value. */
export type TeacherWalletSummaryGetResponse = ApiEnvelope<{deposits_toman:number;usage_toman:number;grants_toman:number}>;

/** Backend response type: Price. */
export interface AttendancePricingReadGetResponseData extends JsonObject {
  "minute_rate_toman": number;
  "welcome_credit_toman": number | null;
  "version": number;
}
export interface AttendancePricingReadGetResponse extends ApiEnvelope<AttendancePricingReadGetResponseData> {
}

/** Backend request type: Price. */
export interface AttendancePricingUpdatePutInput extends JsonObject {
  "minute_rate_toman": number;
  "welcome_credit_toman"?: number | null;
  "version": number;
}
/** Backend response type: Price. */
export interface AttendancePricingUpdatePutResponseData extends JsonObject {
  "minute_rate_toman": number;
  "welcome_credit_toman": number | null;
  "version": number;
}
export interface AttendancePricingUpdatePutResponse extends ApiEnvelope<AttendancePricingUpdatePutResponseData> {
}

/** Backend response type: Branding. */
export type BrandingShowGetResponseData = import("./branding.types.js").SessionBranding;
export type BrandingShowGetResponse = import("@faiber/sdk-core").ApiEnvelope<import("./branding.types.js").SessionBranding>;

/** Backend request type: Branding. */
export type BrandingUpdatePutInput = import("./branding.types.js").SessionBrandingInput;
/** Backend response type: Branding. */
export type BrandingUpdatePutResponseData = import("./branding.types.js").SessionBranding;
export type BrandingUpdatePutResponse = import("@faiber/sdk-core").ApiEnvelope<import("./branding.types.js").SessionBranding>;

/** Backend request type: multipart/form-data. */
export type BrandingUploadPostInput = FormData;
/** Backend response type: serde_json::Value. */
export type BrandingUploadPostResponse = import("./reviewed-wire.js").SessionBrandingUploadResponse;

/** Backend response type: LiveKitConfigResponse. */
export interface ConfigurationLivekitConfigShowGetResponseData extends JsonObject {
  "livekit_url": string;
  "livekit_ws_url": string;
  "api_key": string;
  "has_api_secret": boolean;
  "egress_enabled": boolean;
  "egress_layout": string;
  "recording_prefix": string;
  "s3_endpoint": string;
  "audio_fetch_endpoint"?: string | null;
  "s3_region": string;
  "s3_bucket": string;
  "s3_access_key": string;
  "has_s3_secret_key": boolean;
  "s3_force_path_style": boolean;
  "agentic_url": string;
  "has_agentic_service_token": boolean;
  "audio_processing_enabled": boolean;
  "audio_model_ref": string | null;
  "audio_language": string;
  "chat_model_ref": string | null;
  "chat_assistant_id": string | null;
  "task_validation_model_ref": string | null;
  "archive_delay_minutes": number;
  "keep_recording_sources_with_gaps": boolean;
  "processing_window_start": string;
  "processing_window_end": string;
  "processing_concurrency": number;
  "processing_analysis_concurrency": number;
  "processing_catchup_after_hours": number;
}
export interface ConfigurationLivekitConfigShowGetResponse extends ApiEnvelope<ConfigurationLivekitConfigShowGetResponseData> {
}

/** Backend request type: LiveKitConfigUpdate. */
export interface ConfigurationLivekitConfigUpdatePutInput extends JsonObject {
  "livekit_url": string;
  "livekit_ws_url": string;
  "api_key": string;
  "api_secret"?: string | null;
  "egress_enabled": boolean;
  "egress_layout": string;
  "recording_prefix": string;
  "s3_endpoint": string;
  "audio_fetch_endpoint"?: string | null;
  "s3_region": string;
  "s3_bucket": string;
  "s3_access_key": string;
  "s3_secret_key"?: string | null;
  "s3_force_path_style": boolean;
  "agentic_url": string;
  "audio_processing_enabled"?: boolean;
  "audio_model_ref"?: string | null;
  "audio_language"?: string;
  "chat_model_ref"?: string | null;
  "chat_assistant_id"?: string | null;
  "task_validation_model_ref"?: string | null;
  "archive_delay_minutes": number;
  "keep_recording_sources_with_gaps"?: boolean | null;
  "processing_window_start": string;
  "processing_window_end": string;
  "processing_concurrency"?: number | null;
  "processing_analysis_concurrency"?: number | null;
  "processing_catchup_after_hours"?: number | null;
}
/** Backend response type: LiveKitConfigResponse. */
export interface ConfigurationLivekitConfigUpdatePutResponseData extends JsonObject {
  "livekit_url": string;
  "livekit_ws_url": string;
  "api_key": string;
  "has_api_secret": boolean;
  "egress_enabled": boolean;
  "egress_layout": string;
  "recording_prefix": string;
  "s3_endpoint": string;
  "audio_fetch_endpoint"?: string | null;
  "s3_region": string;
  "s3_bucket": string;
  "s3_access_key": string;
  "has_s3_secret_key": boolean;
  "s3_force_path_style": boolean;
  "agentic_url": string;
  "has_agentic_service_token": boolean;
  "audio_processing_enabled": boolean;
  "audio_model_ref": string | null;
  "audio_language": string;
  "chat_model_ref": string | null;
  "chat_assistant_id": string | null;
  "task_validation_model_ref": string | null;
  "archive_delay_minutes": number;
  "keep_recording_sources_with_gaps": boolean;
  "processing_window_start": string;
  "processing_window_end": string;
  "processing_concurrency": number;
  "processing_analysis_concurrency": number;
  "processing_catchup_after_hours": number;
}
export interface ConfigurationLivekitConfigUpdatePutResponse extends ApiEnvelope<ConfigurationLivekitConfigUpdatePutResponseData> {
}

/** Backend response type: serde_json::Value. */
export type ConfigurationLivekitCheckPostResponse = Awaited<ReturnType<import("./room-control.js").RoomControl["inspectConnection"]>>["data"];

/** Backend response type: crate::integration::models::IntegrationDocsResponse. */
export interface IntegrationIntegrationDocsShowGetResponseDataSteps extends JsonObject {
  "method": string;
  "path": string;
  "description": string;
}
export interface IntegrationIntegrationDocsShowGetResponseDataSnippets extends JsonObject {
  "language": string;
  "title": string;
  "code": string;
}
export interface IntegrationIntegrationDocsShowGetResponseData extends JsonObject {
  "api_base_path": string;
  "livekit_ws_url": string;
  "authentication": string;
  "steps": IntegrationIntegrationDocsShowGetResponseDataSteps[];
  "snippets": IntegrationIntegrationDocsShowGetResponseDataSnippets[];
}
export interface IntegrationIntegrationDocsShowGetResponse extends ApiEnvelope<IntegrationIntegrationDocsShowGetResponseData> {
}

/** Backend response type: Value. */
export type AssistantToolsToolSchemaGetResponse = import("./reviewed-wire.js").SessionToolSchemaResponse;

/** Backend query type: SessionQuery. */
export interface AssistantToolsListUserSessionsGetQuery extends QueryParams {
  "q"?: string | null;
  "limit"?: number | null;
}
/** Backend response type: Value. */
export type AssistantToolsListUserSessionsGetResponse = import("./reviewed-wire.js").SessionAssistantListResponse;

/** Backend response type: Value. */
export type AssistantToolsUserSessionDetailGetResponse = import("./reviewed-wire.js").SessionAssistantDetailResponse;

/** Backend request type: Usage. */
export type VideoUsageSettlePostInputKind = "video_storage" | "video_transcript";
export interface VideoUsageSettlePostInput extends JsonObject {
  "id": string;
  "media_id": string;
  "owner_id": string;
  "kind": VideoUsageSettlePostInputKind;
  "units": string;
}
/** Backend response type: no-content. */
export type VideoUsageSettlePostResponse = void;

/** Backend response type: NotificationState. */
export type NotificationStateSnapshotGetResponse = import("./contracts.types.js").SessionNotificationStateResponse;

/** Backend response type: serde_json::Value. */
export type AttendancePricingPublicPolicyGetResponse = ApiEnvelope<{minute_rate_toman:number;welcome_credit_toman:number;bill_quick_session_host:boolean;video_rates:Record<string,number>}>;

/** Backend response type: PublicBranding. */
export type BrandingPublicShowGetResponseData = import("./branding.types.js").SessionPublicBranding;
export type BrandingPublicShowGetResponse = import("@faiber/sdk-core").ApiEnvelope<import("./branding.types.js").SessionPublicBranding>;

/** Backend response type: raw-response. */
export type BrandingAssetGetResponse = import("./reviewed-wire.js").SessionBrandingAssetBytes;

/** Backend response type: serde_json::Value. */
export type StandaloneSessionsPublicShowGetResponse = ApiEnvelope<{name:string;starts_at:string|null;ends_at:string|null;ended:boolean;server_time:string;brand:import("./live-types.js").PublicRoomBrand}>;

/** Backend request type: binary byte stream. */
export type StandaloneSessionsGuestJoinPostInput = {display_name:string};
/** Backend response type: raw-response. */
export type StandaloneSessionsGuestJoinPostResponse = ApiEnvelope<{token:string;url:string;room_id:string;guest_id:string;display_name:string}>;

/** Backend query type: ReadQuery. */
export interface PresentationGuestStateGetQuery extends QueryParams {
  "since"?: number | null;
}
/** Backend response type: raw-response. */
export type PresentationGuestStateGetResponse = ApiEnvelope<import("./live-types.js").PresentationState>;

/** Backend request type: JSON action. */
export type PresentationGuestActionPostInput = import("./live-types.js").PresentationAction;
/** Backend response type: raw-response. */
export type PresentationGuestActionPostResponse = ApiEnvelope<{revision:number}>;

/** Backend response type: raw-response. */
export type PresentationGuestFileGetResponse = ArrayBuffer;

/** Backend query type: RecordingQueueQuery. */
export interface RecordingRecordingsIndexGetQuery extends QueryParams {
  "page_number"?: number | null;
  "page_size"?: number | null;
  "search"?: string | null;
  "status"?: string | null;
}
/** Backend response type: RecordingQueueResponse. */
export interface RecordingRecordingsIndexGetResponseDataRecordings extends JsonObject {
  "id": string;
  "room_id": string;
  "room_name": string;
  "duration": number;
  "status": string;
  "process_at": string | null;
  "processing_started_at": string | null;
  "processing_phase": string | null;
  "completed_at": string | null;
  "processing_error": string | null;
  "audio_processing": boolean;
  "started_at": string | null;
  "stopped_at": string | null;
}
export interface RecordingRecordingsIndexGetResponseDataMeta extends JsonObject {
  "page": number;
  "page_size": number;
  "total_items": number;
  "total_pages": number;
}
export interface RecordingRecordingsIndexGetResponseData extends JsonObject {
  "recordings": RecordingRecordingsIndexGetResponseDataRecordings[];
  "meta": RecordingRecordingsIndexGetResponseDataMeta;
}
export interface RecordingRecordingsIndexGetResponse extends ApiEnvelope<RecordingRecordingsIndexGetResponseData> {
}

/** Backend request type: multipart/form-data. */
export type RecordingRecordingCompositionReviewPostInput = import("./live-types.js").CompositionReview;
/** Backend response type: Value. */
export type RecordingRecordingCompositionReviewPostResponse = ApiEnvelope<{review_id:string;recording_id:string;previous_egress_id:string;status:"scheduled"}>;

/** Backend response type: no-content. */
export type RecordingDeleteEmptyRecordingDeleteResponse = void;

/** Backend response type: RecordingManifestResponse. */
export interface RecordingRecordingManifestGetResponseDataTracks extends JsonObject {
  "id": string;
  "participant_identity": string;
  "display_name": string | null;
  "profile_id": string | null;
  "track_sid": string;
  "kind": string;
  "source": string;
  "mime_type": string;
  "object_key": string;
  "started_at": string;
  "ended_at": string | null;
  "duration_ms": number | null;
  "status": string;
}
export interface RecordingRecordingManifestGetResponseDataAudioAnalyses extends JsonObject {
  "track_id": string;
  "profile_id": string | null;
  "started_at": string;
  "ended_at": string | null;
  "model_ref": string;
  "transcript": string;
  "analysis": JsonValue;
}
export interface RecordingRecordingManifestGetResponseDataRepairedTracksRepairCaptureReview extends JsonObject {
  "original_status": string;
  "full_source_scan_completed": boolean;
  "decoded_frame_count": number;
  "first_pts_ms": number;
  "last_pts_ms": number;
  "capture_failure_acknowledged": boolean;
  "outside_capture_interval_acknowledged": boolean;
  "description": string;
}
export interface RecordingRecordingManifestGetResponseDataRepairedTracksRepair extends JsonObject {
  "storage_profile_id": string;
  "object_key": string;
  "object_sha256": string;
  "object_bytes": number;
  "original_backup_key": string;
  "original_sha256": string;
  "original_bytes": number;
  "provenance_key": string;
  "provenance_sha256": string;
  "timeline_offset_ms": number;
  "source_decode_error_observed": boolean;
  "acknowledged_decode_loss": boolean;
  "loss_description": string;
  "capture_review"?: RecordingRecordingManifestGetResponseDataRepairedTracksRepairCaptureReview | null;
}
export interface RecordingRecordingManifestGetResponseDataRepairedTracks extends JsonObject {
  "track_id": string;
  "repair": RecordingRecordingManifestGetResponseDataRepairedTracksRepair;
}
export interface RecordingRecordingManifestGetResponseData extends JsonObject {
  "schema_version": number;
  "recording_id": string;
  "room_id": string;
  "status": string;
  "started_at": string | null;
  "stopped_at": string | null;
  "archive_key": string | null;
  "manifest_key": string | null;
  "tracks": RecordingRecordingManifestGetResponseDataTracks[];
  "audio_analyses": RecordingRecordingManifestGetResponseDataAudioAnalyses[];
  "repaired_tracks"?: RecordingRecordingManifestGetResponseDataRepairedTracks[];
  "composition_reviews"?: JsonValue[];
}
export interface RecordingRecordingManifestGetResponse extends ApiEnvelope<RecordingRecordingManifestGetResponseData> {
}

/** Backend request type: ScheduleRecordingRequest. */
export interface RecordingRecordingSchedulePostInput extends JsonObject {
  "process_at": string;
  "audio_processing"?: boolean | null;
  "audio_model_ref"?: string | null;
}
/** Backend response type: RecordingManifestResponse. */
export interface RecordingRecordingSchedulePostResponseDataTracks extends JsonObject {
  "id": string;
  "participant_identity": string;
  "display_name": string | null;
  "profile_id": string | null;
  "track_sid": string;
  "kind": string;
  "source": string;
  "mime_type": string;
  "object_key": string;
  "started_at": string;
  "ended_at": string | null;
  "duration_ms": number | null;
  "status": string;
}
export interface RecordingRecordingSchedulePostResponseDataAudioAnalyses extends JsonObject {
  "track_id": string;
  "profile_id": string | null;
  "started_at": string;
  "ended_at": string | null;
  "model_ref": string;
  "transcript": string;
  "analysis": JsonValue;
}
export interface RecordingRecordingSchedulePostResponseDataRepairedTracksRepairCaptureReview extends JsonObject {
  "original_status": string;
  "full_source_scan_completed": boolean;
  "decoded_frame_count": number;
  "first_pts_ms": number;
  "last_pts_ms": number;
  "capture_failure_acknowledged": boolean;
  "outside_capture_interval_acknowledged": boolean;
  "description": string;
}
export interface RecordingRecordingSchedulePostResponseDataRepairedTracksRepair extends JsonObject {
  "storage_profile_id": string;
  "object_key": string;
  "object_sha256": string;
  "object_bytes": number;
  "original_backup_key": string;
  "original_sha256": string;
  "original_bytes": number;
  "provenance_key": string;
  "provenance_sha256": string;
  "timeline_offset_ms": number;
  "source_decode_error_observed": boolean;
  "acknowledged_decode_loss": boolean;
  "loss_description": string;
  "capture_review"?: RecordingRecordingSchedulePostResponseDataRepairedTracksRepairCaptureReview | null;
}
export interface RecordingRecordingSchedulePostResponseDataRepairedTracks extends JsonObject {
  "track_id": string;
  "repair": RecordingRecordingSchedulePostResponseDataRepairedTracksRepair;
}
export interface RecordingRecordingSchedulePostResponseData extends JsonObject {
  "schema_version": number;
  "recording_id": string;
  "room_id": string;
  "status": string;
  "started_at": string | null;
  "stopped_at": string | null;
  "archive_key": string | null;
  "manifest_key": string | null;
  "tracks": RecordingRecordingSchedulePostResponseDataTracks[];
  "audio_analyses": RecordingRecordingSchedulePostResponseDataAudioAnalyses[];
  "repaired_tracks"?: RecordingRecordingSchedulePostResponseDataRepairedTracks[];
  "composition_reviews"?: JsonValue[];
}
export interface RecordingRecordingSchedulePostResponse extends ApiEnvelope<RecordingRecordingSchedulePostResponseData> {
}

/** Backend request type: RecordingTrackRepair. */
export interface RecordingRecordingCaptureReviewPostInputCaptureReview extends JsonObject {
  "original_status": string;
  "full_source_scan_completed": boolean;
  "decoded_frame_count": number;
  "first_pts_ms": number;
  "last_pts_ms": number;
  "capture_failure_acknowledged": boolean;
  "outside_capture_interval_acknowledged": boolean;
  "description": string;
}
export interface RecordingRecordingCaptureReviewPostInput extends JsonObject {
  "storage_profile_id": string;
  "object_key": string;
  "object_sha256": string;
  "object_bytes": number;
  "original_backup_key": string;
  "original_sha256": string;
  "original_bytes": number;
  "provenance_key": string;
  "provenance_sha256": string;
  "timeline_offset_ms": number;
  "source_decode_error_observed": boolean;
  "acknowledged_decode_loss": boolean;
  "loss_description": string;
  "capture_review"?: RecordingRecordingCaptureReviewPostInputCaptureReview | null;
}
/** Backend response type: RecordingTrackRepair. */
export interface RecordingRecordingCaptureReviewPostResponseDataCaptureReview extends JsonObject {
  "original_status": string;
  "full_source_scan_completed": boolean;
  "decoded_frame_count": number;
  "first_pts_ms": number;
  "last_pts_ms": number;
  "capture_failure_acknowledged": boolean;
  "outside_capture_interval_acknowledged": boolean;
  "description": string;
}
export interface RecordingRecordingCaptureReviewPostResponseData extends JsonObject {
  "storage_profile_id": string;
  "object_key": string;
  "object_sha256": string;
  "object_bytes": number;
  "original_backup_key": string;
  "original_sha256": string;
  "original_bytes": number;
  "provenance_key": string;
  "provenance_sha256": string;
  "timeline_offset_ms": number;
  "source_decode_error_observed": boolean;
  "acknowledged_decode_loss": boolean;
  "loss_description": string;
  "capture_review"?: RecordingRecordingCaptureReviewPostResponseDataCaptureReview | null;
}
export interface RecordingRecordingCaptureReviewPostResponse extends ApiEnvelope<RecordingRecordingCaptureReviewPostResponseData> {
}

/** Backend request type: RecordingTrackRepair. */
export interface RecordingRecordingRepairPostInputCaptureReview extends JsonObject {
  "original_status": string;
  "full_source_scan_completed": boolean;
  "decoded_frame_count": number;
  "first_pts_ms": number;
  "last_pts_ms": number;
  "capture_failure_acknowledged": boolean;
  "outside_capture_interval_acknowledged": boolean;
  "description": string;
}
export interface RecordingRecordingRepairPostInput extends JsonObject {
  "storage_profile_id": string;
  "object_key": string;
  "object_sha256": string;
  "object_bytes": number;
  "original_backup_key": string;
  "original_sha256": string;
  "original_bytes": number;
  "provenance_key": string;
  "provenance_sha256": string;
  "timeline_offset_ms": number;
  "source_decode_error_observed": boolean;
  "acknowledged_decode_loss": boolean;
  "loss_description": string;
  "capture_review"?: RecordingRecordingRepairPostInputCaptureReview | null;
}
/** Backend response type: RecordingTrackRepair. */
export interface RecordingRecordingRepairPostResponseDataCaptureReview extends JsonObject {
  "original_status": string;
  "full_source_scan_completed": boolean;
  "decoded_frame_count": number;
  "first_pts_ms": number;
  "last_pts_ms": number;
  "capture_failure_acknowledged": boolean;
  "outside_capture_interval_acknowledged": boolean;
  "description": string;
}
export interface RecordingRecordingRepairPostResponseData extends JsonObject {
  "storage_profile_id": string;
  "object_key": string;
  "object_sha256": string;
  "object_bytes": number;
  "original_backup_key": string;
  "original_sha256": string;
  "original_bytes": number;
  "provenance_key": string;
  "provenance_sha256": string;
  "timeline_offset_ms": number;
  "source_decode_error_observed": boolean;
  "acknowledged_decode_loss": boolean;
  "loss_description": string;
  "capture_review"?: RecordingRecordingRepairPostResponseDataCaptureReview | null;
}
export interface RecordingRecordingRepairPostResponse extends ApiEnvelope<RecordingRecordingRepairPostResponseData> {
}

/** Backend response type: Vec<AudioModel>. */
export interface RecordingAudioModelsGetResponseItem extends JsonObject {
  "model_ref": string;
  "model": string;
  "provider_label": string;
  "source": string;
  "capabilities": string[];
}
export interface RecordingAudioModelsGetResponse extends ApiEnvelope<RecordingAudioModelsGetResponseItem[]> {
}

/** Backend request type: RoomStateRespond. */
export interface RoomStateRoomStateRespondPostInputEvidenceImages extends JsonObject {
  "mime_type": string;
  "data_base64": string;
  "name"?: string | null;
}
export interface RoomStateRoomStateRespondPostInput extends JsonObject {
  "values": string[];
  "evidence_images"?: RoomStateRoomStateRespondPostInputEvidenceImages[];
}
/** Backend response type: RoomStateRespondResponse. */
export interface RoomStateRoomStateRespondPostResponseData extends JsonObject {
  "validated": boolean;
  "event": string;
  "reason": string | null;
}
export interface RoomStateRoomStateRespondPostResponse extends ApiEnvelope<RoomStateRoomStateRespondPostResponseData> {
}

/** Backend query type: RoomListQuery. */
export interface RoomRoomsIndexGetQuery extends QueryParams {
  "page_number"?: number | null;
  "page_size"?: number | null;
  "custom_only"?: boolean | null;
  "search"?: string | null;
}
/** Backend response type: RoomListResponse. */
export interface RoomRoomsIndexGetResponseDataRooms extends JsonObject {
  "id": string;
  "name": string;
  "capacity": number;
  "status": number;
  "session_id": string | null;
  "starts_at": string | null;
  "ended_at": string | null;
  "current_state": string | null;
  "is_done": boolean;
}
export interface RoomRoomsIndexGetResponseData extends JsonObject {
  "rooms": RoomRoomsIndexGetResponseDataRooms[];
}
export interface RoomRoomsIndexGetResponse extends ApiEnvelope<RoomRoomsIndexGetResponseData> {
}

/** Backend request type: RoomCreate. */
export type RoomRoomsCreatePostInputStatesState = "NotOpen" | "Awaiting" | "Question" | "Game" | "Task" | "Ended" | "Closed" | "Replay" | "Live" | "Interactive" | "ChargeLow";
export interface RoomRoomsCreatePostInputStatesDataGameHintVideo extends JsonObject {
  "id": number;
  "type": string;
}
export interface RoomRoomsCreatePostInputStatesDataGame extends JsonObject {
  "id": string;
  "game_id": string;
  "duration": number;
  "hint_text"?: string | null;
  "hint_image"?: string | null;
  "hint_video"?: RoomRoomsCreatePostInputStatesDataGameHintVideo | null;
}
export interface RoomRoomsCreatePostInputStatesDataQuestionVideo extends JsonObject {
  "id": number;
  "type": string;
}
export interface RoomRoomsCreatePostInputStatesDataQuestionHintVideo extends JsonObject {
  "id": number;
  "type": string;
}
export interface RoomRoomsCreatePostInputStatesDataQuestionOptions extends JsonObject {
  "id": number;
  "answer": string;
}
export interface RoomRoomsCreatePostInputStatesDataQuestion extends JsonObject {
  "id": string;
  "duration": number;
  "text"?: string | null;
  "hint_text"?: string | null;
  "image"?: string | null;
  "hint_image"?: string | null;
  "video"?: RoomRoomsCreatePostInputStatesDataQuestionVideo | null;
  "hint_video"?: RoomRoomsCreatePostInputStatesDataQuestionHintVideo | null;
  "options"?: RoomRoomsCreatePostInputStatesDataQuestionOptions[] | null;
}
export interface RoomRoomsCreatePostInputStatesDataTaskVideo extends JsonObject {
  "id": number;
  "type": string;
}
export interface RoomRoomsCreatePostInputStatesDataTaskHintVideo extends JsonObject {
  "id": number;
  "type": string;
}
export interface RoomRoomsCreatePostInputStatesDataTask extends JsonObject {
  "id": string;
  "duration": number;
  "text"?: string | null;
  "hint_text"?: string | null;
  "image"?: string | null;
  "hint_image"?: string | null;
  "video"?: RoomRoomsCreatePostInputStatesDataTaskVideo | null;
  "hint_video"?: RoomRoomsCreatePostInputStatesDataTaskHintVideo | null;
}
export interface RoomRoomsCreatePostInputStatesDataInteractiveVideo extends JsonObject {
  "id": number;
  "type": string;
}
export interface RoomRoomsCreatePostInputStatesDataInteractive extends JsonObject {
  "id": string;
  "duration": number;
  "video"?: RoomRoomsCreatePostInputStatesDataInteractiveVideo | null;
}
export type RoomRoomsCreatePostInputStatesDataValidationType = "Equality" | "AssistantPrompt";
export interface RoomRoomsCreatePostInputStatesDataValidation extends JsonObject {
  "type": RoomRoomsCreatePostInputStatesDataValidationType;
  "value": string;
}
export interface RoomRoomsCreatePostInputStatesDataRewards extends JsonObject {
  "on_complete": string;
}
export interface RoomRoomsCreatePostInputStatesData extends JsonObject {
  "game"?: RoomRoomsCreatePostInputStatesDataGame | null;
  "question"?: RoomRoomsCreatePostInputStatesDataQuestion | null;
  "task"?: RoomRoomsCreatePostInputStatesDataTask | null;
  "interactive"?: RoomRoomsCreatePostInputStatesDataInteractive | null;
  "validation"?: RoomRoomsCreatePostInputStatesDataValidation[] | null;
  "rewards"?: RoomRoomsCreatePostInputStatesDataRewards | null;
  "content_id"?: string | null;
  "composition"?: JsonValue | null;
}
export interface RoomRoomsCreatePostInputStates extends JsonObject {
  "state": RoomRoomsCreatePostInputStatesState;
  "duration": number;
  "data"?: RoomRoomsCreatePostInputStatesData | null;
}
export interface RoomRoomsCreatePostInput extends JsonObject {
  "name": string;
  "capacity": number;
  "session_id"?: string | null;
  "users"?: string[] | null;
  "states"?: RoomRoomsCreatePostInputStates[] | null;
  "status"?: number | null;
  "starts_at": string;
  "drm_mixed_media_id"?: string | null;
}
/** Backend response type: RoomSingleResponse. */
export interface RoomRoomsCreatePostResponseDataRoomClients extends JsonObject {
  "id": string;
  "profile_id": string;
  "roles": string[];
  "name": string | null;
  "token": string | null;
  "status": number;
  "muted_until": string | null;
  "muted_by": string | null;
}
export interface RoomRoomsCreatePostResponseDataRoomCurrentStateClientResponses extends JsonObject {
  "id": string;
  "client_id": string;
  "room_state_id": string;
  "validated": boolean | null;
  "created_at": string;
  "validated_at": string | null;
}
export interface RoomRoomsCreatePostResponseDataRoomCurrentStateDataGameHintVideo extends JsonObject {
  "id": number;
  "type": string;
}
export interface RoomRoomsCreatePostResponseDataRoomCurrentStateDataGame extends JsonObject {
  "id": string;
  "game_id": string;
  "duration": number;
  "hint_text": string | null;
  "hint_image": string | null;
  "hint_video": RoomRoomsCreatePostResponseDataRoomCurrentStateDataGameHintVideo | null;
}
export interface RoomRoomsCreatePostResponseDataRoomCurrentStateDataQuestionVideo extends JsonObject {
  "id": number;
  "type": string;
}
export interface RoomRoomsCreatePostResponseDataRoomCurrentStateDataQuestionHintVideo extends JsonObject {
  "id": number;
  "type": string;
}
export interface RoomRoomsCreatePostResponseDataRoomCurrentStateDataQuestionOptions extends JsonObject {
  "id": number;
  "answer": string;
}
export interface RoomRoomsCreatePostResponseDataRoomCurrentStateDataQuestion extends JsonObject {
  "id": string;
  "duration": number;
  "text": string | null;
  "hint_text": string | null;
  "image": string | null;
  "hint_image": string | null;
  "video": RoomRoomsCreatePostResponseDataRoomCurrentStateDataQuestionVideo | null;
  "hint_video": RoomRoomsCreatePostResponseDataRoomCurrentStateDataQuestionHintVideo | null;
  "options": RoomRoomsCreatePostResponseDataRoomCurrentStateDataQuestionOptions[] | null;
}
export interface RoomRoomsCreatePostResponseDataRoomCurrentStateDataTaskVideo extends JsonObject {
  "id": number;
  "type": string;
}
export interface RoomRoomsCreatePostResponseDataRoomCurrentStateDataTaskHintVideo extends JsonObject {
  "id": number;
  "type": string;
}
export interface RoomRoomsCreatePostResponseDataRoomCurrentStateDataTask extends JsonObject {
  "id": string;
  "duration": number;
  "text": string | null;
  "hint_text": string | null;
  "image": string | null;
  "hint_image": string | null;
  "video": RoomRoomsCreatePostResponseDataRoomCurrentStateDataTaskVideo | null;
  "hint_video": RoomRoomsCreatePostResponseDataRoomCurrentStateDataTaskHintVideo | null;
}
export interface RoomRoomsCreatePostResponseDataRoomCurrentStateDataInteractiveVideo extends JsonObject {
  "id": number;
  "type": string;
}
export interface RoomRoomsCreatePostResponseDataRoomCurrentStateDataInteractive extends JsonObject {
  "id": string;
  "duration": number;
  "video": RoomRoomsCreatePostResponseDataRoomCurrentStateDataInteractiveVideo | null;
}
export type RoomRoomsCreatePostResponseDataRoomCurrentStateDataValidationType = "Equality" | "AssistantPrompt";
export interface RoomRoomsCreatePostResponseDataRoomCurrentStateDataValidation extends JsonObject {
  "type": RoomRoomsCreatePostResponseDataRoomCurrentStateDataValidationType;
  "value": string;
}
export interface RoomRoomsCreatePostResponseDataRoomCurrentStateDataRewards extends JsonObject {
  "on_complete": string;
}
export interface RoomRoomsCreatePostResponseDataRoomCurrentStateData extends JsonObject {
  "game": RoomRoomsCreatePostResponseDataRoomCurrentStateDataGame | null;
  "question": RoomRoomsCreatePostResponseDataRoomCurrentStateDataQuestion | null;
  "task": RoomRoomsCreatePostResponseDataRoomCurrentStateDataTask | null;
  "interactive": RoomRoomsCreatePostResponseDataRoomCurrentStateDataInteractive | null;
  "validation": RoomRoomsCreatePostResponseDataRoomCurrentStateDataValidation[] | null;
  "rewards": RoomRoomsCreatePostResponseDataRoomCurrentStateDataRewards | null;
  "content_id": string | null;
  "composition": JsonValue | null;
}
export type RoomRoomsCreatePostResponseDataRoomCurrentStateState = "NotOpen" | "Awaiting" | "Question" | "Game" | "Task" | "Ended" | "Closed" | "Replay" | "Live" | "Interactive" | "ChargeLow";
export interface RoomRoomsCreatePostResponseDataRoomCurrentState extends JsonObject {
  "id": string;
  "room_id": string;
  "duration_in_seconds": number;
  "client_responses": RoomRoomsCreatePostResponseDataRoomCurrentStateClientResponses[];
  "data": RoomRoomsCreatePostResponseDataRoomCurrentStateData | null;
  "state": RoomRoomsCreatePostResponseDataRoomCurrentStateState;
  "started_at": string | null;
  "ended_at": string | null;
  "status": number;
}
export interface RoomRoomsCreatePostResponseDataRoom extends JsonObject {
  "id": string;
  "lms_classroom_session_id": string | null;
  "name": string;
  "capacity": number;
  "starts_at": string | null;
  "started_at": string | null;
  "ended_at": string | null;
  "clients": RoomRoomsCreatePostResponseDataRoomClients[];
  "current_state": RoomRoomsCreatePostResponseDataRoomCurrentState | null;
  "duration_in_seconds": number;
  "room_name": string;
  "room_channel": string;
  "server_time": string;
  "status": number;
  "drm_mixed_media_id": string | null;
  "drm_manifest_version": number | null;
}
export interface RoomRoomsCreatePostResponseData extends JsonObject {
  "room": RoomRoomsCreatePostResponseDataRoom;
}
export interface RoomRoomsCreatePostResponse extends ApiEnvelope<RoomRoomsCreatePostResponseData> {
}

/** Backend response type: RoomSingleResponse. */
export interface RoomRoomsDeleteDeleteResponseDataRoomClients extends JsonObject {
  "id": string;
  "profile_id": string;
  "roles": string[];
  "name": string | null;
  "token": string | null;
  "status": number;
  "muted_until": string | null;
  "muted_by": string | null;
}
export interface RoomRoomsDeleteDeleteResponseDataRoomCurrentStateClientResponses extends JsonObject {
  "id": string;
  "client_id": string;
  "room_state_id": string;
  "validated": boolean | null;
  "created_at": string;
  "validated_at": string | null;
}
export interface RoomRoomsDeleteDeleteResponseDataRoomCurrentStateDataGameHintVideo extends JsonObject {
  "id": number;
  "type": string;
}
export interface RoomRoomsDeleteDeleteResponseDataRoomCurrentStateDataGame extends JsonObject {
  "id": string;
  "game_id": string;
  "duration": number;
  "hint_text": string | null;
  "hint_image": string | null;
  "hint_video": RoomRoomsDeleteDeleteResponseDataRoomCurrentStateDataGameHintVideo | null;
}
export interface RoomRoomsDeleteDeleteResponseDataRoomCurrentStateDataQuestionVideo extends JsonObject {
  "id": number;
  "type": string;
}
export interface RoomRoomsDeleteDeleteResponseDataRoomCurrentStateDataQuestionHintVideo extends JsonObject {
  "id": number;
  "type": string;
}
export interface RoomRoomsDeleteDeleteResponseDataRoomCurrentStateDataQuestionOptions extends JsonObject {
  "id": number;
  "answer": string;
}
export interface RoomRoomsDeleteDeleteResponseDataRoomCurrentStateDataQuestion extends JsonObject {
  "id": string;
  "duration": number;
  "text": string | null;
  "hint_text": string | null;
  "image": string | null;
  "hint_image": string | null;
  "video": RoomRoomsDeleteDeleteResponseDataRoomCurrentStateDataQuestionVideo | null;
  "hint_video": RoomRoomsDeleteDeleteResponseDataRoomCurrentStateDataQuestionHintVideo | null;
  "options": RoomRoomsDeleteDeleteResponseDataRoomCurrentStateDataQuestionOptions[] | null;
}
export interface RoomRoomsDeleteDeleteResponseDataRoomCurrentStateDataTaskVideo extends JsonObject {
  "id": number;
  "type": string;
}
export interface RoomRoomsDeleteDeleteResponseDataRoomCurrentStateDataTaskHintVideo extends JsonObject {
  "id": number;
  "type": string;
}
export interface RoomRoomsDeleteDeleteResponseDataRoomCurrentStateDataTask extends JsonObject {
  "id": string;
  "duration": number;
  "text": string | null;
  "hint_text": string | null;
  "image": string | null;
  "hint_image": string | null;
  "video": RoomRoomsDeleteDeleteResponseDataRoomCurrentStateDataTaskVideo | null;
  "hint_video": RoomRoomsDeleteDeleteResponseDataRoomCurrentStateDataTaskHintVideo | null;
}
export interface RoomRoomsDeleteDeleteResponseDataRoomCurrentStateDataInteractiveVideo extends JsonObject {
  "id": number;
  "type": string;
}
export interface RoomRoomsDeleteDeleteResponseDataRoomCurrentStateDataInteractive extends JsonObject {
  "id": string;
  "duration": number;
  "video": RoomRoomsDeleteDeleteResponseDataRoomCurrentStateDataInteractiveVideo | null;
}
export type RoomRoomsDeleteDeleteResponseDataRoomCurrentStateDataValidationType = "Equality" | "AssistantPrompt";
export interface RoomRoomsDeleteDeleteResponseDataRoomCurrentStateDataValidation extends JsonObject {
  "type": RoomRoomsDeleteDeleteResponseDataRoomCurrentStateDataValidationType;
  "value": string;
}
export interface RoomRoomsDeleteDeleteResponseDataRoomCurrentStateDataRewards extends JsonObject {
  "on_complete": string;
}
export interface RoomRoomsDeleteDeleteResponseDataRoomCurrentStateData extends JsonObject {
  "game": RoomRoomsDeleteDeleteResponseDataRoomCurrentStateDataGame | null;
  "question": RoomRoomsDeleteDeleteResponseDataRoomCurrentStateDataQuestion | null;
  "task": RoomRoomsDeleteDeleteResponseDataRoomCurrentStateDataTask | null;
  "interactive": RoomRoomsDeleteDeleteResponseDataRoomCurrentStateDataInteractive | null;
  "validation": RoomRoomsDeleteDeleteResponseDataRoomCurrentStateDataValidation[] | null;
  "rewards": RoomRoomsDeleteDeleteResponseDataRoomCurrentStateDataRewards | null;
  "content_id": string | null;
  "composition": JsonValue | null;
}
export type RoomRoomsDeleteDeleteResponseDataRoomCurrentStateState = "NotOpen" | "Awaiting" | "Question" | "Game" | "Task" | "Ended" | "Closed" | "Replay" | "Live" | "Interactive" | "ChargeLow";
export interface RoomRoomsDeleteDeleteResponseDataRoomCurrentState extends JsonObject {
  "id": string;
  "room_id": string;
  "duration_in_seconds": number;
  "client_responses": RoomRoomsDeleteDeleteResponseDataRoomCurrentStateClientResponses[];
  "data": RoomRoomsDeleteDeleteResponseDataRoomCurrentStateData | null;
  "state": RoomRoomsDeleteDeleteResponseDataRoomCurrentStateState;
  "started_at": string | null;
  "ended_at": string | null;
  "status": number;
}
export interface RoomRoomsDeleteDeleteResponseDataRoom extends JsonObject {
  "id": string;
  "lms_classroom_session_id": string | null;
  "name": string;
  "capacity": number;
  "starts_at": string | null;
  "started_at": string | null;
  "ended_at": string | null;
  "clients": RoomRoomsDeleteDeleteResponseDataRoomClients[];
  "current_state": RoomRoomsDeleteDeleteResponseDataRoomCurrentState | null;
  "duration_in_seconds": number;
  "room_name": string;
  "room_channel": string;
  "server_time": string;
  "status": number;
  "drm_mixed_media_id": string | null;
  "drm_manifest_version": number | null;
}
export interface RoomRoomsDeleteDeleteResponseData extends JsonObject {
  "room": RoomRoomsDeleteDeleteResponseDataRoom;
}
export interface RoomRoomsDeleteDeleteResponse extends ApiEnvelope<RoomRoomsDeleteDeleteResponseData> {
}

/** Backend response type: RoomSingleResponse. */
export interface RoomRoomsShowGetResponseDataRoomClients extends JsonObject {
  "id": string;
  "profile_id": string;
  "roles": string[];
  "name": string | null;
  "token": string | null;
  "status": number;
  "muted_until": string | null;
  "muted_by": string | null;
}
export interface RoomRoomsShowGetResponseDataRoomCurrentStateClientResponses extends JsonObject {
  "id": string;
  "client_id": string;
  "room_state_id": string;
  "validated": boolean | null;
  "created_at": string;
  "validated_at": string | null;
}
export interface RoomRoomsShowGetResponseDataRoomCurrentStateDataGameHintVideo extends JsonObject {
  "id": number;
  "type": string;
}
export interface RoomRoomsShowGetResponseDataRoomCurrentStateDataGame extends JsonObject {
  "id": string;
  "game_id": string;
  "duration": number;
  "hint_text": string | null;
  "hint_image": string | null;
  "hint_video": RoomRoomsShowGetResponseDataRoomCurrentStateDataGameHintVideo | null;
}
export interface RoomRoomsShowGetResponseDataRoomCurrentStateDataQuestionVideo extends JsonObject {
  "id": number;
  "type": string;
}
export interface RoomRoomsShowGetResponseDataRoomCurrentStateDataQuestionHintVideo extends JsonObject {
  "id": number;
  "type": string;
}
export interface RoomRoomsShowGetResponseDataRoomCurrentStateDataQuestionOptions extends JsonObject {
  "id": number;
  "answer": string;
}
export interface RoomRoomsShowGetResponseDataRoomCurrentStateDataQuestion extends JsonObject {
  "id": string;
  "duration": number;
  "text": string | null;
  "hint_text": string | null;
  "image": string | null;
  "hint_image": string | null;
  "video": RoomRoomsShowGetResponseDataRoomCurrentStateDataQuestionVideo | null;
  "hint_video": RoomRoomsShowGetResponseDataRoomCurrentStateDataQuestionHintVideo | null;
  "options": RoomRoomsShowGetResponseDataRoomCurrentStateDataQuestionOptions[] | null;
}
export interface RoomRoomsShowGetResponseDataRoomCurrentStateDataTaskVideo extends JsonObject {
  "id": number;
  "type": string;
}
export interface RoomRoomsShowGetResponseDataRoomCurrentStateDataTaskHintVideo extends JsonObject {
  "id": number;
  "type": string;
}
export interface RoomRoomsShowGetResponseDataRoomCurrentStateDataTask extends JsonObject {
  "id": string;
  "duration": number;
  "text": string | null;
  "hint_text": string | null;
  "image": string | null;
  "hint_image": string | null;
  "video": RoomRoomsShowGetResponseDataRoomCurrentStateDataTaskVideo | null;
  "hint_video": RoomRoomsShowGetResponseDataRoomCurrentStateDataTaskHintVideo | null;
}
export interface RoomRoomsShowGetResponseDataRoomCurrentStateDataInteractiveVideo extends JsonObject {
  "id": number;
  "type": string;
}
export interface RoomRoomsShowGetResponseDataRoomCurrentStateDataInteractive extends JsonObject {
  "id": string;
  "duration": number;
  "video": RoomRoomsShowGetResponseDataRoomCurrentStateDataInteractiveVideo | null;
}
export type RoomRoomsShowGetResponseDataRoomCurrentStateDataValidationType = "Equality" | "AssistantPrompt";
export interface RoomRoomsShowGetResponseDataRoomCurrentStateDataValidation extends JsonObject {
  "type": RoomRoomsShowGetResponseDataRoomCurrentStateDataValidationType;
  "value": string;
}
export interface RoomRoomsShowGetResponseDataRoomCurrentStateDataRewards extends JsonObject {
  "on_complete": string;
}
export interface RoomRoomsShowGetResponseDataRoomCurrentStateData extends JsonObject {
  "game": RoomRoomsShowGetResponseDataRoomCurrentStateDataGame | null;
  "question": RoomRoomsShowGetResponseDataRoomCurrentStateDataQuestion | null;
  "task": RoomRoomsShowGetResponseDataRoomCurrentStateDataTask | null;
  "interactive": RoomRoomsShowGetResponseDataRoomCurrentStateDataInteractive | null;
  "validation": RoomRoomsShowGetResponseDataRoomCurrentStateDataValidation[] | null;
  "rewards": RoomRoomsShowGetResponseDataRoomCurrentStateDataRewards | null;
  "content_id": string | null;
  "composition": JsonValue | null;
}
export type RoomRoomsShowGetResponseDataRoomCurrentStateState = "NotOpen" | "Awaiting" | "Question" | "Game" | "Task" | "Ended" | "Closed" | "Replay" | "Live" | "Interactive" | "ChargeLow";
export interface RoomRoomsShowGetResponseDataRoomCurrentState extends JsonObject {
  "id": string;
  "room_id": string;
  "duration_in_seconds": number;
  "client_responses": RoomRoomsShowGetResponseDataRoomCurrentStateClientResponses[];
  "data": RoomRoomsShowGetResponseDataRoomCurrentStateData | null;
  "state": RoomRoomsShowGetResponseDataRoomCurrentStateState;
  "started_at": string | null;
  "ended_at": string | null;
  "status": number;
}
export interface RoomRoomsShowGetResponseDataRoom extends JsonObject {
  "id": string;
  "lms_classroom_session_id": string | null;
  "name": string;
  "capacity": number;
  "starts_at": string | null;
  "started_at": string | null;
  "ended_at": string | null;
  "clients": RoomRoomsShowGetResponseDataRoomClients[];
  "current_state": RoomRoomsShowGetResponseDataRoomCurrentState | null;
  "duration_in_seconds": number;
  "room_name": string;
  "room_channel": string;
  "server_time": string;
  "status": number;
  "drm_mixed_media_id": string | null;
  "drm_manifest_version": number | null;
}
export interface RoomRoomsShowGetResponseData extends JsonObject {
  "room": RoomRoomsShowGetResponseDataRoom;
}
export interface RoomRoomsShowGetResponse extends ApiEnvelope<RoomRoomsShowGetResponseData> {
}

/** Backend request type: RoomUpdate. */
export type RoomRoomsUpdatePatchInputStatesState = "NotOpen" | "Awaiting" | "Question" | "Game" | "Task" | "Ended" | "Closed" | "Replay" | "Live" | "Interactive" | "ChargeLow";
export interface RoomRoomsUpdatePatchInputStatesDataGameHintVideo extends JsonObject {
  "id": number;
  "type": string;
}
export interface RoomRoomsUpdatePatchInputStatesDataGame extends JsonObject {
  "id": string;
  "game_id": string;
  "duration": number;
  "hint_text"?: string | null;
  "hint_image"?: string | null;
  "hint_video"?: RoomRoomsUpdatePatchInputStatesDataGameHintVideo | null;
}
export interface RoomRoomsUpdatePatchInputStatesDataQuestionVideo extends JsonObject {
  "id": number;
  "type": string;
}
export interface RoomRoomsUpdatePatchInputStatesDataQuestionHintVideo extends JsonObject {
  "id": number;
  "type": string;
}
export interface RoomRoomsUpdatePatchInputStatesDataQuestionOptions extends JsonObject {
  "id": number;
  "answer": string;
}
export interface RoomRoomsUpdatePatchInputStatesDataQuestion extends JsonObject {
  "id": string;
  "duration": number;
  "text"?: string | null;
  "hint_text"?: string | null;
  "image"?: string | null;
  "hint_image"?: string | null;
  "video"?: RoomRoomsUpdatePatchInputStatesDataQuestionVideo | null;
  "hint_video"?: RoomRoomsUpdatePatchInputStatesDataQuestionHintVideo | null;
  "options"?: RoomRoomsUpdatePatchInputStatesDataQuestionOptions[] | null;
}
export interface RoomRoomsUpdatePatchInputStatesDataTaskVideo extends JsonObject {
  "id": number;
  "type": string;
}
export interface RoomRoomsUpdatePatchInputStatesDataTaskHintVideo extends JsonObject {
  "id": number;
  "type": string;
}
export interface RoomRoomsUpdatePatchInputStatesDataTask extends JsonObject {
  "id": string;
  "duration": number;
  "text"?: string | null;
  "hint_text"?: string | null;
  "image"?: string | null;
  "hint_image"?: string | null;
  "video"?: RoomRoomsUpdatePatchInputStatesDataTaskVideo | null;
  "hint_video"?: RoomRoomsUpdatePatchInputStatesDataTaskHintVideo | null;
}
export interface RoomRoomsUpdatePatchInputStatesDataInteractiveVideo extends JsonObject {
  "id": number;
  "type": string;
}
export interface RoomRoomsUpdatePatchInputStatesDataInteractive extends JsonObject {
  "id": string;
  "duration": number;
  "video"?: RoomRoomsUpdatePatchInputStatesDataInteractiveVideo | null;
}
export type RoomRoomsUpdatePatchInputStatesDataValidationType = "Equality" | "AssistantPrompt";
export interface RoomRoomsUpdatePatchInputStatesDataValidation extends JsonObject {
  "type": RoomRoomsUpdatePatchInputStatesDataValidationType;
  "value": string;
}
export interface RoomRoomsUpdatePatchInputStatesDataRewards extends JsonObject {
  "on_complete": string;
}
export interface RoomRoomsUpdatePatchInputStatesData extends JsonObject {
  "game"?: RoomRoomsUpdatePatchInputStatesDataGame | null;
  "question"?: RoomRoomsUpdatePatchInputStatesDataQuestion | null;
  "task"?: RoomRoomsUpdatePatchInputStatesDataTask | null;
  "interactive"?: RoomRoomsUpdatePatchInputStatesDataInteractive | null;
  "validation"?: RoomRoomsUpdatePatchInputStatesDataValidation[] | null;
  "rewards"?: RoomRoomsUpdatePatchInputStatesDataRewards | null;
  "content_id"?: string | null;
  "composition"?: JsonValue | null;
}
export interface RoomRoomsUpdatePatchInputStates extends JsonObject {
  "state": RoomRoomsUpdatePatchInputStatesState;
  "duration": number;
  "data"?: RoomRoomsUpdatePatchInputStatesData | null;
}
export interface RoomRoomsUpdatePatchInput extends JsonObject {
  "name"?: string | null;
  "capacity"?: number | null;
  "session_id"?: string | null;
  "users"?: string[] | null;
  "states"?: RoomRoomsUpdatePatchInputStates[] | null;
  "status"?: number | null;
  "starts_at"?: string | null;
}
/** Backend response type: RoomSingleResponse. */
export interface RoomRoomsUpdatePatchResponseDataRoomClients extends JsonObject {
  "id": string;
  "profile_id": string;
  "roles": string[];
  "name": string | null;
  "token": string | null;
  "status": number;
  "muted_until": string | null;
  "muted_by": string | null;
}
export interface RoomRoomsUpdatePatchResponseDataRoomCurrentStateClientResponses extends JsonObject {
  "id": string;
  "client_id": string;
  "room_state_id": string;
  "validated": boolean | null;
  "created_at": string;
  "validated_at": string | null;
}
export interface RoomRoomsUpdatePatchResponseDataRoomCurrentStateDataGameHintVideo extends JsonObject {
  "id": number;
  "type": string;
}
export interface RoomRoomsUpdatePatchResponseDataRoomCurrentStateDataGame extends JsonObject {
  "id": string;
  "game_id": string;
  "duration": number;
  "hint_text": string | null;
  "hint_image": string | null;
  "hint_video": RoomRoomsUpdatePatchResponseDataRoomCurrentStateDataGameHintVideo | null;
}
export interface RoomRoomsUpdatePatchResponseDataRoomCurrentStateDataQuestionVideo extends JsonObject {
  "id": number;
  "type": string;
}
export interface RoomRoomsUpdatePatchResponseDataRoomCurrentStateDataQuestionHintVideo extends JsonObject {
  "id": number;
  "type": string;
}
export interface RoomRoomsUpdatePatchResponseDataRoomCurrentStateDataQuestionOptions extends JsonObject {
  "id": number;
  "answer": string;
}
export interface RoomRoomsUpdatePatchResponseDataRoomCurrentStateDataQuestion extends JsonObject {
  "id": string;
  "duration": number;
  "text": string | null;
  "hint_text": string | null;
  "image": string | null;
  "hint_image": string | null;
  "video": RoomRoomsUpdatePatchResponseDataRoomCurrentStateDataQuestionVideo | null;
  "hint_video": RoomRoomsUpdatePatchResponseDataRoomCurrentStateDataQuestionHintVideo | null;
  "options": RoomRoomsUpdatePatchResponseDataRoomCurrentStateDataQuestionOptions[] | null;
}
export interface RoomRoomsUpdatePatchResponseDataRoomCurrentStateDataTaskVideo extends JsonObject {
  "id": number;
  "type": string;
}
export interface RoomRoomsUpdatePatchResponseDataRoomCurrentStateDataTaskHintVideo extends JsonObject {
  "id": number;
  "type": string;
}
export interface RoomRoomsUpdatePatchResponseDataRoomCurrentStateDataTask extends JsonObject {
  "id": string;
  "duration": number;
  "text": string | null;
  "hint_text": string | null;
  "image": string | null;
  "hint_image": string | null;
  "video": RoomRoomsUpdatePatchResponseDataRoomCurrentStateDataTaskVideo | null;
  "hint_video": RoomRoomsUpdatePatchResponseDataRoomCurrentStateDataTaskHintVideo | null;
}
export interface RoomRoomsUpdatePatchResponseDataRoomCurrentStateDataInteractiveVideo extends JsonObject {
  "id": number;
  "type": string;
}
export interface RoomRoomsUpdatePatchResponseDataRoomCurrentStateDataInteractive extends JsonObject {
  "id": string;
  "duration": number;
  "video": RoomRoomsUpdatePatchResponseDataRoomCurrentStateDataInteractiveVideo | null;
}
export type RoomRoomsUpdatePatchResponseDataRoomCurrentStateDataValidationType = "Equality" | "AssistantPrompt";
export interface RoomRoomsUpdatePatchResponseDataRoomCurrentStateDataValidation extends JsonObject {
  "type": RoomRoomsUpdatePatchResponseDataRoomCurrentStateDataValidationType;
  "value": string;
}
export interface RoomRoomsUpdatePatchResponseDataRoomCurrentStateDataRewards extends JsonObject {
  "on_complete": string;
}
export interface RoomRoomsUpdatePatchResponseDataRoomCurrentStateData extends JsonObject {
  "game": RoomRoomsUpdatePatchResponseDataRoomCurrentStateDataGame | null;
  "question": RoomRoomsUpdatePatchResponseDataRoomCurrentStateDataQuestion | null;
  "task": RoomRoomsUpdatePatchResponseDataRoomCurrentStateDataTask | null;
  "interactive": RoomRoomsUpdatePatchResponseDataRoomCurrentStateDataInteractive | null;
  "validation": RoomRoomsUpdatePatchResponseDataRoomCurrentStateDataValidation[] | null;
  "rewards": RoomRoomsUpdatePatchResponseDataRoomCurrentStateDataRewards | null;
  "content_id": string | null;
  "composition": JsonValue | null;
}
export type RoomRoomsUpdatePatchResponseDataRoomCurrentStateState = "NotOpen" | "Awaiting" | "Question" | "Game" | "Task" | "Ended" | "Closed" | "Replay" | "Live" | "Interactive" | "ChargeLow";
export interface RoomRoomsUpdatePatchResponseDataRoomCurrentState extends JsonObject {
  "id": string;
  "room_id": string;
  "duration_in_seconds": number;
  "client_responses": RoomRoomsUpdatePatchResponseDataRoomCurrentStateClientResponses[];
  "data": RoomRoomsUpdatePatchResponseDataRoomCurrentStateData | null;
  "state": RoomRoomsUpdatePatchResponseDataRoomCurrentStateState;
  "started_at": string | null;
  "ended_at": string | null;
  "status": number;
}
export interface RoomRoomsUpdatePatchResponseDataRoom extends JsonObject {
  "id": string;
  "lms_classroom_session_id": string | null;
  "name": string;
  "capacity": number;
  "starts_at": string | null;
  "started_at": string | null;
  "ended_at": string | null;
  "clients": RoomRoomsUpdatePatchResponseDataRoomClients[];
  "current_state": RoomRoomsUpdatePatchResponseDataRoomCurrentState | null;
  "duration_in_seconds": number;
  "room_name": string;
  "room_channel": string;
  "server_time": string;
  "status": number;
  "drm_mixed_media_id": string | null;
  "drm_manifest_version": number | null;
}
export interface RoomRoomsUpdatePatchResponseData extends JsonObject {
  "room": RoomRoomsUpdatePatchResponseDataRoom;
}
export interface RoomRoomsUpdatePatchResponse extends ApiEnvelope<RoomRoomsUpdatePatchResponseData> {
}

/** Backend request type: RoomUpdate. */
export type RoomRoomsUpdatePutInputStatesState = "NotOpen" | "Awaiting" | "Question" | "Game" | "Task" | "Ended" | "Closed" | "Replay" | "Live" | "Interactive" | "ChargeLow";
export interface RoomRoomsUpdatePutInputStatesDataGameHintVideo extends JsonObject {
  "id": number;
  "type": string;
}
export interface RoomRoomsUpdatePutInputStatesDataGame extends JsonObject {
  "id": string;
  "game_id": string;
  "duration": number;
  "hint_text"?: string | null;
  "hint_image"?: string | null;
  "hint_video"?: RoomRoomsUpdatePutInputStatesDataGameHintVideo | null;
}
export interface RoomRoomsUpdatePutInputStatesDataQuestionVideo extends JsonObject {
  "id": number;
  "type": string;
}
export interface RoomRoomsUpdatePutInputStatesDataQuestionHintVideo extends JsonObject {
  "id": number;
  "type": string;
}
export interface RoomRoomsUpdatePutInputStatesDataQuestionOptions extends JsonObject {
  "id": number;
  "answer": string;
}
export interface RoomRoomsUpdatePutInputStatesDataQuestion extends JsonObject {
  "id": string;
  "duration": number;
  "text"?: string | null;
  "hint_text"?: string | null;
  "image"?: string | null;
  "hint_image"?: string | null;
  "video"?: RoomRoomsUpdatePutInputStatesDataQuestionVideo | null;
  "hint_video"?: RoomRoomsUpdatePutInputStatesDataQuestionHintVideo | null;
  "options"?: RoomRoomsUpdatePutInputStatesDataQuestionOptions[] | null;
}
export interface RoomRoomsUpdatePutInputStatesDataTaskVideo extends JsonObject {
  "id": number;
  "type": string;
}
export interface RoomRoomsUpdatePutInputStatesDataTaskHintVideo extends JsonObject {
  "id": number;
  "type": string;
}
export interface RoomRoomsUpdatePutInputStatesDataTask extends JsonObject {
  "id": string;
  "duration": number;
  "text"?: string | null;
  "hint_text"?: string | null;
  "image"?: string | null;
  "hint_image"?: string | null;
  "video"?: RoomRoomsUpdatePutInputStatesDataTaskVideo | null;
  "hint_video"?: RoomRoomsUpdatePutInputStatesDataTaskHintVideo | null;
}
export interface RoomRoomsUpdatePutInputStatesDataInteractiveVideo extends JsonObject {
  "id": number;
  "type": string;
}
export interface RoomRoomsUpdatePutInputStatesDataInteractive extends JsonObject {
  "id": string;
  "duration": number;
  "video"?: RoomRoomsUpdatePutInputStatesDataInteractiveVideo | null;
}
export type RoomRoomsUpdatePutInputStatesDataValidationType = "Equality" | "AssistantPrompt";
export interface RoomRoomsUpdatePutInputStatesDataValidation extends JsonObject {
  "type": RoomRoomsUpdatePutInputStatesDataValidationType;
  "value": string;
}
export interface RoomRoomsUpdatePutInputStatesDataRewards extends JsonObject {
  "on_complete": string;
}
export interface RoomRoomsUpdatePutInputStatesData extends JsonObject {
  "game"?: RoomRoomsUpdatePutInputStatesDataGame | null;
  "question"?: RoomRoomsUpdatePutInputStatesDataQuestion | null;
  "task"?: RoomRoomsUpdatePutInputStatesDataTask | null;
  "interactive"?: RoomRoomsUpdatePutInputStatesDataInteractive | null;
  "validation"?: RoomRoomsUpdatePutInputStatesDataValidation[] | null;
  "rewards"?: RoomRoomsUpdatePutInputStatesDataRewards | null;
  "content_id"?: string | null;
  "composition"?: JsonValue | null;
}
export interface RoomRoomsUpdatePutInputStates extends JsonObject {
  "state": RoomRoomsUpdatePutInputStatesState;
  "duration": number;
  "data"?: RoomRoomsUpdatePutInputStatesData | null;
}
export interface RoomRoomsUpdatePutInput extends JsonObject {
  "name"?: string | null;
  "capacity"?: number | null;
  "session_id"?: string | null;
  "users"?: string[] | null;
  "states"?: RoomRoomsUpdatePutInputStates[] | null;
  "status"?: number | null;
  "starts_at"?: string | null;
}
/** Backend response type: RoomSingleResponse. */
export interface RoomRoomsUpdatePutResponseDataRoomClients extends JsonObject {
  "id": string;
  "profile_id": string;
  "roles": string[];
  "name": string | null;
  "token": string | null;
  "status": number;
  "muted_until": string | null;
  "muted_by": string | null;
}
export interface RoomRoomsUpdatePutResponseDataRoomCurrentStateClientResponses extends JsonObject {
  "id": string;
  "client_id": string;
  "room_state_id": string;
  "validated": boolean | null;
  "created_at": string;
  "validated_at": string | null;
}
export interface RoomRoomsUpdatePutResponseDataRoomCurrentStateDataGameHintVideo extends JsonObject {
  "id": number;
  "type": string;
}
export interface RoomRoomsUpdatePutResponseDataRoomCurrentStateDataGame extends JsonObject {
  "id": string;
  "game_id": string;
  "duration": number;
  "hint_text": string | null;
  "hint_image": string | null;
  "hint_video": RoomRoomsUpdatePutResponseDataRoomCurrentStateDataGameHintVideo | null;
}
export interface RoomRoomsUpdatePutResponseDataRoomCurrentStateDataQuestionVideo extends JsonObject {
  "id": number;
  "type": string;
}
export interface RoomRoomsUpdatePutResponseDataRoomCurrentStateDataQuestionHintVideo extends JsonObject {
  "id": number;
  "type": string;
}
export interface RoomRoomsUpdatePutResponseDataRoomCurrentStateDataQuestionOptions extends JsonObject {
  "id": number;
  "answer": string;
}
export interface RoomRoomsUpdatePutResponseDataRoomCurrentStateDataQuestion extends JsonObject {
  "id": string;
  "duration": number;
  "text": string | null;
  "hint_text": string | null;
  "image": string | null;
  "hint_image": string | null;
  "video": RoomRoomsUpdatePutResponseDataRoomCurrentStateDataQuestionVideo | null;
  "hint_video": RoomRoomsUpdatePutResponseDataRoomCurrentStateDataQuestionHintVideo | null;
  "options": RoomRoomsUpdatePutResponseDataRoomCurrentStateDataQuestionOptions[] | null;
}
export interface RoomRoomsUpdatePutResponseDataRoomCurrentStateDataTaskVideo extends JsonObject {
  "id": number;
  "type": string;
}
export interface RoomRoomsUpdatePutResponseDataRoomCurrentStateDataTaskHintVideo extends JsonObject {
  "id": number;
  "type": string;
}
export interface RoomRoomsUpdatePutResponseDataRoomCurrentStateDataTask extends JsonObject {
  "id": string;
  "duration": number;
  "text": string | null;
  "hint_text": string | null;
  "image": string | null;
  "hint_image": string | null;
  "video": RoomRoomsUpdatePutResponseDataRoomCurrentStateDataTaskVideo | null;
  "hint_video": RoomRoomsUpdatePutResponseDataRoomCurrentStateDataTaskHintVideo | null;
}
export interface RoomRoomsUpdatePutResponseDataRoomCurrentStateDataInteractiveVideo extends JsonObject {
  "id": number;
  "type": string;
}
export interface RoomRoomsUpdatePutResponseDataRoomCurrentStateDataInteractive extends JsonObject {
  "id": string;
  "duration": number;
  "video": RoomRoomsUpdatePutResponseDataRoomCurrentStateDataInteractiveVideo | null;
}
export type RoomRoomsUpdatePutResponseDataRoomCurrentStateDataValidationType = "Equality" | "AssistantPrompt";
export interface RoomRoomsUpdatePutResponseDataRoomCurrentStateDataValidation extends JsonObject {
  "type": RoomRoomsUpdatePutResponseDataRoomCurrentStateDataValidationType;
  "value": string;
}
export interface RoomRoomsUpdatePutResponseDataRoomCurrentStateDataRewards extends JsonObject {
  "on_complete": string;
}
export interface RoomRoomsUpdatePutResponseDataRoomCurrentStateData extends JsonObject {
  "game": RoomRoomsUpdatePutResponseDataRoomCurrentStateDataGame | null;
  "question": RoomRoomsUpdatePutResponseDataRoomCurrentStateDataQuestion | null;
  "task": RoomRoomsUpdatePutResponseDataRoomCurrentStateDataTask | null;
  "interactive": RoomRoomsUpdatePutResponseDataRoomCurrentStateDataInteractive | null;
  "validation": RoomRoomsUpdatePutResponseDataRoomCurrentStateDataValidation[] | null;
  "rewards": RoomRoomsUpdatePutResponseDataRoomCurrentStateDataRewards | null;
  "content_id": string | null;
  "composition": JsonValue | null;
}
export type RoomRoomsUpdatePutResponseDataRoomCurrentStateState = "NotOpen" | "Awaiting" | "Question" | "Game" | "Task" | "Ended" | "Closed" | "Replay" | "Live" | "Interactive" | "ChargeLow";
export interface RoomRoomsUpdatePutResponseDataRoomCurrentState extends JsonObject {
  "id": string;
  "room_id": string;
  "duration_in_seconds": number;
  "client_responses": RoomRoomsUpdatePutResponseDataRoomCurrentStateClientResponses[];
  "data": RoomRoomsUpdatePutResponseDataRoomCurrentStateData | null;
  "state": RoomRoomsUpdatePutResponseDataRoomCurrentStateState;
  "started_at": string | null;
  "ended_at": string | null;
  "status": number;
}
export interface RoomRoomsUpdatePutResponseDataRoom extends JsonObject {
  "id": string;
  "lms_classroom_session_id": string | null;
  "name": string;
  "capacity": number;
  "starts_at": string | null;
  "started_at": string | null;
  "ended_at": string | null;
  "clients": RoomRoomsUpdatePutResponseDataRoomClients[];
  "current_state": RoomRoomsUpdatePutResponseDataRoomCurrentState | null;
  "duration_in_seconds": number;
  "room_name": string;
  "room_channel": string;
  "server_time": string;
  "status": number;
  "drm_mixed_media_id": string | null;
  "drm_manifest_version": number | null;
}
export interface RoomRoomsUpdatePutResponseData extends JsonObject {
  "room": RoomRoomsUpdatePutResponseDataRoom;
}
export interface RoomRoomsUpdatePutResponse extends ApiEnvelope<RoomRoomsUpdatePutResponseData> {
}

/** Backend query type: Range. */
export interface RoomRoomGetQuery extends QueryParams {
  "edges": string;
}
/** Backend response type: Value. */
export type RoomRoomGetResponse = Awaited<ReturnType<import("./room-control.js").RoomControl["roomActivity"]>>["data"];

/** Backend response type: APIEmptyResponse. */
export interface RoomRoomsEndPostResponseData extends JsonObject {
  "status": string;
  "message": string;
}
export type RoomRoomsEndPostResponse = RoomRoomsEndPostResponseData;

/** Backend request type: InteractionInput. */
export type AssetEconomyInteractPostInput = import("./types.js").RoomInteractionInput;
/** Backend response type: Value. */
export type AssetEconomyInteractPostResponse = import("./types.js").RoomInteractionResponse;

/** Backend response type: APIEmptyResponse. */
export interface RoomRoomsInteractiveStartPostResponseData extends JsonObject {
  "status": string;
  "message": string;
}
export type RoomRoomsInteractiveStartPostResponse = RoomRoomsInteractiveStartPostResponseData;

/** Backend response type: LiveKitJoinResponse. */
export interface RoomRoomsJoinGetResponseDataRealtime extends JsonObject {
  "url": string;
  "app_key": string;
}
export interface RoomRoomsJoinGetResponseData extends JsonObject {
  "token": string;
  "url": string;
  "room_name": string;
  "can_end": boolean;
  "dynacast": boolean;
  "ai_chat_enabled": boolean;
  "chat_model_ref"?: string | null;
  "chat_assistant_id"?: string | null;
  "realtime"?: RoomRoomsJoinGetResponseDataRealtime | null;
}
export interface RoomRoomsJoinGetResponse extends ApiEnvelope<RoomRoomsJoinGetResponseData> {
}

/** Backend response type: RoomLeaderboardResponse. */
export interface RoomRoomsLeaderboardGetResponseDataEntries extends JsonObject {
  "profile_id": string;
  "name": string;
  "active_seconds": number;
  "coins_earned": number;
  "earned_assets": string[];
}
export interface RoomRoomsLeaderboardGetResponseData extends JsonObject {
  "entries": RoomRoomsLeaderboardGetResponseDataEntries[];
}
export interface RoomRoomsLeaderboardGetResponse extends ApiEnvelope<RoomRoomsLeaderboardGetResponseData> {
}

/** Backend response type: LiveKitTokenResponse. */
export interface RoomRoomsLivekitTokenGetResponseData extends JsonObject {
  "token": string;
  "url": string;
}
export interface RoomRoomsLivekitTokenGetResponse extends ApiEnvelope<RoomRoomsLivekitTokenGetResponseData> {
}

/** Backend response type: ParticipantMuteResponse. */
export interface RoomRoomsSelfModerationGetResponseData extends JsonObject {
  "profile_id": string;
  "muted_until": string | null;
}
export interface RoomRoomsSelfModerationGetResponse extends ApiEnvelope<RoomRoomsSelfModerationGetResponseData> {
}

/** Backend query type: Remove. */
export interface RoomRemoveDeleteQuery extends QueryParams {
  "request_id": string;
}
/** Backend response type: api. */
export type RoomRemoveDeleteResponse = Awaited<ReturnType<import("./room-control.js").RoomControl["remove"]>>["data"];

/** Backend query type: Filter. */
export interface RoomDetailGetQuery extends QueryParams {
  "page_number"?: number | null;
  "page_size"?: number | null;
  "search"?: string | null;
  "custom_only"?: boolean | null;
  "stage"?: string | null;
  "starts_from"?: string | null;
  "starts_before"?: string | null;
  "participant_page"?: number | null;
  "participant_size"?: number | null;
  "participant_search"?: string | null;
}
/** Backend response type: Value. */
export type RoomDetailGetResponse = Awaited<ReturnType<import("./room-control.js").RoomControl["detail"]>>["data"];

/** Backend request type: Change. */
export interface RoomChangePatchInput extends JsonObject {
  "request_id": string;
  "name": string;
  "capacity": number;
  "starts_at": string;
  "add_users"?: string[];
  "remove_users"?: string[];
}
/** Backend response type: api. */
export type RoomChangePatchResponse = Awaited<ReturnType<import("./room-control.js").RoomControl["revise"]>>["data"];

/** Backend request type: ParticipantMuteUpdate. */
export interface RoomRoomsParticipantMutePutInput extends JsonObject {
  "muted": boolean;
}
/** Backend response type: ParticipantMuteResponse. */
export interface RoomRoomsParticipantMutePutResponseData extends JsonObject {
  "profile_id": string;
  "muted_until": string | null;
}
export interface RoomRoomsParticipantMutePutResponse extends ApiEnvelope<RoomRoomsParticipantMutePutResponseData> {
}

/** Backend response type: super::playback_attendance::PlaybackResponse. */
export interface RoomRoomsPlaybackShowGetResponseDataRoomClients extends JsonObject {
  "id": string;
  "profile_id": string;
  "roles": string[];
  "name": string | null;
  "token": string | null;
  "status": number;
  "muted_until": string | null;
  "muted_by": string | null;
}
export interface RoomRoomsPlaybackShowGetResponseDataRoomStatesClientResponses extends JsonObject {
  "id": string;
  "client_id": string;
  "room_state_id": string;
  "validated": boolean | null;
  "created_at": string;
  "validated_at": string | null;
}
export interface RoomRoomsPlaybackShowGetResponseDataRoomStatesDataGameHintVideo extends JsonObject {
  "id": number;
  "type": string;
}
export interface RoomRoomsPlaybackShowGetResponseDataRoomStatesDataGame extends JsonObject {
  "id": string;
  "game_id": string;
  "duration": number;
  "hint_text": string | null;
  "hint_image": string | null;
  "hint_video": RoomRoomsPlaybackShowGetResponseDataRoomStatesDataGameHintVideo | null;
}
export interface RoomRoomsPlaybackShowGetResponseDataRoomStatesDataQuestionVideo extends JsonObject {
  "id": number;
  "type": string;
}
export interface RoomRoomsPlaybackShowGetResponseDataRoomStatesDataQuestionHintVideo extends JsonObject {
  "id": number;
  "type": string;
}
export interface RoomRoomsPlaybackShowGetResponseDataRoomStatesDataQuestionOptions extends JsonObject {
  "id": number;
  "answer": string;
}
export interface RoomRoomsPlaybackShowGetResponseDataRoomStatesDataQuestion extends JsonObject {
  "id": string;
  "duration": number;
  "text": string | null;
  "hint_text": string | null;
  "image": string | null;
  "hint_image": string | null;
  "video": RoomRoomsPlaybackShowGetResponseDataRoomStatesDataQuestionVideo | null;
  "hint_video": RoomRoomsPlaybackShowGetResponseDataRoomStatesDataQuestionHintVideo | null;
  "options": RoomRoomsPlaybackShowGetResponseDataRoomStatesDataQuestionOptions[] | null;
}
export interface RoomRoomsPlaybackShowGetResponseDataRoomStatesDataTaskVideo extends JsonObject {
  "id": number;
  "type": string;
}
export interface RoomRoomsPlaybackShowGetResponseDataRoomStatesDataTaskHintVideo extends JsonObject {
  "id": number;
  "type": string;
}
export interface RoomRoomsPlaybackShowGetResponseDataRoomStatesDataTask extends JsonObject {
  "id": string;
  "duration": number;
  "text": string | null;
  "hint_text": string | null;
  "image": string | null;
  "hint_image": string | null;
  "video": RoomRoomsPlaybackShowGetResponseDataRoomStatesDataTaskVideo | null;
  "hint_video": RoomRoomsPlaybackShowGetResponseDataRoomStatesDataTaskHintVideo | null;
}
export interface RoomRoomsPlaybackShowGetResponseDataRoomStatesDataInteractiveVideo extends JsonObject {
  "id": number;
  "type": string;
}
export interface RoomRoomsPlaybackShowGetResponseDataRoomStatesDataInteractive extends JsonObject {
  "id": string;
  "duration": number;
  "video": RoomRoomsPlaybackShowGetResponseDataRoomStatesDataInteractiveVideo | null;
}
export type RoomRoomsPlaybackShowGetResponseDataRoomStatesDataValidationType = "Equality" | "AssistantPrompt";
export interface RoomRoomsPlaybackShowGetResponseDataRoomStatesDataValidation extends JsonObject {
  "type": RoomRoomsPlaybackShowGetResponseDataRoomStatesDataValidationType;
  "value": string;
}
export interface RoomRoomsPlaybackShowGetResponseDataRoomStatesDataRewards extends JsonObject {
  "on_complete": string;
}
export interface RoomRoomsPlaybackShowGetResponseDataRoomStatesData extends JsonObject {
  "game": RoomRoomsPlaybackShowGetResponseDataRoomStatesDataGame | null;
  "question": RoomRoomsPlaybackShowGetResponseDataRoomStatesDataQuestion | null;
  "task": RoomRoomsPlaybackShowGetResponseDataRoomStatesDataTask | null;
  "interactive": RoomRoomsPlaybackShowGetResponseDataRoomStatesDataInteractive | null;
  "validation": RoomRoomsPlaybackShowGetResponseDataRoomStatesDataValidation[] | null;
  "rewards": RoomRoomsPlaybackShowGetResponseDataRoomStatesDataRewards | null;
  "content_id": string | null;
  "composition": JsonValue | null;
}
export type RoomRoomsPlaybackShowGetResponseDataRoomStatesState = "NotOpen" | "Awaiting" | "Question" | "Game" | "Task" | "Ended" | "Closed" | "Replay" | "Live" | "Interactive" | "ChargeLow";
export interface RoomRoomsPlaybackShowGetResponseDataRoomStates extends JsonObject {
  "id": string;
  "room_id": string;
  "duration_in_seconds": number;
  "client_responses": RoomRoomsPlaybackShowGetResponseDataRoomStatesClientResponses[];
  "data": RoomRoomsPlaybackShowGetResponseDataRoomStatesData | null;
  "state": RoomRoomsPlaybackShowGetResponseDataRoomStatesState;
  "started_at": string | null;
  "ended_at": string | null;
  "status": number;
}
export interface RoomRoomsPlaybackShowGetResponseDataRoom extends JsonObject {
  "id": string;
  "lms_classroom_session_id": string | null;
  "name": string;
  "capacity": number;
  "starts_at": string | null;
  "started_at": string | null;
  "ended_at": string | null;
  "available_until": string | null;
  "clients": RoomRoomsPlaybackShowGetResponseDataRoomClients[];
  "states": RoomRoomsPlaybackShowGetResponseDataRoomStates[];
  "room_name": string;
  "room_channel": string;
  "server_time": string;
  "status": number;
  "drm_mixed_media_id": string | null;
  "drm_manifest_version": number | null;
}
export interface RoomRoomsPlaybackShowGetResponseData extends JsonObject {
  "room": RoomRoomsPlaybackShowGetResponseDataRoom;
  "tracks_attendance": boolean;
}
export interface RoomRoomsPlaybackShowGetResponse extends ApiEnvelope<RoomRoomsPlaybackShowGetResponseData> {
}

/** Backend request type: super::playback_attendance::Checkpoint. */
export interface RoomRoomsPlaybackAttendancePostInput extends JsonObject {
  "chapter_id": string;
  "position_ms": number;
  "reset"?: boolean;
}
/** Backend response type: bool. */
export interface RoomRoomsPlaybackAttendancePostResponse extends ApiEnvelope<boolean> {
}

/** Backend response type: Vec<RoomPresenceEvent>. */
export type RoomRoomsPresenceEventsGetResponse = import("./contracts.types.js").SessionPresenceResponse;

/** Backend response type: RoomRecordingResponse. */
export interface RoomRoomsRecordingsGetResponseDataRoom extends JsonObject {
  "id": string;
  "name": string;
  "status": number;
}
export interface RoomRoomsRecordingsGetResponseDataRecordingsAudioAnalyses extends JsonObject {
  "profile_id": string | null;
  "participant_identity": string;
  "display_name": string | null;
  "transcript": string;
  "analysis": JsonValue;
}
export interface RoomRoomsRecordingsGetResponseDataRecordings extends JsonObject {
  "id": string;
  "name": string;
  "url": string;
  "duration": number;
  "started_at": string | null;
  "stopped_at": string | null;
  "status": string;
  "process_at": string | null;
  "completed_at": string | null;
  "processing_error": string | null;
  "audio_processing": boolean;
  "audio_model_ref": string | null;
  "manifest_key": string | null;
  "audio_analyses": RoomRoomsRecordingsGetResponseDataRecordingsAudioAnalyses[];
}
export interface RoomRoomsRecordingsGetResponseData extends JsonObject {
  "room": RoomRoomsRecordingsGetResponseDataRoom;
  "recordings": RoomRoomsRecordingsGetResponseDataRecordings[];
}
export interface RoomRoomsRecordingsGetResponse extends ApiEnvelope<RoomRoomsRecordingsGetResponseData> {
}

/** Backend response type: RoomSingleResponse. */
export interface RoomRoomsStopGetResponseDataRoomClients extends JsonObject {
  "id": string;
  "profile_id": string;
  "roles": string[];
  "name": string | null;
  "token": string | null;
  "status": number;
  "muted_until": string | null;
  "muted_by": string | null;
}
export interface RoomRoomsStopGetResponseDataRoomCurrentStateClientResponses extends JsonObject {
  "id": string;
  "client_id": string;
  "room_state_id": string;
  "validated": boolean | null;
  "created_at": string;
  "validated_at": string | null;
}
export interface RoomRoomsStopGetResponseDataRoomCurrentStateDataGameHintVideo extends JsonObject {
  "id": number;
  "type": string;
}
export interface RoomRoomsStopGetResponseDataRoomCurrentStateDataGame extends JsonObject {
  "id": string;
  "game_id": string;
  "duration": number;
  "hint_text": string | null;
  "hint_image": string | null;
  "hint_video": RoomRoomsStopGetResponseDataRoomCurrentStateDataGameHintVideo | null;
}
export interface RoomRoomsStopGetResponseDataRoomCurrentStateDataQuestionVideo extends JsonObject {
  "id": number;
  "type": string;
}
export interface RoomRoomsStopGetResponseDataRoomCurrentStateDataQuestionHintVideo extends JsonObject {
  "id": number;
  "type": string;
}
export interface RoomRoomsStopGetResponseDataRoomCurrentStateDataQuestionOptions extends JsonObject {
  "id": number;
  "answer": string;
}
export interface RoomRoomsStopGetResponseDataRoomCurrentStateDataQuestion extends JsonObject {
  "id": string;
  "duration": number;
  "text": string | null;
  "hint_text": string | null;
  "image": string | null;
  "hint_image": string | null;
  "video": RoomRoomsStopGetResponseDataRoomCurrentStateDataQuestionVideo | null;
  "hint_video": RoomRoomsStopGetResponseDataRoomCurrentStateDataQuestionHintVideo | null;
  "options": RoomRoomsStopGetResponseDataRoomCurrentStateDataQuestionOptions[] | null;
}
export interface RoomRoomsStopGetResponseDataRoomCurrentStateDataTaskVideo extends JsonObject {
  "id": number;
  "type": string;
}
export interface RoomRoomsStopGetResponseDataRoomCurrentStateDataTaskHintVideo extends JsonObject {
  "id": number;
  "type": string;
}
export interface RoomRoomsStopGetResponseDataRoomCurrentStateDataTask extends JsonObject {
  "id": string;
  "duration": number;
  "text": string | null;
  "hint_text": string | null;
  "image": string | null;
  "hint_image": string | null;
  "video": RoomRoomsStopGetResponseDataRoomCurrentStateDataTaskVideo | null;
  "hint_video": RoomRoomsStopGetResponseDataRoomCurrentStateDataTaskHintVideo | null;
}
export interface RoomRoomsStopGetResponseDataRoomCurrentStateDataInteractiveVideo extends JsonObject {
  "id": number;
  "type": string;
}
export interface RoomRoomsStopGetResponseDataRoomCurrentStateDataInteractive extends JsonObject {
  "id": string;
  "duration": number;
  "video": RoomRoomsStopGetResponseDataRoomCurrentStateDataInteractiveVideo | null;
}
export type RoomRoomsStopGetResponseDataRoomCurrentStateDataValidationType = "Equality" | "AssistantPrompt";
export interface RoomRoomsStopGetResponseDataRoomCurrentStateDataValidation extends JsonObject {
  "type": RoomRoomsStopGetResponseDataRoomCurrentStateDataValidationType;
  "value": string;
}
export interface RoomRoomsStopGetResponseDataRoomCurrentStateDataRewards extends JsonObject {
  "on_complete": string;
}
export interface RoomRoomsStopGetResponseDataRoomCurrentStateData extends JsonObject {
  "game": RoomRoomsStopGetResponseDataRoomCurrentStateDataGame | null;
  "question": RoomRoomsStopGetResponseDataRoomCurrentStateDataQuestion | null;
  "task": RoomRoomsStopGetResponseDataRoomCurrentStateDataTask | null;
  "interactive": RoomRoomsStopGetResponseDataRoomCurrentStateDataInteractive | null;
  "validation": RoomRoomsStopGetResponseDataRoomCurrentStateDataValidation[] | null;
  "rewards": RoomRoomsStopGetResponseDataRoomCurrentStateDataRewards | null;
  "content_id": string | null;
  "composition": JsonValue | null;
}
export type RoomRoomsStopGetResponseDataRoomCurrentStateState = "NotOpen" | "Awaiting" | "Question" | "Game" | "Task" | "Ended" | "Closed" | "Replay" | "Live" | "Interactive" | "ChargeLow";
export interface RoomRoomsStopGetResponseDataRoomCurrentState extends JsonObject {
  "id": string;
  "room_id": string;
  "duration_in_seconds": number;
  "client_responses": RoomRoomsStopGetResponseDataRoomCurrentStateClientResponses[];
  "data": RoomRoomsStopGetResponseDataRoomCurrentStateData | null;
  "state": RoomRoomsStopGetResponseDataRoomCurrentStateState;
  "started_at": string | null;
  "ended_at": string | null;
  "status": number;
}
export interface RoomRoomsStopGetResponseDataRoom extends JsonObject {
  "id": string;
  "lms_classroom_session_id": string | null;
  "name": string;
  "capacity": number;
  "starts_at": string | null;
  "started_at": string | null;
  "ended_at": string | null;
  "clients": RoomRoomsStopGetResponseDataRoomClients[];
  "current_state": RoomRoomsStopGetResponseDataRoomCurrentState | null;
  "duration_in_seconds": number;
  "room_name": string;
  "room_channel": string;
  "server_time": string;
  "status": number;
  "drm_mixed_media_id": string | null;
  "drm_manifest_version": number | null;
}
export interface RoomRoomsStopGetResponseData extends JsonObject {
  "room": RoomRoomsStopGetResponseDataRoom;
}
export interface RoomRoomsStopGetResponse extends ApiEnvelope<RoomRoomsStopGetResponseData> {
}

/** Backend response type: serde_json::Value. */
export type TeacherBrandingRoomBrandGetResponse = ApiEnvelope<import("./live-types.js").PublicRoomBrand>;

/** Backend query type: ReadQuery. */
export interface PresentationMemberStateGetQuery extends QueryParams {
  /** Inspect a sheet without changing the audience view. Teachers only. */
  sheet?: number;
  "since"?: number | null;
}
/** Backend response type: raw-response. */
export type PresentationMemberStateGetResponse = ApiEnvelope<import("./live-types.js").PresentationState>;

/** Backend request type: JSON action. */
export type PresentationMemberActionPostInput = import("./live-types.js").PresentationAction;
/** Backend response type: raw-response. */
export type PresentationMemberActionPostResponse = ApiEnvelope<{revision:number}>;

/** Backend request type: JSON action. */
export type PresentationMemberControlPostInput = import("./live-types.js").PresentationAction;
/** Backend response type: raw-response. */
export type PresentationMemberControlPostResponse = ApiEnvelope<{revision:number}>;

/** Backend response type: raw-response. */
export type PresentationMemberFileGetResponse = ArrayBuffer;

/** Backend request type: raw bytes. */
export type PresentationUploadPutInput = Blob | ArrayBuffer | Uint8Array;
/** Backend query type: UploadQuery. */
export interface PresentationUploadPutQuery extends QueryParams {
  "name": string;
}
/** Backend response type: raw-response. */
export type PresentationUploadPutResponse = ApiEnvelope<import("./live-types.js").PresentationFile>;

/** Backend response type: RoomAnalyticsResponse. */
export interface RoomRoomsAnalyticsGetResponseData extends JsonObject {
  "ongoing_sessions": number;
  "sessions_today": number;
  "ongoing_users": number;
  "connected_users_today": number;
}
export interface RoomRoomsAnalyticsGetResponse extends ApiEnvelope<RoomRoomsAnalyticsGetResponseData> {
}

/** Backend query type: Range. */
export interface RoomProjectGetQuery extends QueryParams {
  "edges": string;
}
/** Backend response type: Value. */
export type RoomProjectGetResponse = Awaited<ReturnType<import("./room-control.js").RoomControl["activity"]>>["data"];

/** Backend request type: binary byte stream. */
export type RoomLivekitWebhookPostInput = Blob | ArrayBuffer | ArrayBufferView;
/** Backend response type: APIEmptyResponse. */
export interface RoomLivekitWebhookPostResponseData extends JsonObject {
  "status": string;
  "message": string;
}
export type RoomLivekitWebhookPostResponse = RoomLivekitWebhookPostResponseData;

/** Backend query type: Filter. */
export interface RoomIndexGetQuery extends QueryParams {
  "page_number"?: number | null;
  "page_size"?: number | null;
  "search"?: string | null;
  "custom_only"?: boolean | null;
  "stage"?: string | null;
  "starts_from"?: string | null;
  "starts_before"?: string | null;
  "participant_page"?: number | null;
  "participant_size"?: number | null;
  "participant_search"?: string | null;
}
/** Backend response type: Value. */
export type RoomIndexGetResponse = Awaited<ReturnType<import("./room-control.js").RoomControl["list"]>>["data"];

/** Backend request type: Create. */
export interface RoomCreatePostInput extends JsonObject {
  "request_id": string;
  "name": string;
  "capacity": number;
  "starts_at": string;
  "duration_seconds"?: number | null;
  "drm_mixed_media_id"?: string | null;
  "manifest_version"?: number | null;
  "users"?: string[];
}
/** Backend response type: api. */
export type RoomCreatePostResponse = Awaited<ReturnType<import("./room-control.js").RoomControl["schedule"]>>["data"];

/** Backend response type: raw-response. */
export type StandaloneSessionsAdmitAccountPostResponse = ApiEnvelope<{room_id:string}>;

/** Backend query type: Page. */
export interface StandaloneSessionsListGetQuery extends QueryParams {
  "page"?: number | null;
  "room_id"?: string | null;
  "page_size"?: number | null;
  "open_only"?: boolean | null;
}
/** Backend response type: serde_json::Value. */
export type StandaloneSessionsListGetResponse = ApiEnvelope<{items:import("./live-types.js").StandaloneSession[];has_more:boolean;open_only?:boolean}>;

/** Backend request type: Create. */
export interface StandaloneSessionsCreatePostInput extends JsonObject {
  "request_id": string;
  "name": string;
  "starts_at"?: string | null;
  "duration_minutes": number;
}
/** Backend response type: SessionSummary. */
export interface StandaloneSessionsCreatePostResponseData extends JsonObject {
  "id": string;
  "name": string;
  "starts_at": string | null;
  "ends_at": string | null;
  "ended_at": string | null;
  "ended": boolean;
  "invite_token": string;
  "ready": boolean;
}
export interface StandaloneSessionsCreatePostResponse extends ApiEnvelope<StandaloneSessionsCreatePostResponseData> {
}

/** Backend response type: serde_json::Value. */
export type StandaloneSessionsRemoveDeleteResponse = ApiEnvelope<{id:string}>;

/** Backend response type: Value. */
export type NativeAccessGetStatusGetResponse = import("@faiber/sdk-core").NativeSummaryAccessResponse;

/** Backend request type: NativePolicyUpdate. */
export type NativeAccessUpdatePolicyPutInput = import("@faiber/sdk-core").NativeSummaryPolicyUpdate;
/** Backend response type: Value. */
export type NativeAccessUpdatePolicyPutResponse = import("@faiber/sdk-core").NativeSummaryAccessResponse;

/** Backend request type: NativeAccessRevoke. */
export type NativeAccessRevokePostInput = import("@faiber/sdk-core").NativeSummaryAccessRevoke;
/** Backend response type: Value. */
export type NativeAccessRevokePostResponse = import("@faiber/sdk-core").NativeSummaryAccessResponse;

/** Backend request type: NativeAccessRestore. */
export type NativeAccessRestoreDeleteInput = import("@faiber/sdk-core").NativeSummaryAccessRestore;
/** Backend response type: Value. */
export type NativeAccessRestoreDeleteResponse = import("@faiber/sdk-core").NativeSummaryAccessResponse;

/** Backend response type: Brand. */
export interface TeacherBrandingReadGetResponseData extends JsonObject {
  "display_name": string;
  "theme": string;
  "default_locale": string | null;
  "default_theme": string | null;
  "icon_asset_key": string | null;
  "version": number;
}
export interface TeacherBrandingReadGetResponse extends ApiEnvelope<TeacherBrandingReadGetResponseData> {
}

/** Backend request type: Brand. */
export interface TeacherBrandingUpdatePutInput extends JsonObject {
  "display_name": string;
  "theme": string;
  "default_locale"?: string | null;
  "default_theme"?: string | null;
  "icon_asset_key"?: string | null;
  "version": number;
}
/** Backend response type: Brand. */
export interface TeacherBrandingUpdatePutResponseData extends JsonObject {
  "display_name": string;
  "theme": string;
  "default_locale": string | null;
  "default_theme": string | null;
  "icon_asset_key": string | null;
  "version": number;
}
export interface TeacherBrandingUpdatePutResponse extends ApiEnvelope<TeacherBrandingUpdatePutResponseData> {
}

/** Backend request type: multipart/form-data. */
export type TeacherBrandingUploadPostInput = FormData;
/** Backend response type: serde_json::Value. */
export type TeacherBrandingUploadPostResponse = ApiEnvelope<{asset_key:string;url:string}>;

/** Backend response type: Value. */
export type VideoTutoringStatusGetResponse = ApiEnvelope<import("./live-types.js").TutoringState>;

/** Backend request type: Question. */
export interface VideoTutoringAskPostInput extends JsonObject {
  "request_id": string;
  "question": string;
  "language": string;
}
/** Backend response type: Value. */
export type VideoTutoringAskPostResponse = ApiEnvelope<{answer:string}|{pending:true}>;

/** Backend request type: Configure. */
export interface VideoTutoringConfigurePutInput extends JsonObject {
  "question_limit": number;
  "tariff_revision"?: string | null;
}
/** Backend response type: (). */
export interface VideoTutoringConfigurePutResponse extends ApiEnvelope<null> {
}

/** Backend request type: OpaqueProxyBody. */
export type RouterProxyViewServiceAnyInput = import("./contracts.types.js").SessionPeerProxyBody;
/** Backend query type: OpaqueProxyQuery. */
export type RouterProxyViewServiceAnyQuery = import("./contracts.types.js").SessionPeerProxyQuery;
/** Backend response type: no-content. */
export type RouterProxyViewServiceAnyResponse = import("./contracts.types.js").SessionPeerProxyResponse;

/** Backend response type: Balance. */
export interface TeacherWalletBalanceGetResponseDataVideoRates extends JsonObject {
  "storage_toman_per_gb_day": number;
  "persian_transcript_toman_per_minute": number;
}
export interface TeacherWalletBalanceGetResponseData extends JsonObject {
  "balance_toman": number;
  "disabled": boolean;
  "minute_rate_toman": number | null;
  "bill_quick_session_host": boolean;
  "video_rates": TeacherWalletBalanceGetResponseDataVideoRates | null;
}
export interface TeacherWalletBalanceGetResponse extends ApiEnvelope<TeacherWalletBalanceGetResponseData> {
}

/** Backend response type: no-content. */
export type TeacherWalletActivatePostResponse = void;

/** Backend query type: Page. */
export interface TeacherWalletSessionBillsGetQuery extends QueryParams {
  "page"?: number | null;
}
/** Backend response type: serde_json::Value. */
export type TeacherWalletSessionBillsGetResponse = ApiEnvelope<import("./live-types.js").WalletPage<import("./live-types.js").ClassBill>>;

/** Backend request type: TopupInput. */
export interface TeacherWalletCreateTopupPostInput extends JsonObject {
  "request_id": string;
  "amount_toman": number;
}
/** Backend response type: serde_json::Value. */
export type TeacherWalletCreateTopupPostResponse = ApiEnvelope<{order_id:string;redirect_url:string}>;

/** Backend response type: serde_json::Value. */
export type TeacherWalletVerifyPostResponse = ApiEnvelope<{status:string}>;

/** Backend query type: Page. */
export interface TeacherWalletTransactionsGetQuery extends QueryParams {
  "page"?: number | null;
}
/** Backend response type: serde_json::Value. */
export type TeacherWalletTransactionsGetResponse = ApiEnvelope<import("./live-types.js").WalletPage<import("./live-types.js").WalletMovement>>;

/** Backend response type: api. */
export type RouterStatusRouteGetHealthResponse = import("@faiber/sdk-core").ServiceHealthResponse;

/** Backend response type: infera_flow_sdk::FlowIntegrationResponse. */
export type IntegrationFlowIntegrationShowGetResponse = import("./reviewed-wire.js").SessionFlowIntegrationResponse;
