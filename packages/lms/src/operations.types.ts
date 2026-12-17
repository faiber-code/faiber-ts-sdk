import type { ApiEnvelope, BackendJson, JsonObject, JsonValue, QueryParams, QueryValue } from "@faiber/sdk-core";

/** Generated route contracts. Dynamic payload members remain JSON-safe and are documented with their Rust source type. */
/** Backend response type: HealthResponse. */
export type RouterRootStatusGetResponse = import("@faiber/sdk-core").ServiceHealthResponse;

/** Backend response type: utoipa::openapi::OpenApi. */
export type RouterOpenapiJsonGetResponse = import("@faiber/sdk-core").ServiceOpenApiDocument;

/** Backend request type: SubmitExamRequest. */
export type AcademySubmitExamPostInput = import("./types.js").AcademySubmitExamInput;
/** Backend response type: Value. */
export type AcademySubmitExamPostResponse = import("./types.js").AcademyExamResultResponse;

/** Backend response type: Value. */
export type AcademyCategoriesGetResponse = import("./types.js").AcademyCategoriesResponse;

/** Backend query type: CatalogQuery. */
export interface AcademyCoursesGetQuery extends QueryParams {
  "category_id"?: string | null;
}
/** Backend response type: Value. */
export type AcademyCoursesGetResponse = import("./types.js").AcademyCoursesResponse;

/** Backend response type: Value. */
export type AcademyCourseGetResponse = import("./types.js").AcademyCourseResponse;

/** Backend response type: Value. */
export type AcademyEnrollPostResponse = import("./types.js").AcademyEnrollmentStartResponse;

/** Backend response type: Value. */
export type AcademyMyEnrollmentsGetResponse = import("./types.js").AcademyEnrollmentsResponse;

/** Backend response type: Value. */
export type AcademyStartExamPostResponse = import("./types.js").AcademyExamAttemptResponse;

/** Backend request type: CompleteRequest. */
export type AcademyCompleteSessionPostInput = import("./types.js").AcademyCompleteSessionInput;
/** Backend response type: Value. */
export type AcademyCompleteSessionPostResponse = import("./types.js").AcademySessionCompletionResponse;

/** Backend response type: SessionResponse. */
export interface SessionGetSelfGetResponseDataProfile extends JsonObject {
  "user_id": string;
  "short_id"?: string | null;
  "first_name": JsonValue | null;
  "last_name": JsonValue | null;
  "email": string | null;
  "national_code": string | null;
  "phone": string | null;
  "gender": string | null;
}
export interface SessionGetSelfGetResponseData extends JsonObject {
  "user_id": string;
  "profile": SessionGetSelfGetResponseDataProfile | null;
  "roles": string[];
  "permissions": string[];
}
export interface SessionGetSelfGetResponse extends ApiEnvelope<SessionGetSelfGetResponseData> {
}

/** Backend query type: PaginationQuery. */
export type CertificateIndexCertificateGetQuery = import("./types.js").CertificateListQuery;
/** Backend response type: crate::models::PagedResult<models::CertificateResponse>. */
export type CertificateIndexCertificateGetResponse = import("./types.js").CertificateListResponse;

/** Backend request type: models::CreateCertificateRequest. */
export type CertificateStoreCertificatePostInput = import("./types.js").CreateCertificateInput;
/** Backend response type: models::CertificateResponse. */
export type CertificateStoreCertificatePostResponse = import("./types.js").CertificateResponse;

/** Backend response type: serde_json::Value. */
export type CertificateDestroyCertificateDeleteResponse = import("./wire.types.js").LmsEmptyMutationResponse;

/** Backend response type: models::CertificateResponse. */
export type CertificateShowCertificateGetResponse = import("./types.js").CertificateResponse;

/** Backend request type: models::UpdateCertificateRequest. */
export type CertificateUpdateCertificatePatchInput = import("./types.js").UpdateCertificateInput;
/** Backend response type: models::CertificateResponse. */
export type CertificateUpdateCertificatePatchResponse = import("./types.js").CertificateResponse;

/** Backend query type: PaginationQuery. */
export interface CertificateListGetQuery extends QueryParams {
  "page[number]"?: number | null;
  "page[size]"?: number | null;
}
/** Backend response type: PagedResult<models::CertificateTemplateResponse>. */
export interface CertificateListGetResponseItem extends JsonObject {
  "id": string;
  "name": string;
  "name_en": string | null;
  "background_url": string;
  "canvas_width": number;
  "canvas_height": number;
  "layout": JsonValue;
  "status": string;
  "created_at": string;
  "updated_at": string;
}
export interface CertificateListGetResponsePageMeta extends JsonObject {
  "page": number;
  "page_size": number;
  "total_items": number;
  "total_pages": number;
}
export interface CertificateListGetResponseData extends JsonObject {
  "data": CertificateListGetResponseItem[];
  "meta": CertificateListGetResponsePageMeta;
}
export interface CertificateListGetResponse extends ApiEnvelope<CertificateListGetResponseData> {
}

/** Backend request type: Design. */
export interface CertificateCreatePostInput extends JsonObject {
  "name": string;
  "background_url"?: string | null;
  "canvas_width": number;
  "canvas_height": number;
  "layout": JsonValue;
  "status": string;
}
/** Backend response type: models::CertificateTemplateResponse. */
export interface CertificateCreatePostResponseData extends JsonObject {
  "id": string;
  "name": string;
  "name_en": string | null;
  "background_url": string;
  "canvas_width": number;
  "canvas_height": number;
  "layout": JsonValue;
  "status": string;
  "created_at": string;
  "updated_at": string;
}
export interface CertificateCreatePostResponse extends ApiEnvelope<CertificateCreatePostResponseData> {
}

/** Backend response type: models::CertificateTemplateResponse. */
export interface CertificateShowGetResponseData extends JsonObject {
  "id": string;
  "name": string;
  "name_en": string | null;
  "background_url": string;
  "canvas_width": number;
  "canvas_height": number;
  "layout": JsonValue;
  "status": string;
  "created_at": string;
  "updated_at": string;
}
export interface CertificateShowGetResponse extends ApiEnvelope<CertificateShowGetResponseData> {
}

/** Backend request type: Design. */
export interface CertificateUpdatePatchInput extends JsonObject {
  "name": string;
  "background_url"?: string | null;
  "canvas_width": number;
  "canvas_height": number;
  "layout": JsonValue;
  "status": string;
}
/** Backend response type: models::CertificateTemplateResponse. */
export interface CertificateUpdatePatchResponseData extends JsonObject {
  "id": string;
  "name": string;
  "name_en": string | null;
  "background_url": string;
  "canvas_width": number;
  "canvas_height": number;
  "layout": JsonValue;
  "status": string;
  "created_at": string;
  "updated_at": string;
}
export interface CertificateUpdatePatchResponse extends ApiEnvelope<CertificateUpdatePatchResponseData> {
}

/** Backend response type: raw-response. */
export type CertificateBackgroundGetResponse = ArrayBuffer;

/** Backend request type: Preview. */
export interface CertificatePreviewPostInput extends JsonObject {
  "name": string;
  "background_url"?: string | null;
  "canvas_width": number;
  "canvas_height": number;
  "layout": JsonValue;
  "status": string;
  "sample_name": string;
  "sample_course": string;
}
/** Backend response type: raw-response. */
export type CertificatePreviewPostResponse = ArrayBuffer;

/** Backend query type: PaginationQuery. */
export interface CertificateIndexTemplateGetQuery extends QueryParams {
  "page[number]"?: number | null;
  "page[size]"?: number | null;
}
/** Backend response type: crate::models::PagedResult<models::CertificateTemplateResponse>. */
export type CertificateIndexTemplateGetResponse = import("./types.js").CertificateTemplateListResponse;

/** Backend request type: models::CreateCertificateTemplateRequest. */
export type CertificateStoreTemplatePostInput = import("./types.js").CreateCertificateTemplateInput;
/** Backend response type: models::CertificateTemplateResponse. */
export type CertificateStoreTemplatePostResponse = import("./types.js").CertificateTemplateResponse;

/** Backend response type: serde_json::Value. */
export type CertificateDestroyTemplateDeleteResponse = import("./wire.types.js").LmsEmptyMutationResponse;

/** Backend response type: models::CertificateTemplateResponse. */
export type CertificateShowTemplateGetResponse = import("./types.js").CertificateTemplateResponse;

/** Backend request type: models::UpdateCertificateTemplateRequest. */
export type CertificateUpdateTemplatePatchInput = import("./types.js").UpdateCertificateTemplateInput;
/** Backend response type: models::CertificateTemplateResponse. */
export type CertificateUpdateTemplatePatchResponse = import("./types.js").CertificateTemplateResponse;

/** Backend query type: ContactsQuery. */
export type ContactsContactsGetQuery = import("./notification-settings.js").EligibleContactQuery;
/** Backend response type: ContactPage. */
export type ContactsContactsGetResponse = import("./notification-settings.js").LmsNotificationResponse<import("./notification-settings.js").EligibleContactPage>;

/** Backend query type: models::ClassroomListQuery. */
export interface ClassroomIndexClassroomGetQuery extends QueryParams {
  "page[number]"?: number | null;
  "page[size]"?: number | null;
  "search"?: string | null;
  "status"?: string | null;
  "course_id"?: string | null;
  "user_id"?: string | null;
  "teacher_user_id"?: string | null;
  "consultant_user_id"?: string | null;
  "support_user_id"?: string | null;
  "from"?: string | null;
  "to"?: string | null;
}
/** Backend response type: crate::models::PagedResult<models::ClassroomResponse>. */
export interface ClassroomIndexClassroomGetResponseItemTeacherProfile extends JsonObject {
  "user_id": string;
  "short_id"?: string | null;
  "first_name": JsonValue | null;
  "last_name": JsonValue | null;
  "email": string | null;
  "national_code": string | null;
  "phone": string | null;
  "gender": string | null;
}
export interface ClassroomIndexClassroomGetResponseItemConsultantProfile extends JsonObject {
  "user_id": string;
  "short_id"?: string | null;
  "first_name": JsonValue | null;
  "last_name": JsonValue | null;
  "email": string | null;
  "national_code": string | null;
  "phone": string | null;
  "gender": string | null;
}
export interface ClassroomIndexClassroomGetResponseItemSupportProfile extends JsonObject {
  "user_id": string;
  "short_id"?: string | null;
  "first_name": JsonValue | null;
  "last_name": JsonValue | null;
  "email": string | null;
  "national_code": string | null;
  "phone": string | null;
  "gender": string | null;
}
export interface ClassroomIndexClassroomGetResponseItem extends JsonObject {
  "id": string;
  "short_id": string;
  "course_id": string;
  "course_name": string | null;
  "course_category_id": string | null;
  "course_sort_order": number | null;
  "course_passing_mark": number | null;
  "current_user_score": number | null;
  "current_user_passed": boolean | null;
  "session_count": number;
  "completed_session_count": number;
  "progress_rate": number;
  "name": string;
  "code": string | null;
  "description": string | null;
  "info": string | null;
  "classroom_type_id": string | null;
  "school_grade_id": string | null;
  "grade_id": string | null;
  "teacher_user_id": string | null;
  "teacher_profile": ClassroomIndexClassroomGetResponseItemTeacherProfile | null;
  "consultant_user_id": string | null;
  "consultant_profile": ClassroomIndexClassroomGetResponseItemConsultantProfile | null;
  "support_user_id": string | null;
  "support_profile": ClassroomIndexClassroomGetResponseItemSupportProfile | null;
  "student_count": number;
  "capacity": number | null;
  "notifications": JsonValue;
  "weekly_schedule": import("./types.js").ClassroomWeeklyScheduleRule[];
  "check_sessions": JsonValue;
  "starts_at": string | null;
  "ends_at": string | null;
  "status": string;
  "created_at": string;
  "updated_at": string;
}
export interface ClassroomIndexClassroomGetResponsePageMeta extends JsonObject {
  "page": number;
  "page_size": number;
  "total_items": number;
  "total_pages": number;
}
export interface ClassroomIndexClassroomGetResponseData extends JsonObject {
  "data": ClassroomIndexClassroomGetResponseItem[];
  "meta": ClassroomIndexClassroomGetResponsePageMeta;
}
export interface ClassroomIndexClassroomGetResponse extends ApiEnvelope<ClassroomIndexClassroomGetResponseData> {
}

/** Backend request type: models::CreateClassroomRequest. */
export interface ClassroomStoreClassroomPostInput extends JsonObject {
  "course_id": string;
  "name": string;
  "code"?: string | null;
  "description"?: string | null;
  "info"?: string | null;
  "classroom_type_id"?: string | null;
  "school_grade_id"?: string | null;
  "grade_id"?: string | null;
  "teacher_user_id"?: string | null;
  "consultant_user_id"?: string | null;
  "support_user_id"?: string | null;
  "capacity"?: number | null;
  "notifications"?: JsonValue | null;
  "weekly_schedule"?: import("./types.js").ClassroomWeeklyScheduleRuleInput[] | null;
  "check_sessions"?: JsonValue | null;
  "starts_at": string;
  "ends_at"?: string | null;
  "status": string;
}
/** Backend response type: models::ClassroomResponse. */
export interface ClassroomStoreClassroomPostResponseDataTeacherProfile extends JsonObject {
  "user_id": string;
  "short_id"?: string | null;
  "first_name": JsonValue | null;
  "last_name": JsonValue | null;
  "email": string | null;
  "national_code": string | null;
  "phone": string | null;
  "gender": string | null;
}
export interface ClassroomStoreClassroomPostResponseDataConsultantProfile extends JsonObject {
  "user_id": string;
  "short_id"?: string | null;
  "first_name": JsonValue | null;
  "last_name": JsonValue | null;
  "email": string | null;
  "national_code": string | null;
  "phone": string | null;
  "gender": string | null;
}
export interface ClassroomStoreClassroomPostResponseDataSupportProfile extends JsonObject {
  "user_id": string;
  "short_id"?: string | null;
  "first_name": JsonValue | null;
  "last_name": JsonValue | null;
  "email": string | null;
  "national_code": string | null;
  "phone": string | null;
  "gender": string | null;
}
export interface ClassroomStoreClassroomPostResponseData extends JsonObject {
  "id": string;
  "short_id": string;
  "course_id": string;
  "course_name": string | null;
  "course_category_id": string | null;
  "course_sort_order": number | null;
  "course_passing_mark": number | null;
  "current_user_score": number | null;
  "current_user_passed": boolean | null;
  "session_count": number;
  "completed_session_count": number;
  "progress_rate": number;
  "name": string;
  "code": string | null;
  "description": string | null;
  "info": string | null;
  "classroom_type_id": string | null;
  "school_grade_id": string | null;
  "grade_id": string | null;
  "teacher_user_id": string | null;
  "teacher_profile": ClassroomStoreClassroomPostResponseDataTeacherProfile | null;
  "consultant_user_id": string | null;
  "consultant_profile": ClassroomStoreClassroomPostResponseDataConsultantProfile | null;
  "support_user_id": string | null;
  "support_profile": ClassroomStoreClassroomPostResponseDataSupportProfile | null;
  "student_count": number;
  "capacity": number | null;
  "notifications": JsonValue;
  "weekly_schedule": import("./types.js").ClassroomWeeklyScheduleRule[];
  "check_sessions": JsonValue;
  "starts_at": string | null;
  "ends_at": string | null;
  "status": string;
  "created_at": string;
  "updated_at": string;
}
export interface ClassroomStoreClassroomPostResponse extends ApiEnvelope<ClassroomStoreClassroomPostResponseData> {
}

/** Backend response type: serde_json::Value. */
export type ClassroomDestroyClassroomDeleteResponse = import("./wire.types.js").LmsEmptyMutationResponse;

/** Backend response type: models::ClassroomResponse. */
export interface ClassroomShowClassroomGetResponseDataTeacherProfile extends JsonObject {
  "user_id": string;
  "short_id"?: string | null;
  "first_name": JsonValue | null;
  "last_name": JsonValue | null;
  "email": string | null;
  "national_code": string | null;
  "phone": string | null;
  "gender": string | null;
}
export interface ClassroomShowClassroomGetResponseDataConsultantProfile extends JsonObject {
  "user_id": string;
  "short_id"?: string | null;
  "first_name": JsonValue | null;
  "last_name": JsonValue | null;
  "email": string | null;
  "national_code": string | null;
  "phone": string | null;
  "gender": string | null;
}
export interface ClassroomShowClassroomGetResponseDataSupportProfile extends JsonObject {
  "user_id": string;
  "short_id"?: string | null;
  "first_name": JsonValue | null;
  "last_name": JsonValue | null;
  "email": string | null;
  "national_code": string | null;
  "phone": string | null;
  "gender": string | null;
}
export interface ClassroomShowClassroomGetResponseData extends JsonObject {
  "id": string;
  "short_id": string;
  "course_id": string;
  "course_name": string | null;
  "course_category_id": string | null;
  "course_sort_order": number | null;
  "course_passing_mark": number | null;
  "current_user_score": number | null;
  "current_user_passed": boolean | null;
  "session_count": number;
  "completed_session_count": number;
  "progress_rate": number;
  "name": string;
  "code": string | null;
  "description": string | null;
  "info": string | null;
  "classroom_type_id": string | null;
  "school_grade_id": string | null;
  "grade_id": string | null;
  "teacher_user_id": string | null;
  "teacher_profile": ClassroomShowClassroomGetResponseDataTeacherProfile | null;
  "consultant_user_id": string | null;
  "consultant_profile": ClassroomShowClassroomGetResponseDataConsultantProfile | null;
  "support_user_id": string | null;
  "support_profile": ClassroomShowClassroomGetResponseDataSupportProfile | null;
  "student_count": number;
  "capacity": number | null;
  "notifications": JsonValue;
  "weekly_schedule": import("./types.js").ClassroomWeeklyScheduleRule[];
  "check_sessions": JsonValue;
  "starts_at": string | null;
  "ends_at": string | null;
  "status": string;
  "created_at": string;
  "updated_at": string;
}
export interface ClassroomShowClassroomGetResponse extends ApiEnvelope<ClassroomShowClassroomGetResponseData> {
}

/** Backend request type: models::UpdateClassroomRequest. */
export interface ClassroomUpdateClassroomPatchInput extends JsonObject {
  "confirm_session_changes"?: boolean;
  "confirm_recording_reset"?: boolean;
  "course_id"?: string | null;
  "name"?: string | null;
  "code"?: string | null;
  "description"?: string | null;
  "info"?: string | null;
  "classroom_type_id"?: string | null;
  "school_grade_id"?: string | null;
  "grade_id"?: string | null;
  "teacher_user_id"?: string | null;
  "consultant_user_id"?: string | null;
  "support_user_id"?: string | null;
  "capacity"?: number | null;
  "notifications"?: JsonValue | null;
  "weekly_schedule"?: import("./types.js").ClassroomWeeklyScheduleRuleInput[] | null;
  "check_sessions"?: JsonValue | null;
  "starts_at"?: string | null;
  "ends_at"?: string | null;
  "status"?: string | null;
}
/** Backend response type: models::ClassroomResponse. */
export interface ClassroomUpdateClassroomPatchResponseDataTeacherProfile extends JsonObject {
  "user_id": string;
  "short_id"?: string | null;
  "first_name": JsonValue | null;
  "last_name": JsonValue | null;
  "email": string | null;
  "national_code": string | null;
  "phone": string | null;
  "gender": string | null;
}
export interface ClassroomUpdateClassroomPatchResponseDataConsultantProfile extends JsonObject {
  "user_id": string;
  "short_id"?: string | null;
  "first_name": JsonValue | null;
  "last_name": JsonValue | null;
  "email": string | null;
  "national_code": string | null;
  "phone": string | null;
  "gender": string | null;
}
export interface ClassroomUpdateClassroomPatchResponseDataSupportProfile extends JsonObject {
  "user_id": string;
  "short_id"?: string | null;
  "first_name": JsonValue | null;
  "last_name": JsonValue | null;
  "email": string | null;
  "national_code": string | null;
  "phone": string | null;
  "gender": string | null;
}
export interface ClassroomUpdateClassroomPatchResponseData extends JsonObject {
  "id": string;
  "short_id": string;
  "course_id": string;
  "course_name": string | null;
  "course_category_id": string | null;
  "course_sort_order": number | null;
  "course_passing_mark": number | null;
  "current_user_score": number | null;
  "current_user_passed": boolean | null;
  "session_count": number;
  "completed_session_count": number;
  "progress_rate": number;
  "name": string;
  "code": string | null;
  "description": string | null;
  "info": string | null;
  "classroom_type_id": string | null;
  "school_grade_id": string | null;
  "grade_id": string | null;
  "teacher_user_id": string | null;
  "teacher_profile": ClassroomUpdateClassroomPatchResponseDataTeacherProfile | null;
  "consultant_user_id": string | null;
  "consultant_profile": ClassroomUpdateClassroomPatchResponseDataConsultantProfile | null;
  "support_user_id": string | null;
  "support_profile": ClassroomUpdateClassroomPatchResponseDataSupportProfile | null;
  "student_count": number;
  "capacity": number | null;
  "notifications": JsonValue;
  "weekly_schedule": import("./types.js").ClassroomWeeklyScheduleRule[];
  "check_sessions": JsonValue;
  "starts_at": string | null;
  "ends_at": string | null;
  "status": string;
  "created_at": string;
  "updated_at": string;
}
export interface ClassroomUpdateClassroomPatchResponse extends ApiEnvelope<ClassroomUpdateClassroomPatchResponseData> {
}

/** Backend response type: models::CompletionReviewResponse. */
export interface ClassroomShowCompletionGetResponseDataExams extends JsonObject {
  "exam_session_id": string;
  "exam_id": string;
  "name": string;
}
export interface ClassroomShowCompletionGetResponseDataCertificateTemplates extends JsonObject {
  "id": string;
  "name": string;
}
export interface ClassroomShowCompletionGetResponseDataStudentsProfile extends JsonObject {
  "user_id": string;
  "short_id"?: string | null;
  "first_name": JsonValue | null;
  "last_name": JsonValue | null;
  "email": string | null;
  "national_code": string | null;
  "phone": string | null;
  "gender": string | null;
}
export interface ClassroomShowCompletionGetResponseDataStudentsExamScores extends JsonObject {
  "exam_session_id": string;
  "score": number | null;
  "teacher_score": number | null;
  "effective_score": number | null;
  "status": string;
}
export interface ClassroomShowCompletionGetResponseDataStudents extends JsonObject {
  "user_id": string;
  "profile": ClassroomShowCompletionGetResponseDataStudentsProfile | null;
  "exam_scores": ClassroomShowCompletionGetResponseDataStudentsExamScores[];
  "suggested_final_score": number | null;
  "final_score": number | null;
  "passed": boolean | null;
}
export interface ClassroomShowCompletionGetResponseData extends JsonObject {
  "classroom_id": string;
  "classroom_name": string;
  "classroom_status": string;
  "course_id": string;
  "course_name": string;
  "passing_mark": number | null;
  "exams": ClassroomShowCompletionGetResponseDataExams[];
  "certificate_templates": ClassroomShowCompletionGetResponseDataCertificateTemplates[];
  "students": ClassroomShowCompletionGetResponseDataStudents[];
}
export interface ClassroomShowCompletionGetResponse extends ApiEnvelope<ClassroomShowCompletionGetResponseData> {
}

/** Backend request type: models::FinalizeClassroomRequest. */
export interface ClassroomFinalizeClassroomPostInputStudents extends JsonObject {
  "user_id": string;
  "final_score": number;
}
export interface ClassroomFinalizeClassroomPostInput extends JsonObject {
  "idempotency_key": string;
  "students": ClassroomFinalizeClassroomPostInputStudents[];
}
/** Backend response type: models::FinalizeClassroomResponse. */
export interface ClassroomFinalizeClassroomPostResponseData extends JsonObject {
  "classroom_id": string;
  "grades_finalized": number;
  "certificates_issued": number;
  "already_finalized": boolean;
}
export interface ClassroomFinalizeClassroomPostResponse extends ApiEnvelope<ClassroomFinalizeClassroomPostResponseData> {
}

/** Backend query type: PaginationQuery. */
export interface ClassroomIndexClassroomUsersGetQuery extends QueryParams {
  "page[number]"?: number | null;
  "page[size]"?: number | null;
}
/** Backend response type: crate::models::PagedResult<models::ClassroomUserResponse>. */
export interface ClassroomIndexClassroomUsersGetResponseItemProfile extends JsonObject {
  "user_id": string;
  "short_id"?: string | null;
  "first_name": JsonValue | null;
  "last_name": JsonValue | null;
  "email": string | null;
  "national_code": string | null;
  "phone": string | null;
  "gender": string | null;
}
export interface ClassroomIndexClassroomUsersGetResponseItem extends JsonObject {
  "id": string;
  "classroom_id": string;
  "user_id": string;
  "profile": ClassroomIndexClassroomUsersGetResponseItemProfile | null;
  "score": number | null;
  "status": string;
  "session_access": JsonValue | null;
  "created_at": string;
  "updated_at": string;
}
export interface ClassroomIndexClassroomUsersGetResponsePageMeta extends JsonObject {
  "page": number;
  "page_size": number;
  "total_items": number;
  "total_pages": number;
}
export interface ClassroomIndexClassroomUsersGetResponseData extends JsonObject {
  "data": ClassroomIndexClassroomUsersGetResponseItem[];
  "meta": ClassroomIndexClassroomUsersGetResponsePageMeta;
}
export interface ClassroomIndexClassroomUsersGetResponse extends ApiEnvelope<ClassroomIndexClassroomUsersGetResponseData> {
}

/** Backend request type: models::EnrollClassroomUserRequest. */
export interface ClassroomEnrollClassroomUserPostInput extends JsonObject {
  "user_id": string;
  "score"?: number | null;
  "status"?: string | null;
}
/** Backend response type: models::ClassroomUserResponse. */
export interface ClassroomEnrollClassroomUserPostResponseDataProfile extends JsonObject {
  "user_id": string;
  "short_id"?: string | null;
  "first_name": JsonValue | null;
  "last_name": JsonValue | null;
  "email": string | null;
  "national_code": string | null;
  "phone": string | null;
  "gender": string | null;
}
export interface ClassroomEnrollClassroomUserPostResponseData extends JsonObject {
  "id": string;
  "classroom_id": string;
  "user_id": string;
  "profile": ClassroomEnrollClassroomUserPostResponseDataProfile | null;
  "score": number | null;
  "status": string;
  "session_access": JsonValue | null;
  "created_at": string;
  "updated_at": string;
}
export interface ClassroomEnrollClassroomUserPostResponse extends ApiEnvelope<ClassroomEnrollClassroomUserPostResponseData> {
}

/** Backend response type: (). */
export type ClassroomRemoveClassroomUserDeleteResponse = ApiEnvelope<null>;

/** Backend request type: models::UpdateClassroomUserRequest. */
export interface ClassroomUpdateClassroomUserPatchInput extends JsonObject {
  "score"?: number | null;
  "status"?: string | null;
}
/** Backend response type: models::ClassroomUserResponse. */
export interface ClassroomUpdateClassroomUserPatchResponseDataProfile extends JsonObject {
  "user_id": string;
  "short_id"?: string | null;
  "first_name": JsonValue | null;
  "last_name": JsonValue | null;
  "email": string | null;
  "national_code": string | null;
  "phone": string | null;
  "gender": string | null;
}
export interface ClassroomUpdateClassroomUserPatchResponseData extends JsonObject {
  "id": string;
  "classroom_id": string;
  "user_id": string;
  "profile": ClassroomUpdateClassroomUserPatchResponseDataProfile | null;
  "score": number | null;
  "status": string;
  "session_access": JsonValue | null;
  "created_at": string;
  "updated_at": string;
}
export interface ClassroomUpdateClassroomUserPatchResponse extends ApiEnvelope<ClassroomUpdateClassroomUserPatchResponseData> {
}

/** Backend request type: models::MoveClassroomUserRequest. */
export interface ClassroomMoveClassroomUserPostInput extends JsonObject {
  "to_classroom_id": string;
}
/** Backend response type: models::ClassroomUserResponse. */
export interface ClassroomMoveClassroomUserPostResponseDataProfile extends JsonObject {
  "user_id": string;
  "short_id"?: string | null;
  "first_name": JsonValue | null;
  "last_name": JsonValue | null;
  "email": string | null;
  "national_code": string | null;
  "phone": string | null;
  "gender": string | null;
}
export interface ClassroomMoveClassroomUserPostResponseData extends JsonObject {
  "id": string;
  "classroom_id": string;
  "user_id": string;
  "profile": ClassroomMoveClassroomUserPostResponseDataProfile | null;
  "score": number | null;
  "status": string;
  "session_access": JsonValue | null;
  "created_at": string;
  "updated_at": string;
}
export interface ClassroomMoveClassroomUserPostResponse extends ApiEnvelope<ClassroomMoveClassroomUserPostResponseData> {
}

/** Backend request type: IdBatch. */
export interface IntegrationBatchClassroomsPostInput extends JsonObject {
  "ids"?: string[];
}
/** Backend response type: Value. */
export type IntegrationBatchClassroomsPostResponseData = import("./wire.types.js").LmsBatchClassrooms;
export type IntegrationBatchClassroomsPostResponse = ApiEnvelope<import("./wire.types.js").LmsBatchClassrooms>;

/** Backend response type: api. */
export type DisplaySnapshotGetResponse = import("./display.types.js").LmsDisplaySnapshot;

/** Backend request type: SocketAuthorization. */
export type DisplayAuthorizePostInput = import("./display.types.js").LmsDisplayAuthorizeInput;
/** Backend response type: api. */
export type DisplayAuthorizePostResponse = import("./display.types.js").LmsDisplayAuthorizeResponse;

/** Backend response type: Vec<models::ClassroomSessionTypeResponse>. */
export interface ClassroomIndexSessionTypesGetResponseItem extends JsonObject {
  "id": string;
  "code": string;
  "name": string;
  "name_fa": string | null;
  "is_online": boolean;
  "status": string;
  "sort_order": number;
  "created_at": string;
  "updated_at": string;
}
export interface ClassroomIndexSessionTypesGetResponse extends ApiEnvelope<ClassroomIndexSessionTypesGetResponseItem[]> {
}

/** Backend query type: models::SessionListQuery. */
export interface ClassroomIndexSessionGetQuery extends QueryParams {
  "page[number]"?: number | null;
  "page[size]"?: number | null;
  "status"?: string | null;
  "classroom_id"?: string | null;
  "user_id"?: string | null;
  "from"?: string | null;
  "to"?: string | null;
}
/** Backend response type: crate::models::PagedResult<models::SessionResponse>. */
export interface ClassroomIndexSessionGetResponseItemCourseSession extends JsonObject {
  "id": string;
  "course_id": string;
  "name": string;
  "description": string | null;
  "sort_order": number;
  "session_type": string;
  "session_type_id": string | null;
  "duration_minutes": number | null;
  "status": string;
  "drm_mixed_media_id": string | null;
}
export interface ClassroomIndexSessionGetResponseItemSessionType extends JsonObject {
  "id": string;
  "code": string;
  "name": string;
  "name_fa": string | null;
  "is_online": boolean;
  "status": string;
  "sort_order": number;
  "created_at": string;
  "updated_at": string;
}
export interface ClassroomIndexSessionGetResponseItemTeacherProfile extends JsonObject {
  "user_id": string;
  "short_id"?: string | null;
  "first_name": JsonValue | null;
  "last_name": JsonValue | null;
  "email": string | null;
  "national_code": string | null;
  "phone": string | null;
  "gender": string | null;
}
export interface ClassroomIndexSessionGetResponseItemMedia extends JsonObject {
  "recording_view_path": string | null;
  "recordings_api_path": string | null;
  "playback_view_path": string | null;
  "drm_mixed_media_id": string | null;
  "drm_manifest_path": string | null;
}
export interface ClassroomIndexSessionGetResponseItem extends JsonObject {
  "id": string;
  "classroom_id": string;
  "classroom_name": string | null;
  "course_session_id": string | null;
  "course_session": ClassroomIndexSessionGetResponseItemCourseSession | null;
  "course_session_type_id": string | null;
  "session_type": ClassroomIndexSessionGetResponseItemSessionType | null;
  "is_complementary": boolean;
  "name": string | null;
  "session_number": number | null;
  "duration_minutes": number | null;
  "description": string | null;
  "teacher_user_id": string | null;
  "teacher_profile": ClassroomIndexSessionGetResponseItemTeacherProfile | null;
  "locked": boolean;
  "auto_unlock": boolean;
  "auto_present": boolean;
  "playback_attendance_eligible"?: boolean | null;
  "solo_video_teacher_id"?: string | null;
  "solo_video_student"?: boolean | null;
  "invited": boolean;
  "student_user_ids": string[] | null;
  "session_room_id": string | null;
  "session_lifecycle_status": string | null;
  "session_access_mode": string;
  "session_archive_ready": boolean;
  "media": ClassroomIndexSessionGetResponseItemMedia;
  "starts_at": string | null;
  "ends_at": string | null;
  "status": string;
  "created_at": string;
  "updated_at": string;
}
export interface ClassroomIndexSessionGetResponsePageMeta extends JsonObject {
  "page": number;
  "page_size": number;
  "total_items": number;
  "total_pages": number;
}
export interface ClassroomIndexSessionGetResponseData extends JsonObject {
  "data": ClassroomIndexSessionGetResponseItem[];
  "meta": ClassroomIndexSessionGetResponsePageMeta;
}
export interface ClassroomIndexSessionGetResponse extends ApiEnvelope<ClassroomIndexSessionGetResponseData> {
}

/** Backend request type: models::CreateSessionRequest. */
export interface ClassroomStoreSessionPostInput extends JsonObject {
  "student_user_ids"?: string[] | null;
  "classroom_id": string;
  "course_session_id"?: string | null;
  "course_session_type_id"?: string | null;
  "name"?: string | null;
  "session_number"?: number | null;
  "duration_minutes"?: number | null;
  "description"?: string | null;
  "teacher_user_id"?: string | null;
  "locked"?: boolean | null;
  "auto_unlock"?: boolean | null;
  "auto_present"?: boolean | null;
  "invited"?: boolean | null;
  "starts_at"?: string | null;
  "status": string;
}
/** Backend response type: models::SessionResponse. */
export interface ClassroomStoreSessionPostResponseDataCourseSession extends JsonObject {
  "id": string;
  "course_id": string;
  "name": string;
  "description": string | null;
  "sort_order": number;
  "session_type": string;
  "session_type_id": string | null;
  "duration_minutes": number | null;
  "status": string;
  "drm_mixed_media_id": string | null;
}
export interface ClassroomStoreSessionPostResponseDataSessionType extends JsonObject {
  "id": string;
  "code": string;
  "name": string;
  "name_fa": string | null;
  "is_online": boolean;
  "status": string;
  "sort_order": number;
  "created_at": string;
  "updated_at": string;
}
export interface ClassroomStoreSessionPostResponseDataTeacherProfile extends JsonObject {
  "user_id": string;
  "short_id"?: string | null;
  "first_name": JsonValue | null;
  "last_name": JsonValue | null;
  "email": string | null;
  "national_code": string | null;
  "phone": string | null;
  "gender": string | null;
}
export interface ClassroomStoreSessionPostResponseDataMedia extends JsonObject {
  "recording_view_path": string | null;
  "recordings_api_path": string | null;
  "playback_view_path": string | null;
  "drm_mixed_media_id": string | null;
  "drm_manifest_path": string | null;
}
export interface ClassroomStoreSessionPostResponseData extends JsonObject {
  "id": string;
  "classroom_id": string;
  "classroom_name": string | null;
  "course_session_id": string | null;
  "course_session": ClassroomStoreSessionPostResponseDataCourseSession | null;
  "course_session_type_id": string | null;
  "session_type": ClassroomStoreSessionPostResponseDataSessionType | null;
  "is_complementary": boolean;
  "name": string | null;
  "session_number": number | null;
  "duration_minutes": number | null;
  "description": string | null;
  "teacher_user_id": string | null;
  "teacher_profile": ClassroomStoreSessionPostResponseDataTeacherProfile | null;
  "locked": boolean;
  "auto_unlock": boolean;
  "auto_present": boolean;
  "playback_attendance_eligible"?: boolean | null;
  "solo_video_teacher_id"?: string | null;
  "solo_video_student"?: boolean | null;
  "invited": boolean;
  "student_user_ids": string[] | null;
  "session_room_id": string | null;
  "session_lifecycle_status": string | null;
  "session_access_mode": string;
  "session_archive_ready": boolean;
  "media": ClassroomStoreSessionPostResponseDataMedia;
  "starts_at": string | null;
  "ends_at": string | null;
  "status": string;
  "created_at": string;
  "updated_at": string;
}
export interface ClassroomStoreSessionPostResponse extends ApiEnvelope<ClassroomStoreSessionPostResponseData> {
}

/** Backend response type: serde_json::Value. */
export type ClassroomDestroySessionDeleteResponse = import("./wire.types.js").LmsEmptyMutationResponse;

/** Backend response type: models::SessionResponse. */
export interface ClassroomShowSessionGetResponseDataCourseSession extends JsonObject {
  "id": string;
  "course_id": string;
  "name": string;
  "description": string | null;
  "sort_order": number;
  "session_type": string;
  "session_type_id": string | null;
  "duration_minutes": number | null;
  "status": string;
  "drm_mixed_media_id": string | null;
}
export interface ClassroomShowSessionGetResponseDataSessionType extends JsonObject {
  "id": string;
  "code": string;
  "name": string;
  "name_fa": string | null;
  "is_online": boolean;
  "status": string;
  "sort_order": number;
  "created_at": string;
  "updated_at": string;
}
export interface ClassroomShowSessionGetResponseDataTeacherProfile extends JsonObject {
  "user_id": string;
  "short_id"?: string | null;
  "first_name": JsonValue | null;
  "last_name": JsonValue | null;
  "email": string | null;
  "national_code": string | null;
  "phone": string | null;
  "gender": string | null;
}
export interface ClassroomShowSessionGetResponseDataMedia extends JsonObject {
  "recording_view_path": string | null;
  "recordings_api_path": string | null;
  "playback_view_path": string | null;
  "drm_mixed_media_id": string | null;
  "drm_manifest_path": string | null;
}
export interface ClassroomShowSessionGetResponseData extends JsonObject {
  "id": string;
  "classroom_id": string;
  "classroom_name": string | null;
  "course_session_id": string | null;
  "course_session": ClassroomShowSessionGetResponseDataCourseSession | null;
  "course_session_type_id": string | null;
  "session_type": ClassroomShowSessionGetResponseDataSessionType | null;
  "is_complementary": boolean;
  "name": string | null;
  "session_number": number | null;
  "duration_minutes": number | null;
  "description": string | null;
  "teacher_user_id": string | null;
  "teacher_profile": ClassroomShowSessionGetResponseDataTeacherProfile | null;
  "locked": boolean;
  "auto_unlock": boolean;
  "auto_present": boolean;
  "playback_attendance_eligible"?: boolean | null;
  "solo_video_teacher_id"?: string | null;
  "solo_video_student"?: boolean | null;
  "invited": boolean;
  "student_user_ids": string[] | null;
  "session_room_id": string | null;
  "session_lifecycle_status": string | null;
  "session_access_mode": string;
  "session_archive_ready": boolean;
  "media": ClassroomShowSessionGetResponseDataMedia;
  "starts_at": string | null;
  "ends_at": string | null;
  "status": string;
  "created_at": string;
  "updated_at": string;
}
export interface ClassroomShowSessionGetResponse extends ApiEnvelope<ClassroomShowSessionGetResponseData> {
}

/** Backend request type: models::UpdateSessionRequest. */
export interface ClassroomUpdateSessionPatchInput extends JsonObject {
  "confirm_recording_reset"?: boolean;
  "shift_following_sessions"?: boolean;
  "classroom_id"?: string | null;
  "course_session_id"?: string | null;
  "course_session_type_id"?: string | null;
  "name"?: string | null;
  "session_number"?: number | null;
  "duration_minutes"?: number | null;
  "description"?: string | null;
  "teacher_user_id"?: string | null;
  "locked"?: boolean | null;
  "auto_unlock"?: boolean | null;
  "auto_present"?: boolean | null;
  "invited"?: boolean | null;
  "starts_at"?: string | null;
  "status"?: string | null;
}
/** Backend response type: models::SessionResponse. */
export interface ClassroomUpdateSessionPatchResponseDataCourseSession extends JsonObject {
  "id": string;
  "course_id": string;
  "name": string;
  "description": string | null;
  "sort_order": number;
  "session_type": string;
  "session_type_id": string | null;
  "duration_minutes": number | null;
  "status": string;
  "drm_mixed_media_id": string | null;
}
export interface ClassroomUpdateSessionPatchResponseDataSessionType extends JsonObject {
  "id": string;
  "code": string;
  "name": string;
  "name_fa": string | null;
  "is_online": boolean;
  "status": string;
  "sort_order": number;
  "created_at": string;
  "updated_at": string;
}
export interface ClassroomUpdateSessionPatchResponseDataTeacherProfile extends JsonObject {
  "user_id": string;
  "short_id"?: string | null;
  "first_name": JsonValue | null;
  "last_name": JsonValue | null;
  "email": string | null;
  "national_code": string | null;
  "phone": string | null;
  "gender": string | null;
}
export interface ClassroomUpdateSessionPatchResponseDataMedia extends JsonObject {
  "recording_view_path": string | null;
  "recordings_api_path": string | null;
  "playback_view_path": string | null;
  "drm_mixed_media_id": string | null;
  "drm_manifest_path": string | null;
}
export interface ClassroomUpdateSessionPatchResponseData extends JsonObject {
  "id": string;
  "classroom_id": string;
  "classroom_name": string | null;
  "course_session_id": string | null;
  "course_session": ClassroomUpdateSessionPatchResponseDataCourseSession | null;
  "course_session_type_id": string | null;
  "session_type": ClassroomUpdateSessionPatchResponseDataSessionType | null;
  "is_complementary": boolean;
  "name": string | null;
  "session_number": number | null;
  "duration_minutes": number | null;
  "description": string | null;
  "teacher_user_id": string | null;
  "teacher_profile": ClassroomUpdateSessionPatchResponseDataTeacherProfile | null;
  "locked": boolean;
  "auto_unlock": boolean;
  "auto_present": boolean;
  "playback_attendance_eligible"?: boolean | null;
  "solo_video_teacher_id"?: string | null;
  "solo_video_student"?: boolean | null;
  "invited": boolean;
  "student_user_ids": string[] | null;
  "session_room_id": string | null;
  "session_lifecycle_status": string | null;
  "session_access_mode": string;
  "session_archive_ready": boolean;
  "media": ClassroomUpdateSessionPatchResponseDataMedia;
  "starts_at": string | null;
  "ends_at": string | null;
  "status": string;
  "created_at": string;
  "updated_at": string;
}
export interface ClassroomUpdateSessionPatchResponse extends ApiEnvelope<ClassroomUpdateSessionPatchResponseData> {
}

/** Backend query type: PaginationQuery. */
export interface ClassroomIndexAttendanceGetQuery extends QueryParams {
  "page[number]"?: number | null;
  "page[size]"?: number | null;
}
/** Backend response type: crate::models::PagedResult<models::AbsenceResponse>. */
export interface ClassroomIndexAttendanceGetResponseItemProfile extends JsonObject {
  "user_id": string;
  "short_id"?: string | null;
  "first_name": JsonValue | null;
  "last_name": JsonValue | null;
  "email": string | null;
  "national_code": string | null;
  "phone": string | null;
  "gender": string | null;
}
export interface ClassroomIndexAttendanceGetResponseItem extends JsonObject {
  "id": string;
  "classroom_session_id": string;
  "user_id": string;
  "profile": ClassroomIndexAttendanceGetResponseItemProfile | null;
  "status": string;
  "absence_reason": string | null;
  "attendance_mode": "online" | "in_person";
  "online": boolean;
  "attended_seconds": number | null;
  "description": string | null;
  "ratings": JsonValue;
  "created_at": string;
  "updated_at": string;
}
export interface ClassroomIndexAttendanceGetResponsePageMeta extends JsonObject {
  "page": number;
  "page_size": number;
  "total_items": number;
  "total_pages": number;
}
export interface ClassroomIndexAttendanceGetResponseData extends JsonObject {
  "data": ClassroomIndexAttendanceGetResponseItem[];
  "meta": ClassroomIndexAttendanceGetResponsePageMeta;
}
export interface ClassroomIndexAttendanceGetResponse extends ApiEnvelope<ClassroomIndexAttendanceGetResponseData> {
}

/** Backend request type: models::BatchAttendanceRequest. */
export interface ClassroomRecordAttendancePutInputItems extends JsonObject {
  "user_id": string;
  "status": string;
  "absence_reason"?: string | null;
  "ratings"?: JsonValue | null;
  "description"?: string | null;
  "online"?: boolean | null;
  "attended_seconds"?: number | null;
}
export interface ClassroomRecordAttendancePutInput extends JsonObject {
  "items": ClassroomRecordAttendancePutInputItems[];
  "idempotency_key": string;
}
/** Backend response type: models::BatchAttendanceResponse. */
export interface ClassroomRecordAttendancePutResponseData extends JsonObject {
  "classroom_session_id": string;
  "updated": number;
}
export interface ClassroomRecordAttendancePutResponse extends ApiEnvelope<ClassroomRecordAttendancePutResponseData> {
}

/** Backend query type: Filters. */
export interface ClassroomIndexGetApiV1ClassroomsSessionsIdRegisterQuery extends QueryParams {
  "status"?: string | null;
  "page"?: number | null;
  "size"?: number | null;
}
/** Backend response type: raw-response. */
export type ClassroomIndexGetApiV1ClassroomsSessionsIdRegisterResponse = Awaited<ReturnType<import("./register.js").ClassroomRegisters["get"]>>["data"];

/** Backend request type: Batch. */
export interface ClassroomUpdatePatchInputItems extends JsonObject {
  "user_id": string;
  "status": string;
  "absence_reason"?: string | null;
  "online": boolean;
}
export interface ClassroomUpdatePatchInput extends JsonObject {
  "request_id": string;
  "confirm_economy"?: boolean;
  "items": ClassroomUpdatePatchInputItems[];
}
/** Backend response type: raw-response. */
export type ClassroomUpdatePatchResponse = Awaited<ReturnType<import("./register.js").ClassroomRegisters["save"]>>["data"];

/** Backend response type: bool. */
export interface ClassroomModerationGetResponse extends ApiEnvelope<boolean> {
}

/** Backend query type: super::calendar::CalendarQuery. */
export type ClassroomCalendarGetQuery = import("./calendar.types.js").ClassroomCalendarQuery;
/** Backend response type: super::calendar::CalendarResponse. */
export type ClassroomCalendarGetResponseData = import("./calendar.types.js").ClassroomCalendarData;
export type ClassroomCalendarGetResponse = import("./calendar.types.js").ClassroomCalendarResponse;

/** Backend response type: Vec<RoomLink>. */
export interface ClassroomIndexGetApiV1ClassroomsSessionsRoomLinksResponseItem extends JsonObject {
  "session_id": string;
  "room_id": string;
  "teaching": boolean;
}
export interface ClassroomIndexGetApiV1ClassroomsSessionsRoomLinksResponse extends ApiEnvelope<ClassroomIndexGetApiV1ClassroomsSessionsRoomLinksResponseItem[]> {
}

/** Backend query type: models::TodaySessionListQuery. */
export interface ClassroomIndexTodaySessionsGetQuery extends QueryParams {
  "page[number]"?: number | null;
  "page[size]"?: number | null;
  "date"?: string | null;
  "timezone_offset_minutes"?: number | null;
}
/** Backend response type: crate::models::PagedResult<models::SessionResponse>. */
export interface ClassroomIndexTodaySessionsGetResponseItemCourseSession extends JsonObject {
  "id": string;
  "course_id": string;
  "name": string;
  "description": string | null;
  "sort_order": number;
  "session_type": string;
  "session_type_id": string | null;
  "duration_minutes": number | null;
  "status": string;
  "drm_mixed_media_id": string | null;
}
export interface ClassroomIndexTodaySessionsGetResponseItemSessionType extends JsonObject {
  "id": string;
  "code": string;
  "name": string;
  "name_fa": string | null;
  "is_online": boolean;
  "status": string;
  "sort_order": number;
  "created_at": string;
  "updated_at": string;
}
export interface ClassroomIndexTodaySessionsGetResponseItemTeacherProfile extends JsonObject {
  "user_id": string;
  "short_id"?: string | null;
  "first_name": JsonValue | null;
  "last_name": JsonValue | null;
  "email": string | null;
  "national_code": string | null;
  "phone": string | null;
  "gender": string | null;
}
export interface ClassroomIndexTodaySessionsGetResponseItemMedia extends JsonObject {
  "recording_view_path": string | null;
  "recordings_api_path": string | null;
  "playback_view_path": string | null;
  "drm_mixed_media_id": string | null;
  "drm_manifest_path": string | null;
}
export interface ClassroomIndexTodaySessionsGetResponseItem extends JsonObject {
  "id": string;
  "classroom_id": string;
  "classroom_name": string | null;
  "course_session_id": string | null;
  "course_session": ClassroomIndexTodaySessionsGetResponseItemCourseSession | null;
  "course_session_type_id": string | null;
  "session_type": ClassroomIndexTodaySessionsGetResponseItemSessionType | null;
  "is_complementary": boolean;
  "name": string | null;
  "session_number": number | null;
  "duration_minutes": number | null;
  "description": string | null;
  "teacher_user_id": string | null;
  "teacher_profile": ClassroomIndexTodaySessionsGetResponseItemTeacherProfile | null;
  "locked": boolean;
  "auto_unlock": boolean;
  "auto_present": boolean;
  "playback_attendance_eligible"?: boolean | null;
  "solo_video_teacher_id"?: string | null;
  "solo_video_student"?: boolean | null;
  "invited": boolean;
  "student_user_ids": string[] | null;
  "session_room_id": string | null;
  "session_lifecycle_status": string | null;
  "session_access_mode": string;
  "session_archive_ready": boolean;
  "media": ClassroomIndexTodaySessionsGetResponseItemMedia;
  "starts_at": string | null;
  "ends_at": string | null;
  "status": string;
  "created_at": string;
  "updated_at": string;
}
export interface ClassroomIndexTodaySessionsGetResponsePageMeta extends JsonObject {
  "page": number;
  "page_size": number;
  "total_items": number;
  "total_pages": number;
}
export interface ClassroomIndexTodaySessionsGetResponseData extends JsonObject {
  "data": ClassroomIndexTodaySessionsGetResponseItem[];
  "meta": ClassroomIndexTodaySessionsGetResponsePageMeta;
}
export interface ClassroomIndexTodaySessionsGetResponse extends ApiEnvelope<ClassroomIndexTodaySessionsGetResponseData> {
}

/** Backend response type: Value. */
export type IntegrationCurrentClassroomUsersGetResponseData = import("./wire.types.js").LmsCurrentClassroomUsers;
export type IntegrationCurrentClassroomUsersGetResponse = ApiEnvelope<import("./wire.types.js").LmsCurrentClassroomUsers>;

/** Backend request type: UserIdBatch. */
export interface IntegrationDropoutEligibilityPostInput extends JsonObject {
  "user_ids"?: string[];
}
/** Backend response type: Value. */
export type IntegrationDropoutEligibilityPostResponseData = import("./wire.types.js").LmsDropoutEligibility;
export type IntegrationDropoutEligibilityPostResponse = ApiEnvelope<import("./wire.types.js").LmsDropoutEligibility>;

/** Backend query type: PaginationQuery. */
export interface ClassroomIndexAbsencesGetQuery extends QueryParams {
  "page[number]"?: number | null;
  "page[size]"?: number | null;
}
/** Backend response type: crate::models::PagedResult<models::AbsenceResponse>. */
export interface ClassroomIndexAbsencesGetResponseItemProfile extends JsonObject {
  "user_id": string;
  "short_id"?: string | null;
  "first_name": JsonValue | null;
  "last_name": JsonValue | null;
  "email": string | null;
  "national_code": string | null;
  "phone": string | null;
  "gender": string | null;
}
export interface ClassroomIndexAbsencesGetResponseItem extends JsonObject {
  "id": string;
  "classroom_session_id": string;
  "user_id": string;
  "profile": ClassroomIndexAbsencesGetResponseItemProfile | null;
  "status": string;
  "absence_reason": string | null;
  "attendance_mode": "online" | "in_person";
  "online": boolean;
  "attended_seconds": number | null;
  "description": string | null;
  "ratings": JsonValue;
  "created_at": string;
  "updated_at": string;
}
export interface ClassroomIndexAbsencesGetResponsePageMeta extends JsonObject {
  "page": number;
  "page_size": number;
  "total_items": number;
  "total_pages": number;
}
export interface ClassroomIndexAbsencesGetResponseData extends JsonObject {
  "data": ClassroomIndexAbsencesGetResponseItem[];
  "meta": ClassroomIndexAbsencesGetResponsePageMeta;
}
export interface ClassroomIndexAbsencesGetResponse extends ApiEnvelope<ClassroomIndexAbsencesGetResponseData> {
}

/** Backend response type: Branding. */
export type BrandingShowGetResponseData = import("./branding.types.js").LmsBranding;
export type BrandingShowGetResponse = import("@faiber/sdk-core").ApiEnvelope<import("./branding.types.js").LmsBranding>;

/** Backend request type: Branding. */
export type BrandingUpdatePutInput = import("./branding.types.js").LmsBrandingInput;
/** Backend response type: Branding. */
export type BrandingUpdatePutResponseData = import("./branding.types.js").LmsBranding;
export type BrandingUpdatePutResponse = import("@faiber/sdk-core").ApiEnvelope<import("./branding.types.js").LmsBranding>;

/** Backend request type: multipart/form-data. */
export type BrandingUploadPostInput = FormData;
/** Backend response type: serde_json::Value. */
export type BrandingUploadPostResponseData = import("./wire.types.js").LmsBrandingUpload;
export type BrandingUploadPostResponse = ApiEnvelope<import("./wire.types.js").LmsBrandingUpload>;

/** Backend query type: PaginationQuery. */
export interface ConfigIndexClassroomTypeGetQuery extends QueryParams {
  "page[number]"?: number | null;
  "page[size]"?: number | null;
}
/** Backend response type: crate::models::PagedResult<models::ClassroomTypeResponse>. */
export interface ConfigIndexClassroomTypeGetResponseItem extends JsonObject {
  "id": string;
  "name": string;
  "created_at": string;
}
export interface ConfigIndexClassroomTypeGetResponsePageMeta extends JsonObject {
  "page": number;
  "page_size": number;
  "total_items": number;
  "total_pages": number;
}
export interface ConfigIndexClassroomTypeGetResponseData extends JsonObject {
  "data": ConfigIndexClassroomTypeGetResponseItem[];
  "meta": ConfigIndexClassroomTypeGetResponsePageMeta;
}
export interface ConfigIndexClassroomTypeGetResponse extends ApiEnvelope<ConfigIndexClassroomTypeGetResponseData> {
}

/** Backend request type: models::CreateClassroomTypeRequest. */
export interface ConfigStoreClassroomTypePostInput extends JsonObject {
  "name": string;
}
/** Backend response type: models::ClassroomTypeResponse. */
export interface ConfigStoreClassroomTypePostResponseData extends JsonObject {
  "id": string;
  "name": string;
  "created_at": string;
}
export interface ConfigStoreClassroomTypePostResponse extends ApiEnvelope<ConfigStoreClassroomTypePostResponseData> {
}

/** Backend response type: models::ClassroomTypeResponse. */
export interface ConfigShowClassroomTypeGetResponseData extends JsonObject {
  "id": string;
  "name": string;
  "created_at": string;
}
export interface ConfigShowClassroomTypeGetResponse extends ApiEnvelope<ConfigShowClassroomTypeGetResponseData> {
}

/** Backend request type: models::UpdateClassroomTypeRequest. */
export interface ConfigUpdateClassroomTypePatchInput extends JsonObject {
  "name"?: string | null;
}
/** Backend response type: models::ClassroomTypeResponse. */
export interface ConfigUpdateClassroomTypePatchResponseData extends JsonObject {
  "id": string;
  "name": string;
  "created_at": string;
}
export interface ConfigUpdateClassroomTypePatchResponse extends ApiEnvelope<ConfigUpdateClassroomTypePatchResponseData> {
}

/** Backend query type: PaginationQuery. */
export interface ConfigIndexEducationDayGetQuery extends QueryParams {
  "page[number]"?: number | null;
  "page[size]"?: number | null;
}
/** Backend response type: crate::models::PagedResult<models::EducationDayResponse>. */
export interface ConfigIndexEducationDayGetResponseItem extends JsonObject {
  "id": string;
  "day_date": string;
  "is_holiday": boolean;
  "label": string | null;
  "created_at": string;
}
export interface ConfigIndexEducationDayGetResponsePageMeta extends JsonObject {
  "page": number;
  "page_size": number;
  "total_items": number;
  "total_pages": number;
}
export interface ConfigIndexEducationDayGetResponseData extends JsonObject {
  "data": ConfigIndexEducationDayGetResponseItem[];
  "meta": ConfigIndexEducationDayGetResponsePageMeta;
}
export interface ConfigIndexEducationDayGetResponse extends ApiEnvelope<ConfigIndexEducationDayGetResponseData> {
}

/** Backend request type: models::CreateEducationDayRequest. */
export interface ConfigStoreEducationDayPostInput extends JsonObject {
  "day_date": string;
  "is_holiday": boolean;
  "label"?: string | null;
}
/** Backend response type: models::EducationDayResponse. */
export interface ConfigStoreEducationDayPostResponseData extends JsonObject {
  "id": string;
  "day_date": string;
  "is_holiday": boolean;
  "label": string | null;
  "created_at": string;
}
export interface ConfigStoreEducationDayPostResponse extends ApiEnvelope<ConfigStoreEducationDayPostResponseData> {
}

/** Backend response type: models::EducationDayResponse. */
export interface ConfigShowEducationDayGetResponseData extends JsonObject {
  "id": string;
  "day_date": string;
  "is_holiday": boolean;
  "label": string | null;
  "created_at": string;
}
export interface ConfigShowEducationDayGetResponse extends ApiEnvelope<ConfigShowEducationDayGetResponseData> {
}

/** Backend request type: models::UpdateEducationDayRequest. */
export interface ConfigUpdateEducationDayPatchInput extends JsonObject {
  "day_date"?: string | null;
  "is_holiday"?: boolean | null;
  "label"?: string | null;
}
/** Backend response type: models::EducationDayResponse. */
export interface ConfigUpdateEducationDayPatchResponseData extends JsonObject {
  "id": string;
  "day_date": string;
  "is_holiday": boolean;
  "label": string | null;
  "created_at": string;
}
export interface ConfigUpdateEducationDayPatchResponse extends ApiEnvelope<ConfigUpdateEducationDayPatchResponseData> {
}

/** Backend query type: PaginationQuery. */
export interface ConfigIndexGradeGetQuery extends QueryParams {
  "page[number]"?: number | null;
  "page[size]"?: number | null;
}
/** Backend response type: crate::models::PagedResult<models::GradeResponse>. */
export interface ConfigIndexGradeGetResponseItem extends JsonObject {
  "id": string;
  "name": string;
  "sort_order": number;
  "created_at": string;
}
export interface ConfigIndexGradeGetResponsePageMeta extends JsonObject {
  "page": number;
  "page_size": number;
  "total_items": number;
  "total_pages": number;
}
export interface ConfigIndexGradeGetResponseData extends JsonObject {
  "data": ConfigIndexGradeGetResponseItem[];
  "meta": ConfigIndexGradeGetResponsePageMeta;
}
export interface ConfigIndexGradeGetResponse extends ApiEnvelope<ConfigIndexGradeGetResponseData> {
}

/** Backend request type: models::CreateGradeRequest. */
export interface ConfigStoreGradePostInput extends JsonObject {
  "name": string;
  "sort_order": number;
}
/** Backend response type: models::GradeResponse. */
export interface ConfigStoreGradePostResponseData extends JsonObject {
  "id": string;
  "name": string;
  "sort_order": number;
  "created_at": string;
}
export interface ConfigStoreGradePostResponse extends ApiEnvelope<ConfigStoreGradePostResponseData> {
}

/** Backend response type: models::GradeResponse. */
export interface ConfigShowGradeGetResponseData extends JsonObject {
  "id": string;
  "name": string;
  "sort_order": number;
  "created_at": string;
}
export interface ConfigShowGradeGetResponse extends ApiEnvelope<ConfigShowGradeGetResponseData> {
}

/** Backend request type: models::UpdateGradeRequest. */
export interface ConfigUpdateGradePatchInput extends JsonObject {
  "name"?: string | null;
  "sort_order"?: number | null;
}
/** Backend response type: models::GradeResponse. */
export interface ConfigUpdateGradePatchResponseData extends JsonObject {
  "id": string;
  "name": string;
  "sort_order": number;
  "created_at": string;
}
export interface ConfigUpdateGradePatchResponse extends ApiEnvelope<ConfigUpdateGradePatchResponseData> {
}

/** Backend query type: PaginationQuery. */
export interface ConfigIndexHolidayGetQuery extends QueryParams {
  "page[number]"?: number | null;
  "page[size]"?: number | null;
}
/** Backend response type: crate::models::PagedResult<models::HolidayResponse>. */
export interface ConfigIndexHolidayGetResponseItem extends JsonObject {
  "id": string;
  "name": string;
  "description": string | null;
  "holiday_date": string;
  "sort_order": number;
  "status": string;
  "created_at": string;
  "updated_at": string;
}
export interface ConfigIndexHolidayGetResponsePageMeta extends JsonObject {
  "page": number;
  "page_size": number;
  "total_items": number;
  "total_pages": number;
}
export interface ConfigIndexHolidayGetResponseData extends JsonObject {
  "data": ConfigIndexHolidayGetResponseItem[];
  "meta": ConfigIndexHolidayGetResponsePageMeta;
}
export interface ConfigIndexHolidayGetResponse extends ApiEnvelope<ConfigIndexHolidayGetResponseData> {
}

/** Backend request type: models::CreateHolidayRequest. */
export interface ConfigStoreHolidayPostInput extends JsonObject {
  "name": string;
  "description"?: string | null;
  "holiday_date": string;
  "sort_order": number;
  "status": string;
}
/** Backend response type: models::HolidayResponse. */
export interface ConfigStoreHolidayPostResponseData extends JsonObject {
  "id": string;
  "name": string;
  "description": string | null;
  "holiday_date": string;
  "sort_order": number;
  "status": string;
  "created_at": string;
  "updated_at": string;
}
export interface ConfigStoreHolidayPostResponse extends ApiEnvelope<ConfigStoreHolidayPostResponseData> {
}

/** Backend response type: models::HolidayResponse. */
export interface ConfigShowHolidayGetResponseData extends JsonObject {
  "id": string;
  "name": string;
  "description": string | null;
  "holiday_date": string;
  "sort_order": number;
  "status": string;
  "created_at": string;
  "updated_at": string;
}
export interface ConfigShowHolidayGetResponse extends ApiEnvelope<ConfigShowHolidayGetResponseData> {
}

/** Backend request type: models::UpdateHolidayRequest. */
export interface ConfigUpdateHolidayPatchInput extends JsonObject {
  "name"?: string | null;
  "description"?: string | null;
  "holiday_date"?: string | null;
  "sort_order"?: number | null;
  "status"?: string | null;
}
/** Backend response type: models::HolidayResponse. */
export interface ConfigUpdateHolidayPatchResponseData extends JsonObject {
  "id": string;
  "name": string;
  "description": string | null;
  "holiday_date": string;
  "sort_order": number;
  "status": string;
  "created_at": string;
  "updated_at": string;
}
export interface ConfigUpdateHolidayPatchResponse extends ApiEnvelope<ConfigUpdateHolidayPatchResponseData> {
}

/** Backend query type: PaginationQuery. */
export interface ConfigIndexWeekendGetQuery extends QueryParams {
  "page[number]"?: number | null;
  "page[size]"?: number | null;
}
/** Backend response type: crate::models::PagedResult<models::WeekendResponse>. */
export interface ConfigIndexWeekendGetResponseItem extends JsonObject {
  "id": string;
  "day_of_week": number;
  "created_at": string;
}
export interface ConfigIndexWeekendGetResponsePageMeta extends JsonObject {
  "page": number;
  "page_size": number;
  "total_items": number;
  "total_pages": number;
}
export interface ConfigIndexWeekendGetResponseData extends JsonObject {
  "data": ConfigIndexWeekendGetResponseItem[];
  "meta": ConfigIndexWeekendGetResponsePageMeta;
}
export interface ConfigIndexWeekendGetResponse extends ApiEnvelope<ConfigIndexWeekendGetResponseData> {
}

/** Backend request type: models::CreateWeekendRequest. */
export interface ConfigStoreWeekendPostInput extends JsonObject {
  "day_of_week": number;
}
/** Backend response type: models::WeekendResponse. */
export interface ConfigStoreWeekendPostResponseData extends JsonObject {
  "id": string;
  "day_of_week": number;
  "created_at": string;
}
export interface ConfigStoreWeekendPostResponse extends ApiEnvelope<ConfigStoreWeekendPostResponseData> {
}

/** Backend response type: models::WeekendResponse. */
export interface ConfigShowWeekendGetResponseData extends JsonObject {
  "id": string;
  "day_of_week": number;
  "created_at": string;
}
export interface ConfigShowWeekendGetResponse extends ApiEnvelope<ConfigShowWeekendGetResponseData> {
}

/** Backend request type: models::UpdateWeekendRequest. */
export interface ConfigUpdateWeekendPatchInput extends JsonObject {
  "day_of_week"?: number | null;
}
/** Backend response type: models::WeekendResponse. */
export interface ConfigUpdateWeekendPatchResponseData extends JsonObject {
  "id": string;
  "day_of_week": number;
  "created_at": string;
}
export interface ConfigUpdateWeekendPatchResponse extends ApiEnvelope<ConfigUpdateWeekendPatchResponseData> {
}

/** Backend query type: CourseListQuery. */
export interface CourseIndexCourseGetQuery extends QueryParams {
  "owned_only"?: boolean;
  "page[number]"?: number | null;
  "page[size]"?: number | null;
  "category_ids"?: string | null;
  "course_id"?: string | null;
  "course_ids"?: string | null;
  "search"?: string | null;
}
/** Backend response type: crate::models::PagedResult<models::CourseResponse>. */
export interface CourseIndexCourseGetResponseItem extends JsonObject {
  "id": string;
  "category_id": string | null;
  "name": string;
  "title": string | null;
  "description": string | null;
  "cover_url": string | null;
  "sort_order": number;
  "duration": string | null;
  "passing_mark": number | null;
  "certificate_template_ids": string[];
  "price": string | null;
  "in_person_price": string | null;
  "online_price": string | null;
  "status": string;
  "created_at": string;
  "updated_at": string;
}
export interface CourseIndexCourseGetResponsePageMeta extends JsonObject {
  "page": number;
  "page_size": number;
  "total_items": number;
  "total_pages": number;
}
export interface CourseIndexCourseGetResponseData extends JsonObject {
  "data": CourseIndexCourseGetResponseItem[];
  "meta": CourseIndexCourseGetResponsePageMeta;
}
export interface CourseIndexCourseGetResponse extends ApiEnvelope<CourseIndexCourseGetResponseData> {
}

/** Backend request type: models::CreateCourseRequest. */
export interface CourseStoreCoursePostInput extends JsonObject {
  "personal"?: boolean;
  "category_id"?: string | null;
  "name": string;
  "title"?: string | null;
  "description"?: string | null;
  "cover_url"?: string | null;
  "sort_order"?: number;
  "duration"?: string | null;
  "passing_mark"?: number | null;
  "certificate_template_ids"?: string[];
  "price"?: string | null;
  "in_person_price"?: string | null;
  "online_price"?: string | null;
  "status": string;
}
/** Backend response type: models::CourseResponse. */
export interface CourseStoreCoursePostResponseData extends JsonObject {
  "id": string;
  "category_id": string | null;
  "name": string;
  "title": string | null;
  "description": string | null;
  "cover_url": string | null;
  "sort_order": number;
  "duration": string | null;
  "passing_mark": number | null;
  "certificate_template_ids": string[];
  "price": string | null;
  "in_person_price": string | null;
  "online_price": string | null;
  "status": string;
  "created_at": string;
  "updated_at": string;
}
export interface CourseStoreCoursePostResponse extends ApiEnvelope<CourseStoreCoursePostResponseData> {
}

/** Backend query type: PaginationQuery. */
export interface CourseIndexSessionGetQuery extends QueryParams {
  "page[number]"?: number | null;
  "page[size]"?: number | null;
}
/** Backend response type: super::lesson_order::SessionPage. */
export interface CourseIndexSessionGetResponseData extends JsonObject {
  "atomic_reorder": boolean;
}
export interface CourseIndexSessionGetResponse extends ApiEnvelope<CourseIndexSessionGetResponseData> {
}

/** Backend request type: models::CreateSessionRequest. */
export interface CourseStoreSessionPostInput extends JsonObject {
  "course_id": string;
  "name": string;
  "description"?: string | null;
  "sort_order": number;
  "session_type"?: string;
  "session_type_id"?: string | null;
  "exam_id"?: string | null;
  "duration_minutes"?: number | null;
  "auto_unlock": boolean;
  "info"?: string | null;
  "video_type"?: string | null;
  "external_url"?: string | null;
  "drm_mixed_media_id"?: string | null;
  "status": string;
}
/** Backend response type: models::SessionResponse. */
export interface CourseStoreSessionPostResponseData extends JsonObject {
  "id": string;
  "course_id": string;
  "name": string;
  "description": string | null;
  "sort_order": number;
  "session_type": string;
  "session_type_id": string | null;
  "exam_id": string | null;
  "duration_minutes": number | null;
  "auto_unlock": boolean;
  "info": string | null;
  "video_type": string | null;
  "external_url": string | null;
  "drm_mixed_media_id": string | null;
  "status": string;
  "created_at": string;
  "updated_at": string;
}
export interface CourseStoreSessionPostResponse extends ApiEnvelope<CourseStoreSessionPostResponseData> {
}

/** Backend response type: serde_json::Value. */
export type CourseDestroySessionDeleteResponse = import("./wire.types.js").LmsEmptyMutationResponse;

/** Backend response type: models::SessionResponse. */
export interface CourseShowSessionGetResponseData extends JsonObject {
  "id": string;
  "course_id": string;
  "name": string;
  "description": string | null;
  "sort_order": number;
  "session_type": string;
  "session_type_id": string | null;
  "exam_id": string | null;
  "duration_minutes": number | null;
  "auto_unlock": boolean;
  "info": string | null;
  "video_type": string | null;
  "external_url": string | null;
  "drm_mixed_media_id": string | null;
  "status": string;
  "created_at": string;
  "updated_at": string;
}
export interface CourseShowSessionGetResponse extends ApiEnvelope<CourseShowSessionGetResponseData> {
}

/** Backend request type: models::UpdateSessionRequest. */
export interface CourseUpdateSessionPatchInput extends JsonObject {
  "name"?: string | null;
  "description"?: string | null;
  "sort_order"?: number | null;
  "session_type"?: string | null;
  "session_type_id"?: string | null;
  "exam_id"?: string | null;
  "duration_minutes"?: number | null;
  "auto_unlock"?: boolean | null;
  "info"?: string | null;
  "video_type"?: string | null;
  "external_url"?: string | null;
  "drm_mixed_media_id"?: string | null;
  "status"?: string | null;
}
/** Backend response type: models::SessionResponse. */
export interface CourseUpdateSessionPatchResponseData extends JsonObject {
  "id": string;
  "course_id": string;
  "name": string;
  "description": string | null;
  "sort_order": number;
  "session_type": string;
  "session_type_id": string | null;
  "exam_id": string | null;
  "duration_minutes": number | null;
  "auto_unlock": boolean;
  "info": string | null;
  "video_type": string | null;
  "external_url": string | null;
  "drm_mixed_media_id": string | null;
  "status": string;
  "created_at": string;
  "updated_at": string;
}
export interface CourseUpdateSessionPatchResponse extends ApiEnvelope<CourseUpdateSessionPatchResponseData> {
}

/** Backend request type: Reorder. */
export interface CourseReorderPatchInput extends JsonObject {
  "expected_ids": string[];
  "ordered_ids": string[];
}
/** Backend response type: Order. */
export type CourseReorderPatchResponse = Awaited<ReturnType<import("./index.js").LmsApi["reorderCourseSessions"]>>["data"];

/** Backend response type: serde_json::Value. */
export type CourseDestroyCourseDeleteResponse = import("./wire.types.js").LmsEmptyMutationResponse;

/** Backend response type: models::CourseResponse. */
export interface CourseShowCourseGetResponseData extends JsonObject {
  "id": string;
  "category_id": string | null;
  "name": string;
  "title": string | null;
  "description": string | null;
  "cover_url": string | null;
  "sort_order": number;
  "duration": string | null;
  "passing_mark": number | null;
  "certificate_template_ids": string[];
  "price": string | null;
  "in_person_price": string | null;
  "online_price": string | null;
  "status": string;
  "created_at": string;
  "updated_at": string;
}
export interface CourseShowCourseGetResponse extends ApiEnvelope<CourseShowCourseGetResponseData> {
}

/** Backend request type: models::UpdateCourseRequest. */
export interface CourseUpdateCoursePatchInput extends JsonObject {
  "category_id"?: string | null;
  "name"?: string | null;
  "title"?: string | null;
  "description"?: string | null;
  "cover_url"?: string | null;
  "sort_order"?: number | null;
  "duration"?: string | null;
  "passing_mark"?: number | null;
  "certificate_template_ids"?: string[] | null;
  "price"?: string | null;
  "in_person_price"?: string | null;
  "online_price"?: string | null;
  "status"?: string | null;
}
/** Backend response type: models::CourseResponse. */
export interface CourseUpdateCoursePatchResponseData extends JsonObject {
  "id": string;
  "category_id": string | null;
  "name": string;
  "title": string | null;
  "description": string | null;
  "cover_url": string | null;
  "sort_order": number;
  "duration": string | null;
  "passing_mark": number | null;
  "certificate_template_ids": string[];
  "price": string | null;
  "in_person_price": string | null;
  "online_price": string | null;
  "status": string;
  "created_at": string;
  "updated_at": string;
}
export interface CourseUpdateCoursePatchResponse extends ApiEnvelope<CourseUpdateCoursePatchResponseData> {
}

/** Backend request type: IdBatch. */
export interface IntegrationBatchCoursesPostInput extends JsonObject {
  "ids"?: string[];
}
/** Backend response type: Value. */
export type IntegrationBatchCoursesPostResponseData = import("./wire.types.js").LmsBatchCourses;
export type IntegrationBatchCoursesPostResponse = ApiEnvelope<import("./wire.types.js").LmsBatchCourses>;

/** Backend query type: PaginationQuery. */
export interface CourseIndexCategoryGetQuery extends QueryParams {
  "page[number]"?: number | null;
  "page[size]"?: number | null;
}
/** Backend response type: crate::models::PagedResult<models::CategoryResponse>. */
export interface CourseIndexCategoryGetResponseItem extends JsonObject {
  "id": string;
  "name": string;
  "description": string | null;
  "image_url": string | null;
  "sort_order": number;
  "status": string;
  "created_at": string;
  "updated_at": string;
}
export interface CourseIndexCategoryGetResponsePageMeta extends JsonObject {
  "page": number;
  "page_size": number;
  "total_items": number;
  "total_pages": number;
}
export interface CourseIndexCategoryGetResponseData extends JsonObject {
  "data": CourseIndexCategoryGetResponseItem[];
  "meta": CourseIndexCategoryGetResponsePageMeta;
}
export interface CourseIndexCategoryGetResponse extends ApiEnvelope<CourseIndexCategoryGetResponseData> {
}

/** Backend request type: models::CreateCategoryRequest. */
export interface CourseStoreCategoryPostInput extends JsonObject {
  "name": string;
  "description"?: string | null;
  "image_url"?: string | null;
  "sort_order": number;
  "status": string;
}
/** Backend response type: models::CategoryResponse. */
export interface CourseStoreCategoryPostResponseData extends JsonObject {
  "id": string;
  "name": string;
  "description": string | null;
  "image_url": string | null;
  "sort_order": number;
  "status": string;
  "created_at": string;
  "updated_at": string;
}
export interface CourseStoreCategoryPostResponse extends ApiEnvelope<CourseStoreCategoryPostResponseData> {
}

/** Backend response type: serde_json::Value. */
export type CourseDestroyCategoryDeleteResponse = import("./wire.types.js").LmsEmptyMutationResponse;

/** Backend response type: models::CategoryResponse. */
export interface CourseShowCategoryGetResponseData extends JsonObject {
  "id": string;
  "name": string;
  "description": string | null;
  "image_url": string | null;
  "sort_order": number;
  "status": string;
  "created_at": string;
  "updated_at": string;
}
export interface CourseShowCategoryGetResponse extends ApiEnvelope<CourseShowCategoryGetResponseData> {
}

/** Backend request type: models::UpdateCategoryRequest. */
export interface CourseUpdateCategoryPatchInput extends JsonObject {
  "name"?: string | null;
  "description"?: string | null;
  "image_url"?: string | null;
  "sort_order"?: number | null;
  "status"?: string | null;
}
/** Backend response type: models::CategoryResponse. */
export interface CourseUpdateCategoryPatchResponseData extends JsonObject {
  "id": string;
  "name": string;
  "description": string | null;
  "image_url": string | null;
  "sort_order": number;
  "status": string;
  "created_at": string;
  "updated_at": string;
}
export interface CourseUpdateCategoryPatchResponse extends ApiEnvelope<CourseUpdateCategoryPatchResponseData> {
}

/** Backend request type: models::ReorderRequest. */
export interface CourseReorderCategoriesPatchInput extends JsonObject {
  "active_id": string;
  "over_id": string;
}
/** Backend response type: serde_json::Value. */
export type CourseReorderCategoriesPatchResponse = import("./wire.types.js").LmsEmptyMutationResponse;

/** Backend response type: Progression. */
export type CourseGetGetResponse = import("./types.js").CourseProgressionResponse;

/** Backend request type: Progression. */
export type CoursePutPutInput = import("./types.js").CourseProgression;
/** Backend response type: Progression. */
export type CoursePutPutResponse = import("./types.js").CourseProgressionResponse;

/** Backend request type: models::ReorderRequest. */
export interface CourseReorderCoursesPatchInput extends JsonObject {
  "active_id": string;
  "over_id": string;
}
/** Backend response type: serde_json::Value. */
export type CourseReorderCoursesPatchResponse = import("./wire.types.js").LmsEmptyMutationResponse;

/** Backend request type: IdBatch. */
export interface IntegrationBatchCourseSuccessorsPostInput extends JsonObject {
  "ids"?: string[];
}
/** Backend response type: Value. */
export type IntegrationBatchCourseSuccessorsPostResponseData = import("./wire.types.js").LmsCourseSuccessors;
export type IntegrationBatchCourseSuccessorsPostResponse = ApiEnvelope<import("./wire.types.js").LmsCourseSuccessors>;

/** Backend query type: models::DashboardQuery. */
export interface DashboardIndexGetQuery extends QueryParams {
  "mode"?: string | null;
}
/** Backend response type: models::DashboardStats. */
export interface DashboardIndexGetResponseData extends JsonObject {
  "courses": number;
  "classrooms": number;
  "students": number;
  "pending_homework": number;
  "pending_final_homework": number;
  "pending_todo_homework": number;
  "pending_exams": number;
}
export interface DashboardIndexGetResponse extends ApiEnvelope<DashboardIndexGetResponseData> {
}

/** Backend response type: models::IntegrationDocs. */
export interface DocsIntegrationGetResponseData extends JsonObject {
  "service": string;
  "version": string;
  "profile_sync_event": string;
  "profile_sync_routing_key": string;
  "permissions_prefix": string;
  "api_base": string;
}
export interface DocsIntegrationGetResponse extends ApiEnvelope<DocsIntegrationGetResponseData> {
}

/** Backend query type: CompositionSearchQuery. */
export interface DrmRoutesIndexCompositionsGetQuery extends QueryParams {
  "page"?: number;
  "size"?: number;
  "search"?: string | null;
  "selected_id"?: string | null;
}
/** Backend response type: PagedResult<CompositionOption>. */
export interface DrmRoutesIndexCompositionsGetResponseItem extends JsonObject {
  "id": string;
  "name": string;
  "category_path": string;
}
export interface DrmRoutesIndexCompositionsGetResponsePageMeta extends JsonObject {
  "page": number;
  "page_size": number;
  "total_items": number;
  "total_pages": number;
}
export interface DrmRoutesIndexCompositionsGetResponseData extends JsonObject {
  "data": DrmRoutesIndexCompositionsGetResponseItem[];
  "meta": DrmRoutesIndexCompositionsGetResponsePageMeta;
}
export interface DrmRoutesIndexCompositionsGetResponse extends ApiEnvelope<DrmRoutesIndexCompositionsGetResponseData> {
}

/** Backend response type: models::EvaluationContext. */
export interface EvaluationGetContextGetResponseDataTeacherRatingsTargetsProfile extends JsonObject {
  "user_id": string;
  "short_id"?: string | null;
  "first_name": JsonValue | null;
  "last_name": JsonValue | null;
  "email": string | null;
  "national_code": string | null;
  "phone": string | null;
  "gender": string | null;
}
export interface EvaluationGetContextGetResponseDataTeacherRatingsTargetsQuestions extends JsonObject {
  "stable_id": string;
  "version": number;
  "kind": string;
  "metric_id": string;
  "label_en": string;
  "label_fa": string;
  "description_en": string;
  "description_fa": string;
  "allow_not_applicable": boolean;
  "enabled": boolean;
  "archived": boolean;
  "sort_order": number;
}
export interface EvaluationGetContextGetResponseDataTeacherRatingsTargets extends JsonObject {
  "user_id": string;
  "profile": EvaluationGetContextGetResponseDataTeacherRatingsTargetsProfile | null;
  "submitted": boolean;
  "scores": JsonValue | null;
  "description": string | null;
  "questions": EvaluationGetContextGetResponseDataTeacherRatingsTargetsQuestions[];
}
export interface EvaluationGetContextGetResponseDataTeacherRatingsQuestions extends JsonObject {
  "stable_id": string;
  "version": number;
  "kind": string;
  "metric_id": string;
  "label_en": string;
  "label_fa": string;
  "description_en": string;
  "description_fa": string;
  "allow_not_applicable": boolean;
  "enabled": boolean;
  "archived": boolean;
  "sort_order": number;
}
export interface EvaluationGetContextGetResponseDataTeacherRatings extends JsonObject {
  "enabled": boolean;
  "applicable": boolean;
  "targets": EvaluationGetContextGetResponseDataTeacherRatingsTargets[];
  "fields": string[];
  "questions": EvaluationGetContextGetResponseDataTeacherRatingsQuestions[];
}
export interface EvaluationGetContextGetResponseDataStudentFeedbackQuestions extends JsonObject {
  "stable_id": string;
  "version": number;
  "kind": string;
  "metric_id": string;
  "label_en": string;
  "label_fa": string;
  "description_en": string;
  "description_fa": string;
  "allow_not_applicable": boolean;
  "enabled": boolean;
  "archived": boolean;
  "sort_order": number;
}
export interface EvaluationGetContextGetResponseDataStudentFeedback extends JsonObject {
  "enabled": boolean;
  "applicable": boolean;
  "submitted": boolean;
  "scores": JsonValue | null;
  "description": string | null;
  "fields": string[];
  "questions": EvaluationGetContextGetResponseDataStudentFeedbackQuestions[];
}
export interface EvaluationGetContextGetResponseData extends JsonObject {
  "classroom_session_id": string;
  "available": boolean;
  "teacher_ratings": EvaluationGetContextGetResponseDataTeacherRatings;
  "student_feedback": EvaluationGetContextGetResponseDataStudentFeedback;
}
export interface EvaluationGetContextGetResponse extends ApiEnvelope<EvaluationGetContextGetResponseData> {
}

/** Backend request type: models::SubmitEvaluation. */
export type EvaluationSubmitPostInput = import("./wire.types.js").LmsSubmitEvaluationInput;
/** Backend response type: models::SubmitEvaluationResponse. */
export interface EvaluationSubmitPostResponseData extends JsonObject {
  "id": string;
  "submitted": boolean;
}
export interface EvaluationSubmitPostResponse extends ApiEnvelope<EvaluationSubmitPostResponseData> {
}

/** Backend response type: models::EvaluationSettings. */
export interface EvaluationGetSettingsGetResponseDataQuestions extends JsonObject {
  "stable_id": string;
  "version": number;
  "kind": string;
  "metric_id": string;
  "label_en": string;
  "label_fa": string;
  "description_en": string;
  "description_fa": string;
  "allow_not_applicable": boolean;
  "enabled": boolean;
  "archived": boolean;
  "sort_order": number;
}
export interface EvaluationGetSettingsGetResponseData extends JsonObject {
  "teacher_ratings_enabled": boolean;
  "student_feedback_enabled": boolean;
  "questions": EvaluationGetSettingsGetResponseDataQuestions[];
}
export interface EvaluationGetSettingsGetResponse extends ApiEnvelope<EvaluationGetSettingsGetResponseData> {
}

/** Backend request type: models::UpdateEvaluationSettings. */
export interface EvaluationUpdateSettingsPutInputQuestions extends JsonObject {
  "stable_id"?: string | null;
  "kind": string;
  "metric_id": string;
  "label_en": string;
  "label_fa": string;
  "description_en"?: string;
  "description_fa"?: string;
  "allow_not_applicable": boolean;
  "enabled": boolean;
  "archived"?: boolean;
  "sort_order": number;
}
export interface EvaluationUpdateSettingsPutInput extends JsonObject {
  "teacher_ratings_enabled": boolean;
  "student_feedback_enabled": boolean;
  "questions"?: EvaluationUpdateSettingsPutInputQuestions[];
}
/** Backend response type: models::EvaluationSettings. */
export interface EvaluationUpdateSettingsPutResponseDataQuestions extends JsonObject {
  "stable_id": string;
  "version": number;
  "kind": string;
  "metric_id": string;
  "label_en": string;
  "label_fa": string;
  "description_en": string;
  "description_fa": string;
  "allow_not_applicable": boolean;
  "enabled": boolean;
  "archived": boolean;
  "sort_order": number;
}
export interface EvaluationUpdateSettingsPutResponseData extends JsonObject {
  "teacher_ratings_enabled": boolean;
  "student_feedback_enabled": boolean;
  "questions": EvaluationUpdateSettingsPutResponseDataQuestions[];
}
export interface EvaluationUpdateSettingsPutResponse extends ApiEnvelope<EvaluationUpdateSettingsPutResponseData> {
}

/** Backend query type: models::ExamListQuery. */
export interface ExamIndexExamGetQuery extends QueryParams {
  "page[number]"?: number | null;
  "page[size]"?: number | null;
  "search"?: string | null;
  "status"?: string | null;
  "course_id"?: string | null;
  "grade_id"?: string | null;
  "user_id"?: string | null;
  "teacher_user_id"?: string | null;
  "support_user_id"?: string | null;
  "from"?: string | null;
  "to"?: string | null;
}
/** Backend response type: crate::models::PagedResult<models::ExamResponse>. */
export interface ExamIndexExamGetResponseItem extends JsonObject {
  "id": string;
  "course_id": string | null;
  "grade_id": string | null;
  "name": string;
  "description": string | null;
  "info": string | null;
  "cover_url": string | null;
  "duration_minutes": number | null;
  "passing_mark": number | null;
  "questions_count": number | null;
  "easy_count": number | null;
  "medium_count": number | null;
  "hard_count": number | null;
  "selection_mode": string;
  "status": string;
  "created_at": string;
  "updated_at": string;
}
export interface ExamIndexExamGetResponsePageMeta extends JsonObject {
  "page": number;
  "page_size": number;
  "total_items": number;
  "total_pages": number;
}
export interface ExamIndexExamGetResponseData extends JsonObject {
  "data": ExamIndexExamGetResponseItem[];
  "meta": ExamIndexExamGetResponsePageMeta;
}
export interface ExamIndexExamGetResponse extends ApiEnvelope<ExamIndexExamGetResponseData> {
}

/** Backend request type: models::CreateExamRequest. */
export interface ExamStoreExamPostInput extends JsonObject {
  "course_id"?: string | null;
  "grade_id"?: string | null;
  "name": string;
  "description"?: string | null;
  "info"?: string | null;
  "cover_url"?: string | null;
  "duration_minutes"?: number | null;
  "passing_mark"?: number | null;
  "questions_count"?: number | null;
  "easy_count"?: number | null;
  "medium_count"?: number | null;
  "hard_count"?: number | null;
  "selection_mode"?: string | null;
  "status": string;
}
/** Backend response type: models::ExamResponse. */
export interface ExamStoreExamPostResponseData extends JsonObject {
  "id": string;
  "course_id": string | null;
  "grade_id": string | null;
  "name": string;
  "description": string | null;
  "info": string | null;
  "cover_url": string | null;
  "duration_minutes": number | null;
  "passing_mark": number | null;
  "questions_count": number | null;
  "easy_count": number | null;
  "medium_count": number | null;
  "hard_count": number | null;
  "selection_mode": string;
  "status": string;
  "created_at": string;
  "updated_at": string;
}
export interface ExamStoreExamPostResponse extends ApiEnvelope<ExamStoreExamPostResponseData> {
}

/** Backend response type: serde_json::Value. */
export type ExamDestroyExamDeleteResponse = import("./wire.types.js").LmsEmptyMutationResponse;

/** Backend response type: models::ExamResponse. */
export interface ExamShowExamGetResponseData extends JsonObject {
  "id": string;
  "course_id": string | null;
  "grade_id": string | null;
  "name": string;
  "description": string | null;
  "info": string | null;
  "cover_url": string | null;
  "duration_minutes": number | null;
  "passing_mark": number | null;
  "questions_count": number | null;
  "easy_count": number | null;
  "medium_count": number | null;
  "hard_count": number | null;
  "selection_mode": string;
  "status": string;
  "created_at": string;
  "updated_at": string;
}
export interface ExamShowExamGetResponse extends ApiEnvelope<ExamShowExamGetResponseData> {
}

/** Backend request type: models::UpdateExamRequest. */
export interface ExamUpdateExamPatchInput extends JsonObject {
  "course_id"?: string | null;
  "grade_id"?: string | null;
  "name"?: string | null;
  "description"?: string | null;
  "info"?: string | null;
  "cover_url"?: string | null;
  "duration_minutes"?: number | null;
  "passing_mark"?: number | null;
  "questions_count"?: number | null;
  "easy_count"?: number | null;
  "medium_count"?: number | null;
  "hard_count"?: number | null;
  "selection_mode"?: string | null;
  "status"?: string | null;
}
/** Backend response type: models::ExamResponse. */
export interface ExamUpdateExamPatchResponseData extends JsonObject {
  "id": string;
  "course_id": string | null;
  "grade_id": string | null;
  "name": string;
  "description": string | null;
  "info": string | null;
  "cover_url": string | null;
  "duration_minutes": number | null;
  "passing_mark": number | null;
  "questions_count": number | null;
  "easy_count": number | null;
  "medium_count": number | null;
  "hard_count": number | null;
  "selection_mode": string;
  "status": string;
  "created_at": string;
  "updated_at": string;
}
export interface ExamUpdateExamPatchResponse extends ApiEnvelope<ExamUpdateExamPatchResponseData> {
}

/** Backend query type: models::AttemptListQuery. */
export interface ExamIndexAttemptGetQuery extends QueryParams {
  "page[number]"?: number | null;
  "page[size]"?: number | null;
  "status"?: string | null;
  "exam_session_id"?: string | null;
  "user_id"?: string | null;
  "from"?: string | null;
  "to"?: string | null;
}
/** Backend response type: crate::models::PagedResult<models::AttemptResponse>. */
export interface ExamIndexAttemptGetResponseItemProfile extends JsonObject {
  "user_id": string;
  "short_id"?: string | null;
  "first_name": JsonValue | null;
  "last_name": JsonValue | null;
  "email": string | null;
  "national_code": string | null;
  "phone": string | null;
  "gender": string | null;
}
export interface ExamIndexAttemptGetResponseItem extends JsonObject {
  "id": string;
  "exam_session_id": string;
  "exam_id": string | null;
  "exam_name": string | null;
  "classroom_id": string | null;
  "classroom_name": string | null;
  "course_id": string | null;
  "course_name": string | null;
  "user_id": string;
  "profile": ExamIndexAttemptGetResponseItemProfile | null;
  "score": number | null;
  "teacher_score": number | null;
  "description": string | null;
  "extend_time_minutes": number;
  "deadline_at": string | null;
  "status": string;
  "started_at": string | null;
  "finished_at": string | null;
  "created_at": string;
  "updated_at": string;
}
export interface ExamIndexAttemptGetResponsePageMeta extends JsonObject {
  "page": number;
  "page_size": number;
  "total_items": number;
  "total_pages": number;
}
export interface ExamIndexAttemptGetResponseData extends JsonObject {
  "data": ExamIndexAttemptGetResponseItem[];
  "meta": ExamIndexAttemptGetResponsePageMeta;
}
export interface ExamIndexAttemptGetResponse extends ApiEnvelope<ExamIndexAttemptGetResponseData> {
}

/** Backend response type: models::AttemptResponse. */
export interface ExamShowAttemptGetResponseDataProfile extends JsonObject {
  "user_id": string;
  "short_id"?: string | null;
  "first_name": JsonValue | null;
  "last_name": JsonValue | null;
  "email": string | null;
  "national_code": string | null;
  "phone": string | null;
  "gender": string | null;
}
export interface ExamShowAttemptGetResponseData extends JsonObject {
  "id": string;
  "exam_session_id": string;
  "exam_id": string | null;
  "exam_name": string | null;
  "classroom_id": string | null;
  "classroom_name": string | null;
  "course_id": string | null;
  "course_name": string | null;
  "user_id": string;
  "profile": ExamShowAttemptGetResponseDataProfile | null;
  "score": number | null;
  "teacher_score": number | null;
  "description": string | null;
  "extend_time_minutes": number;
  "deadline_at": string | null;
  "status": string;
  "started_at": string | null;
  "finished_at": string | null;
  "created_at": string;
  "updated_at": string;
}
export interface ExamShowAttemptGetResponse extends ApiEnvelope<ExamShowAttemptGetResponseData> {
}

/** Backend request type: models::UpdateAttemptRequest. */
export interface ExamUpdateAttemptPatchInput extends JsonObject {
  "score"?: number | null;
  "teacher_score"?: number | null;
  "description"?: string | null;
  "extend_time_minutes"?: number | null;
  "deadline_at"?: string | null;
  "status"?: string | null;
}
/** Backend response type: models::AttemptResponse. */
export interface ExamUpdateAttemptPatchResponseDataProfile extends JsonObject {
  "user_id": string;
  "short_id"?: string | null;
  "first_name": JsonValue | null;
  "last_name": JsonValue | null;
  "email": string | null;
  "national_code": string | null;
  "phone": string | null;
  "gender": string | null;
}
export interface ExamUpdateAttemptPatchResponseData extends JsonObject {
  "id": string;
  "exam_session_id": string;
  "exam_id": string | null;
  "exam_name": string | null;
  "classroom_id": string | null;
  "classroom_name": string | null;
  "course_id": string | null;
  "course_name": string | null;
  "user_id": string;
  "profile": ExamUpdateAttemptPatchResponseDataProfile | null;
  "score": number | null;
  "teacher_score": number | null;
  "description": string | null;
  "extend_time_minutes": number;
  "deadline_at": string | null;
  "status": string;
  "started_at": string | null;
  "finished_at": string | null;
  "created_at": string;
  "updated_at": string;
}
export interface ExamUpdateAttemptPatchResponse extends ApiEnvelope<ExamUpdateAttemptPatchResponseData> {
}

/** Backend request type: models::SaveAttemptAnswerRequest. */
export interface ExamSaveAttemptAnswerPutInput extends JsonObject {
  "answer": JsonValue;
}
/** Backend response type: models::SavedAttemptAnswerResponse. */
export interface ExamSaveAttemptAnswerPutResponseData extends JsonObject {
  "position": number;
  "saved_at": string;
  "answered_count": number;
}
export interface ExamSaveAttemptAnswerPutResponse extends ApiEnvelope<ExamSaveAttemptAnswerPutResponseData> {
}

/** Backend response type: models::AttemptDeliveryResponse. */
export interface ExamShowAttemptDeliveryGetResponseDataProfile extends JsonObject {
  "user_id": string;
  "short_id"?: string | null;
  "first_name": JsonValue | null;
  "last_name": JsonValue | null;
  "email": string | null;
  "national_code": string | null;
  "phone": string | null;
  "gender": string | null;
}
export interface ExamShowAttemptDeliveryGetResponseDataQuestions extends JsonObject {
  "position": number;
  "id": string;
  "text": string;
  "question_type": string;
  "options": JsonValue;
  "points": number;
  "media": JsonValue;
  "answer": JsonValue | null;
  "answered_at": string | null;
  "is_correct": boolean | null;
  "awarded_score": number | null;
  "correct_answer"?: string | null;
}
export interface ExamShowAttemptDeliveryGetResponseData extends JsonObject {
  "attempt_id": string;
  "exam_session_id": string;
  "user_id": string;
  "profile": ExamShowAttemptDeliveryGetResponseDataProfile | null;
  "exam_id": string;
  "exam_name": string;
  "exam_description": string | null;
  "exam_info": string | null;
  "cover_url": string | null;
  "classroom_id": string | null;
  "classroom_name": string | null;
  "access": string;
  "state": string;
  "server_now": string;
  "starts_at": string | null;
  "closes_at": string | null;
  "started_at": string | null;
  "finished_at": string | null;
  "duration_minutes": number | null;
  "remaining_seconds": number;
  "score": number | null;
  "teacher_score": number | null;
  "passing_mark": number | null;
  "passed": boolean | null;
  "answered_count": number;
  "correct_count": number;
  "incorrect_count": number;
  "unanswered_count": number;
  "total_questions": number;
  "can_start": boolean;
  "can_answer": boolean;
  "questions": ExamShowAttemptDeliveryGetResponseDataQuestions[];
}
export interface ExamShowAttemptDeliveryGetResponse extends ApiEnvelope<ExamShowAttemptDeliveryGetResponseData> {
}

/** Backend response type: models::AttemptDeliveryResponse. */
export interface ExamStartAttemptPostResponseDataProfile extends JsonObject {
  "user_id": string;
  "short_id"?: string | null;
  "first_name": JsonValue | null;
  "last_name": JsonValue | null;
  "email": string | null;
  "national_code": string | null;
  "phone": string | null;
  "gender": string | null;
}
export interface ExamStartAttemptPostResponseDataQuestions extends JsonObject {
  "position": number;
  "id": string;
  "text": string;
  "question_type": string;
  "options": JsonValue;
  "points": number;
  "media": JsonValue;
  "answer": JsonValue | null;
  "answered_at": string | null;
  "is_correct": boolean | null;
  "awarded_score": number | null;
  "correct_answer"?: string | null;
}
export interface ExamStartAttemptPostResponseData extends JsonObject {
  "attempt_id": string;
  "exam_session_id": string;
  "user_id": string;
  "profile": ExamStartAttemptPostResponseDataProfile | null;
  "exam_id": string;
  "exam_name": string;
  "exam_description": string | null;
  "exam_info": string | null;
  "cover_url": string | null;
  "classroom_id": string | null;
  "classroom_name": string | null;
  "access": string;
  "state": string;
  "server_now": string;
  "starts_at": string | null;
  "closes_at": string | null;
  "started_at": string | null;
  "finished_at": string | null;
  "duration_minutes": number | null;
  "remaining_seconds": number;
  "score": number | null;
  "teacher_score": number | null;
  "passing_mark": number | null;
  "passed": boolean | null;
  "answered_count": number;
  "correct_count": number;
  "incorrect_count": number;
  "unanswered_count": number;
  "total_questions": number;
  "can_start": boolean;
  "can_answer": boolean;
  "questions": ExamStartAttemptPostResponseDataQuestions[];
}
export interface ExamStartAttemptPostResponse extends ApiEnvelope<ExamStartAttemptPostResponseData> {
}

/** Backend response type: models::AttemptDeliveryResponse. */
export interface ExamSubmitAttemptPostResponseDataProfile extends JsonObject {
  "user_id": string;
  "short_id"?: string | null;
  "first_name": JsonValue | null;
  "last_name": JsonValue | null;
  "email": string | null;
  "national_code": string | null;
  "phone": string | null;
  "gender": string | null;
}
export interface ExamSubmitAttemptPostResponseDataQuestions extends JsonObject {
  "position": number;
  "id": string;
  "text": string;
  "question_type": string;
  "options": JsonValue;
  "points": number;
  "media": JsonValue;
  "answer": JsonValue | null;
  "answered_at": string | null;
  "is_correct": boolean | null;
  "awarded_score": number | null;
  "correct_answer"?: string | null;
}
export interface ExamSubmitAttemptPostResponseData extends JsonObject {
  "attempt_id": string;
  "exam_session_id": string;
  "user_id": string;
  "profile": ExamSubmitAttemptPostResponseDataProfile | null;
  "exam_id": string;
  "exam_name": string;
  "exam_description": string | null;
  "exam_info": string | null;
  "cover_url": string | null;
  "classroom_id": string | null;
  "classroom_name": string | null;
  "access": string;
  "state": string;
  "server_now": string;
  "starts_at": string | null;
  "closes_at": string | null;
  "started_at": string | null;
  "finished_at": string | null;
  "duration_minutes": number | null;
  "remaining_seconds": number;
  "score": number | null;
  "teacher_score": number | null;
  "passing_mark": number | null;
  "passed": boolean | null;
  "answered_count": number;
  "correct_count": number;
  "incorrect_count": number;
  "unanswered_count": number;
  "total_questions": number;
  "can_start": boolean;
  "can_answer": boolean;
  "questions": ExamSubmitAttemptPostResponseDataQuestions[];
}
export interface ExamSubmitAttemptPostResponse extends ApiEnvelope<ExamSubmitAttemptPostResponseData> {
}

/** Backend query type: PaginationQuery. */
export interface ExamListGetQuery extends QueryParams {
  "page[number]"?: number | null;
  "page[size]"?: number | null;
}
/** Backend response type: PagedResult<models::ExamResponse>. */
export interface ExamListGetResponseItem extends JsonObject {
  "id": string;
  "course_id": string | null;
  "grade_id": string | null;
  "name": string;
  "description": string | null;
  "info": string | null;
  "cover_url": string | null;
  "duration_minutes": number | null;
  "passing_mark": number | null;
  "questions_count": number | null;
  "easy_count": number | null;
  "medium_count": number | null;
  "hard_count": number | null;
  "selection_mode": string;
  "status": string;
  "created_at": string;
  "updated_at": string;
}
export interface ExamListGetResponsePageMeta extends JsonObject {
  "page": number;
  "page_size": number;
  "total_items": number;
  "total_pages": number;
}
export interface ExamListGetResponseData extends JsonObject {
  "data": ExamListGetResponseItem[];
  "meta": ExamListGetResponsePageMeta;
}
export interface ExamListGetResponse extends ApiEnvelope<ExamListGetResponseData> {
}

/** Backend request type: CreateBank. */
export interface ExamCreatePostInput extends JsonObject {
  "course_id": string;
  "name": string;
  "description"?: string | null;
  "duration_minutes": number;
  "passing_mark": number;
}
/** Backend response type: models::ExamResponse. */
export interface ExamCreatePostResponseData extends JsonObject {
  "id": string;
  "course_id": string | null;
  "grade_id": string | null;
  "name": string;
  "description": string | null;
  "info": string | null;
  "cover_url": string | null;
  "duration_minutes": number | null;
  "passing_mark": number | null;
  "questions_count": number | null;
  "easy_count": number | null;
  "medium_count": number | null;
  "hard_count": number | null;
  "selection_mode": string;
  "status": string;
  "created_at": string;
  "updated_at": string;
}
export interface ExamCreatePostResponse extends ApiEnvelope<ExamCreatePostResponseData> {
}

/** Backend response type: models::ExamResponse. */
export interface ExamShowGetResponseData extends JsonObject {
  "id": string;
  "course_id": string | null;
  "grade_id": string | null;
  "name": string;
  "description": string | null;
  "info": string | null;
  "cover_url": string | null;
  "duration_minutes": number | null;
  "passing_mark": number | null;
  "questions_count": number | null;
  "easy_count": number | null;
  "medium_count": number | null;
  "hard_count": number | null;
  "selection_mode": string;
  "status": string;
  "created_at": string;
  "updated_at": string;
}
export interface ExamShowGetResponse extends ApiEnvelope<ExamShowGetResponseData> {
}

/** Backend request type: Assign. */
export interface ExamAssignPostInput extends JsonObject {
  "request_id": string;
  "classroom_id": string;
  "starts_at": string;
  "ends_at": string;
  "student_ids"?: BackendJson<"BTreeSet<Uuid>"> | null;
  "template_ids": BackendJson<"BTreeSet<Uuid>">;
}
/** Backend response type: Uuid. */
export interface ExamAssignPostResponse extends ApiEnvelope<string> {
}

/** Backend query type: PaginationQuery. */
export interface ExamQuestionsGetQuery extends QueryParams {
  "page[number]"?: number | null;
  "page[size]"?: number | null;
}
/** Backend response type: PagedResult<models::QuestionResponse>. */
export interface ExamQuestionsGetResponseItem extends JsonObject {
  "id": string;
  "exam_id": string | null;
  "question_text": string;
  "question_type": string;
  "options": JsonValue | null;
  "correct_answer": string | null;
  "sort_order": number;
  "difficulty": string;
  "points": number;
  "media": JsonValue;
  "status": string;
  "created_at": string;
  "updated_at": string;
}
export interface ExamQuestionsGetResponsePageMeta extends JsonObject {
  "page": number;
  "page_size": number;
  "total_items": number;
  "total_pages": number;
}
export interface ExamQuestionsGetResponseData extends JsonObject {
  "data": ExamQuestionsGetResponseItem[];
  "meta": ExamQuestionsGetResponsePageMeta;
}
export interface ExamQuestionsGetResponse extends ApiEnvelope<ExamQuestionsGetResponseData> {
}

/** Backend request type: CreateQuestion. */
export interface ExamCreateQuestionPostInput extends JsonObject {
  "question_text": string;
  "choices": string[];
  "correct_choice": number;
  "points": number;
}
/** Backend response type: models::QuestionResponse. */
export interface ExamCreateQuestionPostResponseData extends JsonObject {
  "id": string;
  "exam_id": string | null;
  "question_text": string;
  "question_type": string;
  "options": JsonValue | null;
  "correct_answer": string | null;
  "sort_order": number;
  "difficulty": string;
  "points": number;
  "media": JsonValue;
  "status": string;
  "created_at": string;
  "updated_at": string;
}
export interface ExamCreateQuestionPostResponse extends ApiEnvelope<ExamCreateQuestionPostResponseData> {
}

/** Backend query type: models::QuestionListQuery. */
export interface ExamIndexQuestionGetQuery extends QueryParams {
  "page[number]"?: number | null;
  "page[size]"?: number | null;
  "exam_id"?: string | null;
}
/** Backend response type: crate::models::PagedResult<models::QuestionResponse>. */
export interface ExamIndexQuestionGetResponseItem extends JsonObject {
  "id": string;
  "exam_id": string | null;
  "question_text": string;
  "question_type": string;
  "options": JsonValue | null;
  "correct_answer": string | null;
  "sort_order": number;
  "difficulty": string;
  "points": number;
  "media": JsonValue;
  "status": string;
  "created_at": string;
  "updated_at": string;
}
export interface ExamIndexQuestionGetResponsePageMeta extends JsonObject {
  "page": number;
  "page_size": number;
  "total_items": number;
  "total_pages": number;
}
export interface ExamIndexQuestionGetResponseData extends JsonObject {
  "data": ExamIndexQuestionGetResponseItem[];
  "meta": ExamIndexQuestionGetResponsePageMeta;
}
export interface ExamIndexQuestionGetResponse extends ApiEnvelope<ExamIndexQuestionGetResponseData> {
}

/** Backend request type: models::CreateQuestionRequest. */
export interface ExamStoreQuestionPostInput extends JsonObject {
  "exam_id"?: string | null;
  "question_text": string;
  "question_type": string;
  "options"?: JsonValue | null;
  "correct_answer"?: string | null;
  "sort_order": number;
  "difficulty"?: string | null;
  "points"?: number | null;
  "media"?: JsonValue | null;
  "status"?: string | null;
}
/** Backend response type: models::QuestionResponse. */
export interface ExamStoreQuestionPostResponseData extends JsonObject {
  "id": string;
  "exam_id": string | null;
  "question_text": string;
  "question_type": string;
  "options": JsonValue | null;
  "correct_answer": string | null;
  "sort_order": number;
  "difficulty": string;
  "points": number;
  "media": JsonValue;
  "status": string;
  "created_at": string;
  "updated_at": string;
}
export interface ExamStoreQuestionPostResponse extends ApiEnvelope<ExamStoreQuestionPostResponseData> {
}

/** Backend response type: serde_json::Value. */
export type ExamDestroyQuestionDeleteResponse = import("./wire.types.js").LmsEmptyMutationResponse;

/** Backend response type: models::QuestionResponse. */
export interface ExamShowQuestionGetResponseData extends JsonObject {
  "id": string;
  "exam_id": string | null;
  "question_text": string;
  "question_type": string;
  "options": JsonValue | null;
  "correct_answer": string | null;
  "sort_order": number;
  "difficulty": string;
  "points": number;
  "media": JsonValue;
  "status": string;
  "created_at": string;
  "updated_at": string;
}
export interface ExamShowQuestionGetResponse extends ApiEnvelope<ExamShowQuestionGetResponseData> {
}

/** Backend request type: models::UpdateQuestionRequest. */
export interface ExamUpdateQuestionPatchInput extends JsonObject {
  "exam_id"?: string | null;
  "question_text"?: string | null;
  "question_type"?: string | null;
  "options"?: JsonValue | null;
  "correct_answer"?: string | null;
  "sort_order"?: number | null;
  "difficulty"?: string | null;
  "points"?: number | null;
  "media"?: JsonValue | null;
  "status"?: string | null;
}
/** Backend response type: models::QuestionResponse. */
export interface ExamUpdateQuestionPatchResponseData extends JsonObject {
  "id": string;
  "exam_id": string | null;
  "question_text": string;
  "question_type": string;
  "options": JsonValue | null;
  "correct_answer": string | null;
  "sort_order": number;
  "difficulty": string;
  "points": number;
  "media": JsonValue;
  "status": string;
  "created_at": string;
  "updated_at": string;
}
export interface ExamUpdateQuestionPatchResponse extends ApiEnvelope<ExamUpdateQuestionPatchResponseData> {
}

/** Backend query type: models::SessionListQuery. */
export interface ExamIndexSessionGetQuery extends QueryParams {
  "page[number]"?: number | null;
  "page[size]"?: number | null;
  "search"?: string | null;
  "status"?: string | null;
  "exam_id"?: string | null;
  "classroom_id"?: string | null;
  "user_id"?: string | null;
  "student_user_id"?: string | null;
  "teacher_user_id"?: string | null;
  "consultant_user_id"?: string | null;
  "support_user_id"?: string | null;
  "from"?: string | null;
  "to"?: string | null;
}
/** Backend response type: crate::models::PagedResult<models::SessionResponse>. */
export interface ExamIndexSessionGetResponseItemTeacherProfile extends JsonObject {
  "user_id": string;
  "short_id"?: string | null;
  "first_name": JsonValue | null;
  "last_name": JsonValue | null;
  "email": string | null;
  "national_code": string | null;
  "phone": string | null;
  "gender": string | null;
}
export interface ExamIndexSessionGetResponseItemConsultantProfile extends JsonObject {
  "user_id": string;
  "short_id"?: string | null;
  "first_name": JsonValue | null;
  "last_name": JsonValue | null;
  "email": string | null;
  "national_code": string | null;
  "phone": string | null;
  "gender": string | null;
}
export interface ExamIndexSessionGetResponseItemSupportProfile extends JsonObject {
  "user_id": string;
  "short_id"?: string | null;
  "first_name": JsonValue | null;
  "last_name": JsonValue | null;
  "email": string | null;
  "national_code": string | null;
  "phone": string | null;
  "gender": string | null;
}
export interface ExamIndexSessionGetResponseItem extends JsonObject {
  "id": string;
  "exam_id": string;
  "exam_name": string | null;
  "classroom_id": string | null;
  "classroom_name": string | null;
  "classroom_session_id": string | null;
  "name": string | null;
  "description": string | null;
  "info": string | null;
  "duration_minutes": number | null;
  "questions_count": number | null;
  "easy_count": number | null;
  "medium_count": number | null;
  "hard_count": number | null;
  "selection_mode": string;
  "teacher_user_id": string | null;
  "teacher_profile": ExamIndexSessionGetResponseItemTeacherProfile | null;
  "consultant_user_id": string | null;
  "consultant_profile": ExamIndexSessionGetResponseItemConsultantProfile | null;
  "support_user_id": string | null;
  "support_profile": ExamIndexSessionGetResponseItemSupportProfile | null;
  "starts_at": string | null;
  "ends_at": string | null;
  "status": string;
  "attempts_total": number;
  "attempts_active": number;
  "attempts_completed": number;
  "average_score": number | null;
  "created_at": string;
  "updated_at": string;
}
export interface ExamIndexSessionGetResponsePageMeta extends JsonObject {
  "page": number;
  "page_size": number;
  "total_items": number;
  "total_pages": number;
}
export interface ExamIndexSessionGetResponseData extends JsonObject {
  "data": ExamIndexSessionGetResponseItem[];
  "meta": ExamIndexSessionGetResponsePageMeta;
}
export interface ExamIndexSessionGetResponse extends ApiEnvelope<ExamIndexSessionGetResponseData> {
}

/** Backend request type: models::CreateSessionRequest. */
export interface ExamStoreSessionPostInput extends JsonObject {
  "exam_id": string;
  "classroom_id"?: string | null;
  "classroom_session_id"?: string | null;
  "name"?: string | null;
  "description"?: string | null;
  "info"?: string | null;
  "duration_minutes"?: number | null;
  "questions_count"?: number | null;
  "easy_count"?: number | null;
  "medium_count"?: number | null;
  "hard_count"?: number | null;
  "selection_mode"?: string | null;
  "teacher_user_id"?: string | null;
  "consultant_user_id"?: string | null;
  "support_user_id"?: string | null;
  "starts_at"?: string | null;
  "ends_at"?: string | null;
  "status": string;
}
/** Backend response type: models::SessionResponse. */
export interface ExamStoreSessionPostResponseDataTeacherProfile extends JsonObject {
  "user_id": string;
  "short_id"?: string | null;
  "first_name": JsonValue | null;
  "last_name": JsonValue | null;
  "email": string | null;
  "national_code": string | null;
  "phone": string | null;
  "gender": string | null;
}
export interface ExamStoreSessionPostResponseDataConsultantProfile extends JsonObject {
  "user_id": string;
  "short_id"?: string | null;
  "first_name": JsonValue | null;
  "last_name": JsonValue | null;
  "email": string | null;
  "national_code": string | null;
  "phone": string | null;
  "gender": string | null;
}
export interface ExamStoreSessionPostResponseDataSupportProfile extends JsonObject {
  "user_id": string;
  "short_id"?: string | null;
  "first_name": JsonValue | null;
  "last_name": JsonValue | null;
  "email": string | null;
  "national_code": string | null;
  "phone": string | null;
  "gender": string | null;
}
export interface ExamStoreSessionPostResponseData extends JsonObject {
  "id": string;
  "exam_id": string;
  "exam_name": string | null;
  "classroom_id": string | null;
  "classroom_name": string | null;
  "classroom_session_id": string | null;
  "name": string | null;
  "description": string | null;
  "info": string | null;
  "duration_minutes": number | null;
  "questions_count": number | null;
  "easy_count": number | null;
  "medium_count": number | null;
  "hard_count": number | null;
  "selection_mode": string;
  "teacher_user_id": string | null;
  "teacher_profile": ExamStoreSessionPostResponseDataTeacherProfile | null;
  "consultant_user_id": string | null;
  "consultant_profile": ExamStoreSessionPostResponseDataConsultantProfile | null;
  "support_user_id": string | null;
  "support_profile": ExamStoreSessionPostResponseDataSupportProfile | null;
  "starts_at": string | null;
  "ends_at": string | null;
  "status": string;
  "attempts_total": number;
  "attempts_active": number;
  "attempts_completed": number;
  "average_score": number | null;
  "created_at": string;
  "updated_at": string;
}
export interface ExamStoreSessionPostResponse extends ApiEnvelope<ExamStoreSessionPostResponseData> {
}

/** Backend response type: serde_json::Value. */
export type ExamDestroySessionDeleteResponse = import("./wire.types.js").LmsEmptyMutationResponse;

/** Backend response type: models::SessionResponse. */
export interface ExamShowSessionGetResponseDataTeacherProfile extends JsonObject {
  "user_id": string;
  "short_id"?: string | null;
  "first_name": JsonValue | null;
  "last_name": JsonValue | null;
  "email": string | null;
  "national_code": string | null;
  "phone": string | null;
  "gender": string | null;
}
export interface ExamShowSessionGetResponseDataConsultantProfile extends JsonObject {
  "user_id": string;
  "short_id"?: string | null;
  "first_name": JsonValue | null;
  "last_name": JsonValue | null;
  "email": string | null;
  "national_code": string | null;
  "phone": string | null;
  "gender": string | null;
}
export interface ExamShowSessionGetResponseDataSupportProfile extends JsonObject {
  "user_id": string;
  "short_id"?: string | null;
  "first_name": JsonValue | null;
  "last_name": JsonValue | null;
  "email": string | null;
  "national_code": string | null;
  "phone": string | null;
  "gender": string | null;
}
export interface ExamShowSessionGetResponseData extends JsonObject {
  "id": string;
  "exam_id": string;
  "exam_name": string | null;
  "classroom_id": string | null;
  "classroom_name": string | null;
  "classroom_session_id": string | null;
  "name": string | null;
  "description": string | null;
  "info": string | null;
  "duration_minutes": number | null;
  "questions_count": number | null;
  "easy_count": number | null;
  "medium_count": number | null;
  "hard_count": number | null;
  "selection_mode": string;
  "teacher_user_id": string | null;
  "teacher_profile": ExamShowSessionGetResponseDataTeacherProfile | null;
  "consultant_user_id": string | null;
  "consultant_profile": ExamShowSessionGetResponseDataConsultantProfile | null;
  "support_user_id": string | null;
  "support_profile": ExamShowSessionGetResponseDataSupportProfile | null;
  "starts_at": string | null;
  "ends_at": string | null;
  "status": string;
  "attempts_total": number;
  "attempts_active": number;
  "attempts_completed": number;
  "average_score": number | null;
  "created_at": string;
  "updated_at": string;
}
export interface ExamShowSessionGetResponse extends ApiEnvelope<ExamShowSessionGetResponseData> {
}

/** Backend request type: models::UpdateSessionRequest. */
export type ExamUpdateSessionPatchInput = import("./types.js").UpdateExamSessionInput;
/** Backend response type: models::SessionResponse. */
export interface ExamUpdateSessionPatchResponseDataTeacherProfile extends JsonObject {
  "user_id": string;
  "short_id"?: string | null;
  "first_name": JsonValue | null;
  "last_name": JsonValue | null;
  "email": string | null;
  "national_code": string | null;
  "phone": string | null;
  "gender": string | null;
}
export interface ExamUpdateSessionPatchResponseDataConsultantProfile extends JsonObject {
  "user_id": string;
  "short_id"?: string | null;
  "first_name": JsonValue | null;
  "last_name": JsonValue | null;
  "email": string | null;
  "national_code": string | null;
  "phone": string | null;
  "gender": string | null;
}
export interface ExamUpdateSessionPatchResponseDataSupportProfile extends JsonObject {
  "user_id": string;
  "short_id"?: string | null;
  "first_name": JsonValue | null;
  "last_name": JsonValue | null;
  "email": string | null;
  "national_code": string | null;
  "phone": string | null;
  "gender": string | null;
}
export interface ExamUpdateSessionPatchResponseData extends JsonObject {
  "id": string;
  "exam_id": string;
  "exam_name": string | null;
  "classroom_id": string | null;
  "classroom_name": string | null;
  "classroom_session_id": string | null;
  "name": string | null;
  "description": string | null;
  "info": string | null;
  "duration_minutes": number | null;
  "questions_count": number | null;
  "easy_count": number | null;
  "medium_count": number | null;
  "hard_count": number | null;
  "selection_mode": string;
  "teacher_user_id": string | null;
  "teacher_profile": ExamUpdateSessionPatchResponseDataTeacherProfile | null;
  "consultant_user_id": string | null;
  "consultant_profile": ExamUpdateSessionPatchResponseDataConsultantProfile | null;
  "support_user_id": string | null;
  "support_profile": ExamUpdateSessionPatchResponseDataSupportProfile | null;
  "starts_at": string | null;
  "ends_at": string | null;
  "status": string;
  "attempts_total": number;
  "attempts_active": number;
  "attempts_completed": number;
  "average_score": number | null;
  "created_at": string;
  "updated_at": string;
}
export interface ExamUpdateSessionPatchResponse extends ApiEnvelope<ExamUpdateSessionPatchResponseData> {
}

/** Backend query type: models::HomeworkBankListQuery. */
export interface HomeworkIndexBankGetQuery extends QueryParams {
  "page[number]"?: number | null;
  "page[size]"?: number | null;
  "search"?: string | null;
  "status"?: string | null;
  "teacher_user_id"?: string | null;
  "support_user_id"?: string | null;
}
/** Backend response type: crate::models::PagedResult<models::HomeworkBankResponse>. */
export interface HomeworkIndexBankGetResponseItem extends JsonObject {
  "id": string;
  "course_id": string | null;
  "course_name": string | null;
  "grade_id": string | null;
  "teacher_grade_id": string | null;
  "name": string;
  "title": string | null;
  "description": string | null;
  "status": string;
  "sort_order": number;
  "difficulty": string | null;
  "points": number;
  "created_at": string;
  "updated_at": string;
}
export interface HomeworkIndexBankGetResponsePageMeta extends JsonObject {
  "page": number;
  "page_size": number;
  "total_items": number;
  "total_pages": number;
}
export interface HomeworkIndexBankGetResponseData extends JsonObject {
  "data": HomeworkIndexBankGetResponseItem[];
  "meta": HomeworkIndexBankGetResponsePageMeta;
}
export interface HomeworkIndexBankGetResponse extends ApiEnvelope<HomeworkIndexBankGetResponseData> {
}

/** Backend request type: models::CreateHomeworkBankRequest. */
export interface HomeworkStoreBankPostInput extends JsonObject {
  "course_id"?: string | null;
  "grade_id"?: string | null;
  "teacher_grade_id"?: string | null;
  "name": string;
  "title"?: string | null;
  "description"?: string | null;
  "status"?: string;
  "sort_order"?: number;
  "difficulty"?: string | null;
  "points"?: number;
}
/** Backend response type: models::HomeworkBankResponse. */
export interface HomeworkStoreBankPostResponseData extends JsonObject {
  "id": string;
  "course_id": string | null;
  "course_name": string | null;
  "grade_id": string | null;
  "teacher_grade_id": string | null;
  "name": string;
  "title": string | null;
  "description": string | null;
  "status": string;
  "sort_order": number;
  "difficulty": string | null;
  "points": number;
  "created_at": string;
  "updated_at": string;
}
export interface HomeworkStoreBankPostResponse extends ApiEnvelope<HomeworkStoreBankPostResponseData> {
}

/** Backend query type: models::BankHomeworkListQuery. */
export interface HomeworkIndexBankHomeworkGetQuery extends QueryParams {
  "page[number]"?: number | null;
  "page[size]"?: number | null;
  "search"?: string | null;
  "status"?: string | null;
  "question_type"?: string | null;
  "kind"?: string | null;
}
/** Backend response type: crate::models::PagedResult<models::QuestionResponse>. */
export interface HomeworkIndexBankHomeworkGetResponseItem extends JsonObject {
  "id": string;
  "homework_id": string;
  "name": string;
  "bank_name": string | null;
  "assignable": boolean;
  "assignment_block_reason": string | null;
  "question_text": string;
  "description": string | null;
  "answer": string | null;
  "question_type": string;
  "kind": string;
  "points": number;
  "is_final": boolean;
  "media": JsonValue;
  "status": string;
  "sort_order": number;
  "created_at": string;
  "updated_at": string;
}
export interface HomeworkIndexBankHomeworkGetResponsePageMeta extends JsonObject {
  "page": number;
  "page_size": number;
  "total_items": number;
  "total_pages": number;
}
export interface HomeworkIndexBankHomeworkGetResponseData extends JsonObject {
  "data": HomeworkIndexBankHomeworkGetResponseItem[];
  "meta": HomeworkIndexBankHomeworkGetResponsePageMeta;
}
export interface HomeworkIndexBankHomeworkGetResponse extends ApiEnvelope<HomeworkIndexBankHomeworkGetResponseData> {
}

/** Backend request type: models::CreateBankHomeworkRequest. */
export interface HomeworkStoreBankHomeworkPostInput extends JsonObject {
  "name"?: string | null;
  "question_text": string;
  "description"?: string | null;
  "answer"?: string | null;
  "question_type"?: string;
  "kind"?: string;
  "points"?: number;
  "is_final"?: boolean;
  "media"?: JsonValue | null;
  "status"?: string;
  "sort_order"?: number;
}
/** Backend response type: models::QuestionResponse. */
export interface HomeworkStoreBankHomeworkPostResponseData extends JsonObject {
  "id": string;
  "homework_id": string;
  "name": string;
  "bank_name": string | null;
  "assignable": boolean;
  "assignment_block_reason": string | null;
  "question_text": string;
  "description": string | null;
  "answer": string | null;
  "question_type": string;
  "kind": string;
  "points": number;
  "is_final": boolean;
  "media": JsonValue;
  "status": string;
  "sort_order": number;
  "created_at": string;
  "updated_at": string;
}
export interface HomeworkStoreBankHomeworkPostResponse extends ApiEnvelope<HomeworkStoreBankHomeworkPostResponseData> {
}

/** Backend response type: serde_json::Value. */
export type HomeworkDestroyBankHomeworkDeleteResponse = import("./wire.types.js").LmsEmptyMutationResponse;

/** Backend response type: models::QuestionResponse. */
export interface HomeworkShowBankHomeworkGetResponseData extends JsonObject {
  "id": string;
  "homework_id": string;
  "name": string;
  "bank_name": string | null;
  "assignable": boolean;
  "assignment_block_reason": string | null;
  "question_text": string;
  "description": string | null;
  "answer": string | null;
  "question_type": string;
  "kind": string;
  "points": number;
  "is_final": boolean;
  "media": JsonValue;
  "status": string;
  "sort_order": number;
  "created_at": string;
  "updated_at": string;
}
export interface HomeworkShowBankHomeworkGetResponse extends ApiEnvelope<HomeworkShowBankHomeworkGetResponseData> {
}

/** Backend request type: models::UpdateBankHomeworkRequest. */
export interface HomeworkUpdateBankHomeworkPatchInput extends JsonObject {
  "name"?: string | null;
  "question_text"?: string | null;
  "description"?: string | null;
  "answer"?: string | null;
  "question_type"?: string | null;
  "kind"?: string | null;
  "points"?: number | null;
  "is_final"?: boolean | null;
  "media"?: JsonValue | null;
  "status"?: string | null;
  "sort_order"?: number | null;
}
/** Backend response type: models::QuestionResponse. */
export interface HomeworkUpdateBankHomeworkPatchResponseData extends JsonObject {
  "id": string;
  "homework_id": string;
  "name": string;
  "bank_name": string | null;
  "assignable": boolean;
  "assignment_block_reason": string | null;
  "question_text": string;
  "description": string | null;
  "answer": string | null;
  "question_type": string;
  "kind": string;
  "points": number;
  "is_final": boolean;
  "media": JsonValue;
  "status": string;
  "sort_order": number;
  "created_at": string;
  "updated_at": string;
}
export interface HomeworkUpdateBankHomeworkPatchResponse extends ApiEnvelope<HomeworkUpdateBankHomeworkPatchResponseData> {
}

/** Backend response type: serde_json::Value. */
export type HomeworkDestroyBankDeleteResponse = import("./wire.types.js").LmsEmptyMutationResponse;

/** Backend response type: models::HomeworkBankResponse. */
export interface HomeworkShowBankGetResponseData extends JsonObject {
  "id": string;
  "course_id": string | null;
  "course_name": string | null;
  "grade_id": string | null;
  "teacher_grade_id": string | null;
  "name": string;
  "title": string | null;
  "description": string | null;
  "status": string;
  "sort_order": number;
  "difficulty": string | null;
  "points": number;
  "created_at": string;
  "updated_at": string;
}
export interface HomeworkShowBankGetResponse extends ApiEnvelope<HomeworkShowBankGetResponseData> {
}

/** Backend request type: models::UpdateHomeworkBankRequest. */
export interface HomeworkUpdateBankPatchInput extends JsonObject {
  "course_id"?: string | null;
  "grade_id"?: string | null;
  "teacher_grade_id"?: string | null;
  "name"?: string | null;
  "title"?: string | null;
  "description"?: string | null;
  "status"?: string | null;
  "sort_order"?: number | null;
  "difficulty"?: string | null;
  "points"?: number | null;
}
/** Backend response type: models::HomeworkBankResponse. */
export interface HomeworkUpdateBankPatchResponseData extends JsonObject {
  "id": string;
  "course_id": string | null;
  "course_name": string | null;
  "grade_id": string | null;
  "teacher_grade_id": string | null;
  "name": string;
  "title": string | null;
  "description": string | null;
  "status": string;
  "sort_order": number;
  "difficulty": string | null;
  "points": number;
  "created_at": string;
  "updated_at": string;
}
export interface HomeworkUpdateBankPatchResponse extends ApiEnvelope<HomeworkUpdateBankPatchResponseData> {
}

/** Backend query type: models::HomeworkListQuery. */
export interface HomeworkIndexHomeworkGetQuery extends QueryParams {
  "page[number]"?: number | null;
  "page[size]"?: number | null;
  "search"?: string | null;
  "status"?: string | null;
  "homework_bank_id"?: string | null;
  "difficulty"?: string | null;
  "course_id"?: string | null;
  "user_id"?: string | null;
  "teacher_user_id"?: string | null;
  "support_user_id"?: string | null;
  "from"?: string | null;
  "to"?: string | null;
}
/** Backend response type: crate::models::PagedResult<models::HomeworkResponse>. */
export interface HomeworkIndexHomeworkGetResponseItem extends JsonObject {
  "id": string;
  "homework_bank_id": string | null;
  "course_id": string | null;
  "course_name": string | null;
  "grade_id": string | null;
  "teacher_grade_id": string | null;
  "name": string;
  "title": string | null;
  "description": string | null;
  "status": string;
  "sort_order": number;
  "difficulty": string | null;
  "points": number;
  "created_at": string;
  "updated_at": string;
}
export interface HomeworkIndexHomeworkGetResponsePageMeta extends JsonObject {
  "page": number;
  "page_size": number;
  "total_items": number;
  "total_pages": number;
}
export interface HomeworkIndexHomeworkGetResponseData extends JsonObject {
  "data": HomeworkIndexHomeworkGetResponseItem[];
  "meta": HomeworkIndexHomeworkGetResponsePageMeta;
}
export interface HomeworkIndexHomeworkGetResponse extends ApiEnvelope<HomeworkIndexHomeworkGetResponseData> {
}

/** Backend request type: models::CreateHomeworkRequest. */
export interface HomeworkStoreHomeworkPostInput extends JsonObject {
  "homework_bank_id"?: string | null;
  "course_id"?: string | null;
  "grade_id"?: string | null;
  "teacher_grade_id"?: string | null;
  "name": string;
  "title"?: string | null;
  "description"?: string | null;
  "status": string;
  "sort_order"?: number;
  "difficulty"?: string | null;
  "points"?: number;
}
/** Backend response type: models::HomeworkResponse. */
export interface HomeworkStoreHomeworkPostResponseData extends JsonObject {
  "id": string;
  "homework_bank_id": string | null;
  "course_id": string | null;
  "course_name": string | null;
  "grade_id": string | null;
  "teacher_grade_id": string | null;
  "name": string;
  "title": string | null;
  "description": string | null;
  "status": string;
  "sort_order": number;
  "difficulty": string | null;
  "points": number;
  "created_at": string;
  "updated_at": string;
}
export interface HomeworkStoreHomeworkPostResponse extends ApiEnvelope<HomeworkStoreHomeworkPostResponseData> {
}

/** Backend response type: serde_json::Value. */
export type HomeworkDestroyHomeworkDeleteResponse = import("./wire.types.js").LmsEmptyMutationResponse;

/** Backend response type: models::HomeworkResponse. */
export interface HomeworkShowHomeworkGetResponseData extends JsonObject {
  "id": string;
  "homework_bank_id": string | null;
  "course_id": string | null;
  "course_name": string | null;
  "grade_id": string | null;
  "teacher_grade_id": string | null;
  "name": string;
  "title": string | null;
  "description": string | null;
  "status": string;
  "sort_order": number;
  "difficulty": string | null;
  "points": number;
  "created_at": string;
  "updated_at": string;
}
export interface HomeworkShowHomeworkGetResponse extends ApiEnvelope<HomeworkShowHomeworkGetResponseData> {
}

/** Backend request type: models::UpdateHomeworkRequest. */
export interface HomeworkUpdateHomeworkPatchInput extends JsonObject {
  "homework_bank_id"?: string | null;
  "course_id"?: string | null;
  "grade_id"?: string | null;
  "teacher_grade_id"?: string | null;
  "name"?: string | null;
  "title"?: string | null;
  "description"?: string | null;
  "status"?: string | null;
  "sort_order"?: number | null;
  "difficulty"?: string | null;
  "points"?: number | null;
}
/** Backend response type: models::HomeworkResponse. */
export interface HomeworkUpdateHomeworkPatchResponseData extends JsonObject {
  "id": string;
  "homework_bank_id": string | null;
  "course_id": string | null;
  "course_name": string | null;
  "grade_id": string | null;
  "teacher_grade_id": string | null;
  "name": string;
  "title": string | null;
  "description": string | null;
  "status": string;
  "sort_order": number;
  "difficulty": string | null;
  "points": number;
  "created_at": string;
  "updated_at": string;
}
export interface HomeworkUpdateHomeworkPatchResponse extends ApiEnvelope<HomeworkUpdateHomeworkPatchResponseData> {
}

/** Backend query type: models::AssignmentListQuery. */
export interface HomeworkIndexAssignmentGetQuery extends QueryParams {
  "page[number]"?: number | null;
  "page[size]"?: number | null;
  "status"?: string | null;
  "homework_id"?: string | null;
  "course_id"?: string | null;
  "classroom_id"?: string | null;
  "user_id"?: string | null;
  "student_user_id"?: string | null;
  "teacher_user_id"?: string | null;
  "consultant_user_id"?: string | null;
  "support_user_id"?: string | null;
  "from"?: string | null;
  "to"?: string | null;
}
/** Backend response type: crate::models::PagedResult<models::AssignmentResponse>. */
export interface HomeworkIndexAssignmentGetResponseItemProfile extends JsonObject {
  "user_id": string;
  "short_id"?: string | null;
  "first_name": JsonValue | null;
  "last_name": JsonValue | null;
  "email": string | null;
  "national_code": string | null;
  "phone": string | null;
  "gender": string | null;
}
export interface HomeworkIndexAssignmentGetResponseItemTeacherProfile extends JsonObject {
  "user_id": string;
  "short_id"?: string | null;
  "first_name": JsonValue | null;
  "last_name": JsonValue | null;
  "email": string | null;
  "national_code": string | null;
  "phone": string | null;
  "gender": string | null;
}
export interface HomeworkIndexAssignmentGetResponseItemConsultantProfile extends JsonObject {
  "user_id": string;
  "short_id"?: string | null;
  "first_name": JsonValue | null;
  "last_name": JsonValue | null;
  "email": string | null;
  "national_code": string | null;
  "phone": string | null;
  "gender": string | null;
}
export interface HomeworkIndexAssignmentGetResponseItemSupportProfile extends JsonObject {
  "user_id": string;
  "short_id"?: string | null;
  "first_name": JsonValue | null;
  "last_name": JsonValue | null;
  "email": string | null;
  "national_code": string | null;
  "phone": string | null;
  "gender": string | null;
}
export interface HomeworkIndexAssignmentGetResponseItem extends JsonObject {
  "has_unread_messages": boolean;
  "id": string;
  "homework_id": string;
  "homework_question_id": string | null;
  "homework_name": string | null;
  "homework": import("./types.js").Homework | null;
  "homework_question": import("./types.js").HomeworkQuestion | null;
  "course_id": string | null;
  "classroom_id": string | null;
  "classroom_name": string | null;
  "user_id": string | null;
  "profile": HomeworkIndexAssignmentGetResponseItemProfile | null;
  "teacher_user_id": string | null;
  "teacher_profile": HomeworkIndexAssignmentGetResponseItemTeacherProfile | null;
  "consultant_user_id": string | null;
  "consultant_profile": HomeworkIndexAssignmentGetResponseItemConsultantProfile | null;
  "support_user_id": string | null;
  "support_profile": HomeworkIndexAssignmentGetResponseItemSupportProfile | null;
  "chat_conversation_id": string | null;
  "due_at": string | null;
  "status": string;
  "answer_text": string | null;
  "description": string | null;
  "score": number | null;
  "active_until": string | null;
  "resolved_at": string | null;
  "created_at": string;
  "updated_at": string;
}
export interface HomeworkIndexAssignmentGetResponsePageMeta extends JsonObject {
  "page": number;
  "page_size": number;
  "total_items": number;
  "total_pages": number;
}
export interface HomeworkIndexAssignmentGetResponseData extends JsonObject {
  "data": HomeworkIndexAssignmentGetResponseItem[];
  "meta": HomeworkIndexAssignmentGetResponsePageMeta;
}
export interface HomeworkIndexAssignmentGetResponse extends ApiEnvelope<HomeworkIndexAssignmentGetResponseData> {
}

/** Backend request type: models::CreateAssignmentRequest. */
export type HomeworkStoreAssignmentPostInput = import("./wire.types.js").LmsCreateAssignmentInput;
/** Backend response type: models::AssignmentResponse. */
export interface HomeworkStoreAssignmentPostResponseDataProfile extends JsonObject {
  "user_id": string;
  "short_id"?: string | null;
  "first_name": JsonValue | null;
  "last_name": JsonValue | null;
  "email": string | null;
  "national_code": string | null;
  "phone": string | null;
  "gender": string | null;
}
export interface HomeworkStoreAssignmentPostResponseDataTeacherProfile extends JsonObject {
  "user_id": string;
  "short_id"?: string | null;
  "first_name": JsonValue | null;
  "last_name": JsonValue | null;
  "email": string | null;
  "national_code": string | null;
  "phone": string | null;
  "gender": string | null;
}
export interface HomeworkStoreAssignmentPostResponseDataConsultantProfile extends JsonObject {
  "user_id": string;
  "short_id"?: string | null;
  "first_name": JsonValue | null;
  "last_name": JsonValue | null;
  "email": string | null;
  "national_code": string | null;
  "phone": string | null;
  "gender": string | null;
}
export interface HomeworkStoreAssignmentPostResponseDataSupportProfile extends JsonObject {
  "user_id": string;
  "short_id"?: string | null;
  "first_name": JsonValue | null;
  "last_name": JsonValue | null;
  "email": string | null;
  "national_code": string | null;
  "phone": string | null;
  "gender": string | null;
}
export interface HomeworkStoreAssignmentPostResponseData extends JsonObject {
  "has_unread_messages": boolean;
  "id": string;
  "homework_id": string;
  "homework_question_id": string | null;
  "homework_name": string | null;
  "homework": import("./types.js").Homework | null;
  "homework_question": import("./types.js").HomeworkQuestion | null;
  "course_id": string | null;
  "classroom_id": string | null;
  "classroom_name": string | null;
  "user_id": string | null;
  "profile": HomeworkStoreAssignmentPostResponseDataProfile | null;
  "teacher_user_id": string | null;
  "teacher_profile": HomeworkStoreAssignmentPostResponseDataTeacherProfile | null;
  "consultant_user_id": string | null;
  "consultant_profile": HomeworkStoreAssignmentPostResponseDataConsultantProfile | null;
  "support_user_id": string | null;
  "support_profile": HomeworkStoreAssignmentPostResponseDataSupportProfile | null;
  "chat_conversation_id": string | null;
  "due_at": string | null;
  "status": string;
  "answer_text": string | null;
  "description": string | null;
  "score": number | null;
  "active_until": string | null;
  "resolved_at": string | null;
  "created_at": string;
  "updated_at": string;
}
export interface HomeworkStoreAssignmentPostResponse extends ApiEnvelope<HomeworkStoreAssignmentPostResponseData> {
}

/** Backend response type: serde_json::Value. */
export type HomeworkDestroyAssignmentDeleteResponse = import("./wire.types.js").LmsEmptyMutationResponse;

/** Backend response type: models::AssignmentResponse. */
export interface HomeworkShowAssignmentGetResponseDataProfile extends JsonObject {
  "user_id": string;
  "short_id"?: string | null;
  "first_name": JsonValue | null;
  "last_name": JsonValue | null;
  "email": string | null;
  "national_code": string | null;
  "phone": string | null;
  "gender": string | null;
}
export interface HomeworkShowAssignmentGetResponseDataTeacherProfile extends JsonObject {
  "user_id": string;
  "short_id"?: string | null;
  "first_name": JsonValue | null;
  "last_name": JsonValue | null;
  "email": string | null;
  "national_code": string | null;
  "phone": string | null;
  "gender": string | null;
}
export interface HomeworkShowAssignmentGetResponseDataConsultantProfile extends JsonObject {
  "user_id": string;
  "short_id"?: string | null;
  "first_name": JsonValue | null;
  "last_name": JsonValue | null;
  "email": string | null;
  "national_code": string | null;
  "phone": string | null;
  "gender": string | null;
}
export interface HomeworkShowAssignmentGetResponseDataSupportProfile extends JsonObject {
  "user_id": string;
  "short_id"?: string | null;
  "first_name": JsonValue | null;
  "last_name": JsonValue | null;
  "email": string | null;
  "national_code": string | null;
  "phone": string | null;
  "gender": string | null;
}
export interface HomeworkShowAssignmentGetResponseData extends JsonObject {
  "has_unread_messages": boolean;
  "id": string;
  "homework_id": string;
  "homework_question_id": string | null;
  "homework_name": string | null;
  "homework": import("./types.js").Homework | null;
  "homework_question": import("./types.js").HomeworkQuestion | null;
  "course_id": string | null;
  "classroom_id": string | null;
  "classroom_name": string | null;
  "user_id": string | null;
  "profile": HomeworkShowAssignmentGetResponseDataProfile | null;
  "teacher_user_id": string | null;
  "teacher_profile": HomeworkShowAssignmentGetResponseDataTeacherProfile | null;
  "consultant_user_id": string | null;
  "consultant_profile": HomeworkShowAssignmentGetResponseDataConsultantProfile | null;
  "support_user_id": string | null;
  "support_profile": HomeworkShowAssignmentGetResponseDataSupportProfile | null;
  "chat_conversation_id": string | null;
  "due_at": string | null;
  "status": string;
  "answer_text": string | null;
  "description": string | null;
  "score": number | null;
  "active_until": string | null;
  "resolved_at": string | null;
  "created_at": string;
  "updated_at": string;
}
export interface HomeworkShowAssignmentGetResponse extends ApiEnvelope<HomeworkShowAssignmentGetResponseData> {
}

/** Backend request type: models::UpdateAssignmentRequest. */
export interface HomeworkUpdateAssignmentPatchInput extends JsonObject {
  "homework_id"?: string | null;
  "classroom_id"?: string | null;
  "user_id"?: string | null;
  "teacher_user_id"?: string | null;
  "consultant_user_id"?: string | null;
  "support_user_id"?: string | null;
  "chat_conversation_id"?: string | null;
  "due_at"?: string | null;
  "status"?: string | null;
  "answer_text"?: string | null;
  "score"?: number | null;
  "reward_tier"?: string | null;
  "verification_reason"?: string | null;
}
/** Backend response type: models::AssignmentResponse. */
export interface HomeworkUpdateAssignmentPatchResponseDataProfile extends JsonObject {
  "user_id": string;
  "short_id"?: string | null;
  "first_name": JsonValue | null;
  "last_name": JsonValue | null;
  "email": string | null;
  "national_code": string | null;
  "phone": string | null;
  "gender": string | null;
}
export interface HomeworkUpdateAssignmentPatchResponseDataTeacherProfile extends JsonObject {
  "user_id": string;
  "short_id"?: string | null;
  "first_name": JsonValue | null;
  "last_name": JsonValue | null;
  "email": string | null;
  "national_code": string | null;
  "phone": string | null;
  "gender": string | null;
}
export interface HomeworkUpdateAssignmentPatchResponseDataConsultantProfile extends JsonObject {
  "user_id": string;
  "short_id"?: string | null;
  "first_name": JsonValue | null;
  "last_name": JsonValue | null;
  "email": string | null;
  "national_code": string | null;
  "phone": string | null;
  "gender": string | null;
}
export interface HomeworkUpdateAssignmentPatchResponseDataSupportProfile extends JsonObject {
  "user_id": string;
  "short_id"?: string | null;
  "first_name": JsonValue | null;
  "last_name": JsonValue | null;
  "email": string | null;
  "national_code": string | null;
  "phone": string | null;
  "gender": string | null;
}
export interface HomeworkUpdateAssignmentPatchResponseData extends JsonObject {
  "has_unread_messages": boolean;
  "id": string;
  "homework_id": string;
  "homework_question_id": string | null;
  "homework_name": string | null;
  "homework": import("./types.js").Homework | null;
  "homework_question": import("./types.js").HomeworkQuestion | null;
  "course_id": string | null;
  "classroom_id": string | null;
  "classroom_name": string | null;
  "user_id": string | null;
  "profile": HomeworkUpdateAssignmentPatchResponseDataProfile | null;
  "teacher_user_id": string | null;
  "teacher_profile": HomeworkUpdateAssignmentPatchResponseDataTeacherProfile | null;
  "consultant_user_id": string | null;
  "consultant_profile": HomeworkUpdateAssignmentPatchResponseDataConsultantProfile | null;
  "support_user_id": string | null;
  "support_profile": HomeworkUpdateAssignmentPatchResponseDataSupportProfile | null;
  "chat_conversation_id": string | null;
  "due_at": string | null;
  "status": string;
  "answer_text": string | null;
  "description": string | null;
  "score": number | null;
  "active_until": string | null;
  "resolved_at": string | null;
  "created_at": string;
  "updated_at": string;
}
export interface HomeworkUpdateAssignmentPatchResponse extends ApiEnvelope<HomeworkUpdateAssignmentPatchResponseData> {
}

/** Backend query type: History. */
export interface HomeworkMessagesGetQuery extends QueryParams {
  "before"?: string | null;
}
/** Backend response type: Vec<Message>. */
export type HomeworkMessagesGetResponse = Awaited<ReturnType<import("./teaching.js").TeachingApi["thread"]>>["data"];

/** Backend request type: multipart/form-data. */
export type HomeworkSendPostInput = FormData;
/** Backend response type: Uuid. */
export type HomeworkSendPostResponse = Awaited<ReturnType<import("./teaching.js").TeachingApi["postMessage"]>>["data"];

/** Backend response type: raw-response. */
export type HomeworkFileGetResponse = Awaited<ReturnType<import("./teaching.js").TeachingApi["file"]>>["data"];

/** Backend request type: ReadThrough. */
export interface HomeworkMarkReadPostInput extends JsonObject {
  "message_id": string;
}
/** Backend response type: (). */
export type HomeworkMarkReadPostResponse = Awaited<ReturnType<import("./teaching.js").TeachingApi["markRead"]>>["data"];

/** Backend request type: Batch. */
export interface HomeworkAssignBatchPostInput extends JsonObject {
  "request_id": string;
  "classroom_id": string;
  "homework_id": string;
  "student_ids"?: BackendJson<"BTreeSet<Uuid>"> | null;
  "due_at"?: string | null;
}
/** Backend response type: i32. */
export type HomeworkAssignBatchPostResponse = Awaited<ReturnType<import("./teaching.js").TeachingApi["assign"]>>["data"];

/** Backend query type: models::AssignmentListQuery. */
export interface HomeworkIndexCurrentTermAssignmentGetQuery extends QueryParams {
  "page[number]"?: number | null;
  "page[size]"?: number | null;
  "status"?: string | null;
  "homework_id"?: string | null;
  "course_id"?: string | null;
  "classroom_id"?: string | null;
  "user_id"?: string | null;
  "student_user_id"?: string | null;
  "teacher_user_id"?: string | null;
  "consultant_user_id"?: string | null;
  "support_user_id"?: string | null;
  "from"?: string | null;
  "to"?: string | null;
}
/** Backend response type: crate::models::PagedResult<models::AssignmentResponse>. */
export interface HomeworkIndexCurrentTermAssignmentGetResponseItemProfile extends JsonObject {
  "user_id": string;
  "short_id"?: string | null;
  "first_name": JsonValue | null;
  "last_name": JsonValue | null;
  "email": string | null;
  "national_code": string | null;
  "phone": string | null;
  "gender": string | null;
}
export interface HomeworkIndexCurrentTermAssignmentGetResponseItemTeacherProfile extends JsonObject {
  "user_id": string;
  "short_id"?: string | null;
  "first_name": JsonValue | null;
  "last_name": JsonValue | null;
  "email": string | null;
  "national_code": string | null;
  "phone": string | null;
  "gender": string | null;
}
export interface HomeworkIndexCurrentTermAssignmentGetResponseItemConsultantProfile extends JsonObject {
  "user_id": string;
  "short_id"?: string | null;
  "first_name": JsonValue | null;
  "last_name": JsonValue | null;
  "email": string | null;
  "national_code": string | null;
  "phone": string | null;
  "gender": string | null;
}
export interface HomeworkIndexCurrentTermAssignmentGetResponseItemSupportProfile extends JsonObject {
  "user_id": string;
  "short_id"?: string | null;
  "first_name": JsonValue | null;
  "last_name": JsonValue | null;
  "email": string | null;
  "national_code": string | null;
  "phone": string | null;
  "gender": string | null;
}
export interface HomeworkIndexCurrentTermAssignmentGetResponseItem extends JsonObject {
  "has_unread_messages": boolean;
  "id": string;
  "homework_id": string;
  "homework_question_id": string | null;
  "homework_name": string | null;
  "homework": import("./types.js").Homework | null;
  "homework_question": import("./types.js").HomeworkQuestion | null;
  "course_id": string | null;
  "classroom_id": string | null;
  "classroom_name": string | null;
  "user_id": string | null;
  "profile": HomeworkIndexCurrentTermAssignmentGetResponseItemProfile | null;
  "teacher_user_id": string | null;
  "teacher_profile": HomeworkIndexCurrentTermAssignmentGetResponseItemTeacherProfile | null;
  "consultant_user_id": string | null;
  "consultant_profile": HomeworkIndexCurrentTermAssignmentGetResponseItemConsultantProfile | null;
  "support_user_id": string | null;
  "support_profile": HomeworkIndexCurrentTermAssignmentGetResponseItemSupportProfile | null;
  "chat_conversation_id": string | null;
  "due_at": string | null;
  "status": string;
  "answer_text": string | null;
  "description": string | null;
  "score": number | null;
  "active_until": string | null;
  "resolved_at": string | null;
  "created_at": string;
  "updated_at": string;
}
export interface HomeworkIndexCurrentTermAssignmentGetResponsePageMeta extends JsonObject {
  "page": number;
  "page_size": number;
  "total_items": number;
  "total_pages": number;
}
export interface HomeworkIndexCurrentTermAssignmentGetResponseData extends JsonObject {
  "data": HomeworkIndexCurrentTermAssignmentGetResponseItem[];
  "meta": HomeworkIndexCurrentTermAssignmentGetResponsePageMeta;
}
export interface HomeworkIndexCurrentTermAssignmentGetResponse extends ApiEnvelope<HomeworkIndexCurrentTermAssignmentGetResponseData> {
}

/** Backend request type: Batch. */
export interface HomeworkPreviewPostInput extends JsonObject {
  "request_id": string;
  "classroom_id": string;
  "homework_id": string;
  "student_ids"?: BackendJson<"BTreeSet<Uuid>"> | null;
  "due_at"?: string | null;
}
/** Backend response type: raw-response. */
export type HomeworkPreviewPostResponse = Awaited<ReturnType<import("./teaching.js").TeachingApi["preview"]>>["data"];

/** Backend query type: Filters. */
export interface HomeworkIndexGetApiV1HomeworksLibraryQuery extends QueryParams {
  "view"?: QueryValue;
  "set_id"?: string | null;
  "course_id"?: string | null;
  "search"?: string | null;
  "status"?: string | null;
  "page"?: number | null;
  "size"?: number | null;
}
/** Backend response type: raw-response. */
export type HomeworkIndexGetApiV1HomeworksLibraryResponse = Awaited<ReturnType<import("./library.js").HomeworkLibraryApi["list"]>>["data"];

/** Backend request type: multipart/form-data. */
export type HomeworkCreatePostInput = import("./library.js").HomeworkLibraryInput<import("./library.js").HomeworkView>;
/** Backend response type: raw-response. */
export type HomeworkCreatePostResponse = Awaited<ReturnType<import("./library.js").HomeworkLibraryApi["create"]>>["data"];

/** Backend response type: raw-response. */
export type HomeworkRemoveDeleteResponse = Awaited<ReturnType<import("./library.js").HomeworkLibraryApi["remove"]>>["data"];

/** Backend response type: raw-response. */
export type HomeworkShowGetApiV1HomeworksLibraryKindIdResponse = Awaited<ReturnType<import("./library.js").HomeworkLibraryApi["detail"]>>["data"];

/** Backend request type: multipart/form-data. */
export type HomeworkUpdatePatchApiV1HomeworksLibraryKindIdInput = import("./library.js").HomeworkLibraryInput<import("./library.js").HomeworkView>;
/** Backend response type: raw-response. */
export type HomeworkUpdatePatchApiV1HomeworksLibraryKindIdResponse = Awaited<ReturnType<import("./library.js").HomeworkLibraryApi["update"]>>["data"];

/** Backend query type: models::QuestionListQuery. */
export interface HomeworkIndexQuestionGetQuery extends QueryParams {
  "page[number]"?: number | null;
  "page[size]"?: number | null;
  "homework_id"?: string | null;
  "search"?: string | null;
  "status"?: string | null;
  "question_type"?: string | null;
  "kind"?: string | null;
}
/** Backend response type: crate::models::PagedResult<models::QuestionResponse>. */
export interface HomeworkIndexQuestionGetResponseItem extends JsonObject {
  "id": string;
  "homework_id": string;
  "name": string;
  "bank_name": string | null;
  "assignable": boolean;
  "assignment_block_reason": string | null;
  "question_text": string;
  "description": string | null;
  "answer": string | null;
  "question_type": string;
  "kind": string;
  "points": number;
  "is_final": boolean;
  "media": JsonValue;
  "status": string;
  "sort_order": number;
  "created_at": string;
  "updated_at": string;
}
export interface HomeworkIndexQuestionGetResponsePageMeta extends JsonObject {
  "page": number;
  "page_size": number;
  "total_items": number;
  "total_pages": number;
}
export interface HomeworkIndexQuestionGetResponseData extends JsonObject {
  "data": HomeworkIndexQuestionGetResponseItem[];
  "meta": HomeworkIndexQuestionGetResponsePageMeta;
}
export interface HomeworkIndexQuestionGetResponse extends ApiEnvelope<HomeworkIndexQuestionGetResponseData> {
}

/** Backend request type: models::CreateQuestionRequest. */
export interface HomeworkStoreQuestionPostInput extends JsonObject {
  "homework_id": string;
  "name"?: string | null;
  "question_text": string;
  "description"?: string | null;
  "answer"?: string | null;
  "question_type"?: string;
  "kind"?: string;
  "points"?: number;
  "is_final"?: boolean;
  "media"?: JsonValue | null;
  "status"?: string;
  "sort_order"?: number;
}
/** Backend response type: models::QuestionResponse. */
export interface HomeworkStoreQuestionPostResponseData extends JsonObject {
  "id": string;
  "homework_id": string;
  "name": string;
  "bank_name": string | null;
  "assignable": boolean;
  "assignment_block_reason": string | null;
  "question_text": string;
  "description": string | null;
  "answer": string | null;
  "question_type": string;
  "kind": string;
  "points": number;
  "is_final": boolean;
  "media": JsonValue;
  "status": string;
  "sort_order": number;
  "created_at": string;
  "updated_at": string;
}
export interface HomeworkStoreQuestionPostResponse extends ApiEnvelope<HomeworkStoreQuestionPostResponseData> {
}

/** Backend response type: models::QuestionResponse. */
export interface HomeworkShowQuestionGetResponseData extends JsonObject {
  "id": string;
  "homework_id": string;
  "name": string;
  "bank_name": string | null;
  "assignable": boolean;
  "assignment_block_reason": string | null;
  "question_text": string;
  "description": string | null;
  "answer": string | null;
  "question_type": string;
  "kind": string;
  "points": number;
  "is_final": boolean;
  "media": JsonValue;
  "status": string;
  "sort_order": number;
  "created_at": string;
  "updated_at": string;
}
export interface HomeworkShowQuestionGetResponse extends ApiEnvelope<HomeworkShowQuestionGetResponseData> {
}

/** Backend request type: models::UpdateQuestionRequest. */
export interface HomeworkUpdateQuestionPatchInput extends JsonObject {
  "homework_id"?: string | null;
  "name"?: string | null;
  "question_text"?: string | null;
  "description"?: string | null;
  "answer"?: string | null;
  "question_type"?: string | null;
  "kind"?: string | null;
  "points"?: number | null;
  "is_final"?: boolean | null;
  "media"?: JsonValue | null;
  "status"?: string | null;
  "sort_order"?: number | null;
}
/** Backend response type: models::QuestionResponse. */
export interface HomeworkUpdateQuestionPatchResponseData extends JsonObject {
  "id": string;
  "homework_id": string;
  "name": string;
  "bank_name": string | null;
  "assignable": boolean;
  "assignment_block_reason": string | null;
  "question_text": string;
  "description": string | null;
  "answer": string | null;
  "question_type": string;
  "kind": string;
  "points": number;
  "is_final": boolean;
  "media": JsonValue;
  "status": string;
  "sort_order": number;
  "created_at": string;
  "updated_at": string;
}
export interface HomeworkUpdateQuestionPatchResponse extends ApiEnvelope<HomeworkUpdateQuestionPatchResponseData> {
}

/** Backend query type: Filters. */
export interface HomeworkIndexGetApiV1HomeworksReviewsQuery extends QueryParams {
  "mode"?: string | null;
  "classroom_id"?: string | null;
  "search"?: string | null;
  "lane"?: string | null;
  "overdue"?: boolean | null;
  "page"?: number | null;
  "size"?: number | null;
}
/** Backend response type: raw-response. */
export type HomeworkIndexGetApiV1HomeworksReviewsResponse = Awaited<ReturnType<import("./teaching.js").TeachingApi["reviews"]>>["data"];

/** Backend response type: raw-response. */
export type HomeworkShowGetApiV1HomeworksReviewsIdResponse = Awaited<ReturnType<import("./teaching.js").TeachingApi["review"]>>["data"];

/** Backend request type: Value. */
export type HomeworkUpdatePatchApiV1HomeworksReviewsIdInput = JsonValue;
/** Backend response type: raw-response. */
export type HomeworkUpdatePatchApiV1HomeworksReviewsIdResponse = Awaited<ReturnType<import("./teaching.js").TeachingApi["decide"]>>["data"];

/** Backend query type: Filters. */
export interface HomeworkOptionsGetQuery extends QueryParams {
  "classroom_id"?: string | null;
  "selected_id"?: string | null;
  "exercise_id"?: string | null;
  "search"?: string | null;
  "roster"?: boolean | null;
  "page"?: number | null;
  "size"?: number | null;
}
/** Backend response type: raw-response. */
export type HomeworkOptionsGetResponse = Awaited<ReturnType<import("./teaching.js").TeachingApi["roster"]>>["data"] | Awaited<ReturnType<import("./teaching.js").TeachingApi["exercises"]>>["data"] | Awaited<ReturnType<import("./teaching.js").TeachingApi["classrooms"]>>["data"];

/** Backend request type: TransferUserDataInput. */
export type TransferTransferUserDataPostInput = import("./types.js").TransferUserDataInput;
/** Backend response type: TransferUserDataResponse. */
export type TransferTransferUserDataPostResponse = import("./types.js").TransferUserDataResponse;

/** Backend response type: infera_flow_sdk::FlowIntegrationResponse. */
export type IntegrationFlowIntegrationShowGetResponseData = import("./wire.types.js").LmsFlowIntegration;
export type IntegrationFlowIntegrationShowGetResponse = ApiEnvelope<import("./wire.types.js").LmsFlowIntegration>;

/** Backend request type: LegacyIdBatch. */
export interface IntegrationResolveLegacyIdsPostInput extends JsonObject {
  "courses"?: number[];
  "classrooms"?: number[];
}
/** Backend response type: Value. */
export type IntegrationResolveLegacyIdsPostResponseData = import("./wire.types.js").LmsLegacyResolution;
export type IntegrationResolveLegacyIdsPostResponse = ApiEnvelope<import("./wire.types.js").LmsLegacyResolution>;

/** Backend request type: RelationshipRequest. */
export interface NotificationsRelationshipPostInput extends JsonObject {
  "first_user_id": string;
  "second_user_id": string;
}
/** Backend response type: RelationshipResponse. */
export interface NotificationsRelationshipPostResponseData extends JsonObject {
  "allowed": boolean;
}
export interface NotificationsRelationshipPostResponse extends ApiEnvelope<NotificationsRelationshipPostResponseData> {
}

/** Backend response type: Value. */
export type InteractiveCatalogGetResponse = import("./interactive.js").LearningEnvelope<import("./interactive.js").LearningCatalogItem[]>;

/** Backend response type: Vec<Value>. */
export type InteractiveMyCertificatesGetResponse = import("./contracts.types.js").LearningCertificatesResponse;

/** Backend response type: Value. */
export type InteractiveClaimCertificatePostResponse = import("./contracts.types.js").LearningCertificateClaimResponse;

/** Backend response type: Vec<DefinitionRecord>. */
export type InteractiveDefinitionsGetResponse = import("./interactive.js").LearningEnvelope<import("./interactive.js").LearningDefinitionRecord[]>;

/** Backend response type: DefinitionRecord. */
export type InteractiveDefinitionGetResponse = import("./interactive.js").LearningEnvelope<import("./interactive.js").LearningDefinitionRecord>;

/** Backend response type: DefinitionRecord. */
export type InteractivePublishPostResponse = import("./interactive.js").LearningEnvelope<import("./interactive.js").LearningDefinitionRecord>;

/** Backend response type: DefinitionRecord. */
export type InteractiveLessonGetResponse = import("./interactive.js").LearningEnvelope<import("./interactive.js").LearningDefinitionRecord>;

/** Backend request type: SaveDefinition. */
export type InteractiveSaveDefinitionPostInput = import("./interactive.js").SaveLearningDefinitionInput;
/** Backend response type: DefinitionRecord. */
export type InteractiveSaveDefinitionPostResponse = import("./interactive.js").LearningEnvelope<import("./interactive.js").LearningDefinitionRecord>;

/** Backend request type: StartRun. */
export type InteractiveStartPostInput = import("./interactive.js").StartLearningInput;
/** Backend response type: RunResponse. */
export type InteractiveStartPostResponse = import("./interactive.js").LearningEnvelope<import("./interactive.js").LearningRun>;

/** Backend response type: Vec<RunState>. */
export type InteractiveRunsGetResponse = import("./interactive.js").LearningEnvelope<import("./interactive.js").LearningState[]>;

/** Backend response type: RunResponse. */
export type InteractiveRunGetResponse = import("./interactive.js").LearningEnvelope<import("./interactive.js").LearningRun>;

/** Backend request type: AttemptInput. */
export type InteractiveSubmitPostInput = import("./interactive.js").LearningAttemptInput;
/** Backend response type: AttemptResponse. */
export type InteractiveSubmitPostResponse = import("./interactive.js").LearningEnvelope<import("./interactive.js").LearningAttempt>;

/** Backend request type: DraftInput. */
export type InteractiveDraftPutInput = import("./interactive.js").LearningDraftInput;
/** Backend response type: RunResponse. */
export type InteractiveDraftPutResponse = import("./interactive.js").LearningEnvelope<import("./interactive.js").LearningRun>;

/** Backend request type: HintInput. */
export type InteractiveHintPostInput = import("./interactive.js").LearningHintInput;
/** Backend response type: HintResponse. */
export type InteractiveHintPostResponse = import("./interactive.js").LearningEnvelope<import("./interactive.js").LearningHint>;

/** Backend response type: Value. */
export type InteractiveTeacherContextGetResponse = import("./interactive.js").LearningEnvelope<import("./interactive.js").LearningTeacherContext>;

/** Backend request type: multipart/form-data. */
export type MediaUploadImagePostInput = FormData;
/** Backend response type: UploadResponse. */
export interface MediaUploadImagePostResponseData extends JsonObject {
  "url": string;
  "key": string;
}
export interface MediaUploadImagePostResponse extends ApiEnvelope<MediaUploadImagePostResponseData> {
}

/** Backend response type: raw-response. */
export type MediaDownloadImageGetResponse = ArrayBuffer | Uint8Array;

/** Backend query type: RulesQuery. */
export type ModIndexGetQuery = import("./notification-settings.js").NotificationRuleQuery;
/** Backend response type: Vec<NotificationRule>. */
export type ModIndexGetResponse = import("./notification-settings.js").LmsNotificationResponse<import("./notification-settings.js").StudentNotificationRule[]>;

/** Backend request type: UpdateRule. */
export type ModUpdatePutInput = import("./notification-settings.js").UpdateNotificationRule;
/** Backend response type: NotificationRule. */
export type ModUpdatePutResponse = import("./notification-settings.js").LmsNotificationResponse<import("./notification-settings.js").StudentNotificationRule>;

/** Backend response type: RulePreview. */
export type ModPreviewPostResponse = import("./notification-settings.js").LmsNotificationResponse<import("./notification-settings.js").NotificationRulePreview>;

/** Backend query type: ProfileSearchQuery. */
export interface ProfileRoutesIndexGetQuery extends QueryParams {
  "page"?: number;
  "per_page"?: number;
  "filter[search]"?: string | null;
}
/** Backend response type: PagedResult<ProfileSummary>. */
export interface ProfileRoutesIndexGetResponseItem extends JsonObject {
  "user_id": string;
  "short_id"?: string | null;
  "first_name": JsonValue | null;
  "last_name": JsonValue | null;
  "email": string | null;
  "national_code": string | null;
  "phone": string | null;
  "gender": string | null;
}
export interface ProfileRoutesIndexGetResponsePageMeta extends JsonObject {
  "page": number;
  "page_size": number;
  "total_items": number;
  "total_pages": number;
}
export interface ProfileRoutesIndexGetResponseData extends JsonObject {
  "data": ProfileRoutesIndexGetResponseItem[];
  "meta": ProfileRoutesIndexGetResponsePageMeta;
}
export interface ProfileRoutesIndexGetResponse extends ApiEnvelope<ProfileRoutesIndexGetResponseData> {
}

/** Backend response type: Option<ProfileSummary>. */
export type ProfileRoutesShowGetResponseData = import("./wire.types.js").LmsProfileSummary | null;
export type ProfileRoutesShowGetResponse = ApiEnvelope<import("./wire.types.js").LmsProfileSummary | null>;

/** Backend response type: PublicBranding. */
export type BrandingPublicShowGetResponseData = import("./branding.types.js").LmsPublicBranding;
export type BrandingPublicShowGetResponse = import("@faiber/sdk-core").ApiEnvelope<import("./branding.types.js").LmsPublicBranding>;

/** Backend response type: raw-response. */
export type BrandingAssetGetResponse = ArrayBuffer | Uint8Array;

/** Backend response type: models::PublicCertificateResponse. */
export type CertificateVerifyCertificateGetResponse = import("./types.js").PublicCertificateResponse;

/** Backend response type: raw-response. */
export type CertificateRenderCertificateImageGetResponse = import("./types.js").CertificateSvgResponse;

/** Backend response type: raw-response. */
export type ReportOverviewGetResponse = Awaited<ReturnType<import("./index.js").LmsApi["activity"]>>["data"];

/** Backend response type: raw-response. */
export type ReportClassroomsGetApiV1ReportsActivityClassroomsResponse = Awaited<ReturnType<import("./index.js").LmsApi["activityClassrooms"]>>["data"];

/** Backend query type: models::AssignedStudentsQuery. */
export interface ReportAssignedChatContactsGetQuery extends QueryParams {
  "page[number]"?: number | null;
  "page[size]"?: number | null;
  "search"?: string | null;
}
/** Backend response type: crate::models::PagedResult<models::AssignedChatContact>. */
export interface ReportAssignedChatContactsGetResponseItem extends JsonObject {
  "user_id": string;
  "short_id"?: string | null;
  "first_name": JsonValue | null;
  "last_name": JsonValue | null;
  "email": string | null;
  "national_code": string | null;
  "phone": string | null;
  "gender": string | null;
  "contact_role": string;
}
export interface ReportAssignedChatContactsGetResponsePageMeta extends JsonObject {
  "page": number;
  "page_size": number;
  "total_items": number;
  "total_pages": number;
}
export interface ReportAssignedChatContactsGetResponseData extends JsonObject {
  "data": ReportAssignedChatContactsGetResponseItem[];
  "meta": ReportAssignedChatContactsGetResponsePageMeta;
}
export interface ReportAssignedChatContactsGetResponse extends ApiEnvelope<ReportAssignedChatContactsGetResponseData> {
}

/** Backend query type: models::AssignedStudentsQuery. */
export interface ReportAssignedStudentsGetQuery extends QueryParams {
  "page[number]"?: number | null;
  "page[size]"?: number | null;
  "search"?: string | null;
}
/** Backend response type: crate::models::PagedResult<crate::profile::ProfileSummary>. */
export interface ReportAssignedStudentsGetResponseItem extends JsonObject {
  "user_id": string;
  "short_id"?: string | null;
  "first_name": JsonValue | null;
  "last_name": JsonValue | null;
  "email": string | null;
  "national_code": string | null;
  "phone": string | null;
  "gender": string | null;
}
export interface ReportAssignedStudentsGetResponsePageMeta extends JsonObject {
  "page": number;
  "page_size": number;
  "total_items": number;
  "total_pages": number;
}
export interface ReportAssignedStudentsGetResponseData extends JsonObject {
  "data": ReportAssignedStudentsGetResponseItem[];
  "meta": ReportAssignedStudentsGetResponsePageMeta;
}
export interface ReportAssignedStudentsGetResponse extends ApiEnvelope<ReportAssignedStudentsGetResponseData> {
}

/** Backend query type: models::ReportQuery. */
export interface ReportClassroomsGetQuery extends QueryParams {
  "from"?: string | null;
  "to"?: string | null;
  "status"?: string | null;
}
/** Backend response type: Vec<models::ClassroomReport>. */
export interface ReportClassroomsGetResponseItemTeacherProfile extends JsonObject {
  "user_id": string;
  "short_id"?: string | null;
  "first_name": JsonValue | null;
  "last_name": JsonValue | null;
  "email": string | null;
  "national_code": string | null;
  "phone": string | null;
  "gender": string | null;
}
export interface ReportClassroomsGetResponseItemConsultantProfile extends JsonObject {
  "user_id": string;
  "short_id"?: string | null;
  "first_name": JsonValue | null;
  "last_name": JsonValue | null;
  "email": string | null;
  "national_code": string | null;
  "phone": string | null;
  "gender": string | null;
}
export interface ReportClassroomsGetResponseItem extends JsonObject {
  "classroom_id": string;
  "course_id": string;
  "name": string;
  "status": string;
  "teacher_user_id": string | null;
  "teacher_profile": ReportClassroomsGetResponseItemTeacherProfile | null;
  "consultant_user_id": string | null;
  "consultant_profile": ReportClassroomsGetResponseItemConsultantProfile | null;
  "student_count": number;
  "session_count": number;
  "completed_session_count": number;
  "attendance_count": number;
  "absence_count": number;
  "attendance_rate": number;
}
export interface ReportClassroomsGetResponse extends ApiEnvelope<ReportClassroomsGetResponseItem[]> {
}

/** Backend query type: models::ReportQuery. */
export interface ReportConsultantsGetQuery extends QueryParams {
  "from"?: string | null;
  "to"?: string | null;
  "status"?: string | null;
}
/** Backend response type: Vec<models::ConsultantReport>. */
export interface ReportConsultantsGetResponseItemConsultantProfile extends JsonObject {
  "user_id": string;
  "short_id"?: string | null;
  "first_name": JsonValue | null;
  "last_name": JsonValue | null;
  "email": string | null;
  "national_code": string | null;
  "phone": string | null;
  "gender": string | null;
}
export interface ReportConsultantsGetResponseItem extends JsonObject {
  "consultant_user_id": string;
  "consultant_profile": ReportConsultantsGetResponseItemConsultantProfile | null;
  "classroom_count": number;
  "active_classroom_count": number;
  "student_count": number;
  "session_count": number;
  "completed_session_count": number;
  "attendance_count": number;
  "absence_count": number;
  "attendance_rate": number;
}
export interface ReportConsultantsGetResponse extends ApiEnvelope<ReportConsultantsGetResponseItem[]> {
}

/** Backend query type: models::ReportQuery. */
export interface ReportCoursesGetQuery extends QueryParams {
  "from"?: string | null;
  "to"?: string | null;
  "status"?: string | null;
}
/** Backend response type: Vec<models::CourseReport>. */
export type ReportCoursesGetResponseData = import("./wire.types.js").LmsCourseReport[];
export type ReportCoursesGetResponse = ApiEnvelope<import("./wire.types.js").LmsCourseReport[]>;

/** Backend response type: Vec<models::AssignedChatContact>. */
export interface ReportCurrentStaffContactsGetResponseItem extends JsonObject {
  "user_id": string;
  "short_id"?: string | null;
  "first_name": JsonValue | null;
  "last_name": JsonValue | null;
  "email": string | null;
  "national_code": string | null;
  "phone": string | null;
  "gender": string | null;
  "contact_role": string;
}
export interface ReportCurrentStaffContactsGetResponse extends ApiEnvelope<ReportCurrentStaffContactsGetResponseItem[]> {
}

/** Backend response type: Vec<crate::profile::ProfileSummary>. */
export interface ReportMyStudentsGetResponseItem extends JsonObject {
  "user_id": string;
  "short_id"?: string | null;
  "first_name": JsonValue | null;
  "last_name": JsonValue | null;
  "email": string | null;
  "national_code": string | null;
  "phone": string | null;
  "gender": string | null;
}
export interface ReportMyStudentsGetResponse extends ApiEnvelope<ReportMyStudentsGetResponseItem[]> {
}

/** Backend response type: raw-response. */
export type ReportReportGetResponse = Awaited<ReturnType<import("./index.js").LmsApi["participation"]>>["data"];

/** Backend query type: models::StudentSummaryQuery. */
export interface ReportStudentSummaryGetQuery extends QueryParams {
  "from"?: string | null;
  "to"?: string | null;
  "status"?: string | null;
  "student_user_id"?: string | null;
}
/** Backend response type: models::StudentReport. */
export type ReportStudentSummaryGetResponseData = import("./wire.types.js").LmsStudentReport;
export type ReportStudentSummaryGetResponse = ApiEnvelope<import("./wire.types.js").LmsStudentReport>;

/** Backend query type: models::ReportQuery. */
export interface ReportStudentsGetQuery extends QueryParams {
  "from"?: string | null;
  "to"?: string | null;
  "status"?: string | null;
}
/** Backend response type: Vec<models::StudentReport>. */
export type ReportStudentsGetResponseData = import("./wire.types.js").LmsStudentReport[];
export type ReportStudentsGetResponse = ApiEnvelope<import("./wire.types.js").LmsStudentReport[]>;

/** Backend query type: models::ReportQuery. */
export interface ReportTeachersGetQuery extends QueryParams {
  "from"?: string | null;
  "to"?: string | null;
  "status"?: string | null;
}
/** Backend response type: Vec<models::TeacherReport>. */
export interface ReportTeachersGetResponseItemTeacherProfile extends JsonObject {
  "user_id": string;
  "short_id"?: string | null;
  "first_name": JsonValue | null;
  "last_name": JsonValue | null;
  "email": string | null;
  "national_code": string | null;
  "phone": string | null;
  "gender": string | null;
}
export interface ReportTeachersGetResponseItem extends JsonObject {
  "teacher_user_id": string;
  "teacher_profile": ReportTeachersGetResponseItemTeacherProfile | null;
  "classroom_count": number;
  "active_classroom_count": number;
  "student_count": number;
  "session_count": number;
  "completed_session_count": number;
  "attendance_count": number;
  "absence_count": number;
  "attendance_rate": number;
}
export interface ReportTeachersGetResponse extends ApiEnvelope<ReportTeachersGetResponseItem[]> {
}

/** Backend query type: LicenceQuery. */
export interface ServiceCheckLicenceGetQuery extends QueryParams {
  "user_id": string;
  "content_id": string;
}
/** Backend response type: LicenceResponse. */
export interface ServiceCheckLicenceGetResponseData extends JsonObject {
  "allowed": boolean;
}
export interface ServiceCheckLicenceGetResponse extends ApiEnvelope<ServiceCheckLicenceGetResponseData> {
}

/** Backend response type: HealthResponse. */
export type RouterStatusRouteGetResponse = import("@faiber/sdk-core").ServiceHealthResponse;

/** Backend response type: HealthResponse. */
export type RouterUpGetResponse = import("@faiber/sdk-core").ServiceHealthResponse;
