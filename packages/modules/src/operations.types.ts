import type { ApiEnvelope, BackendJson, JsonObject, JsonValue, QueryParams, QueryValue } from "@faiber/sdk-core";

/** Generated route contracts. Dynamic payload members remain JSON-safe and are documented with their Rust source type. */
/** Backend response type: HealthResponse. */
export type RouterStatusRouteGetResponse = import("@faiber/sdk-core").ServiceHealthResponse;

/** Backend response type: api. */
export type RouterBeautifiedOpenapiGetResponse = import("@faiber/sdk-core").ServiceOpenApiDocument;

/** Backend response type: utoipa::openapi::OpenApi. */
export type RouterOpenapiJsonGetResponse = import("@faiber/sdk-core").ServiceOpenApiDocument;

/** Backend response type: Vec<models::AccessResponseDTO>. */
export type AccessListOnTargetGetResponseItemAccessLevel = "Maintainer" | "Editor" | "Viewer";
export interface AccessListOnTargetGetResponseItem extends JsonObject {
  "id": string;
  "user_id": string;
  "granted_by_user_id": string;
  "target_id": string;
  "access_level": AccessListOnTargetGetResponseItemAccessLevel;
  "created_at": string;
}
export interface AccessListOnTargetGetResponse extends ApiEnvelope<AccessListOnTargetGetResponseItem[]> {
}

/** Backend request type: models::AccessGrantRequest. */
export type AccessGrantOnTargetPostInputAccessLevel = "Maintainer" | "Editor" | "Viewer";
export interface AccessGrantOnTargetPostInput extends JsonObject {
  "user_id": string;
  "access_level": AccessGrantOnTargetPostInputAccessLevel;
}
/** Backend response type: models::AccessResponseDTO. */
export type AccessGrantOnTargetPostResponseDataAccessLevel = "Maintainer" | "Editor" | "Viewer";
export interface AccessGrantOnTargetPostResponseData extends JsonObject {
  "id": string;
  "user_id": string;
  "granted_by_user_id": string;
  "target_id": string;
  "access_level": AccessGrantOnTargetPostResponseDataAccessLevel;
  "created_at": string;
}
export interface AccessGrantOnTargetPostResponse extends ApiEnvelope<AccessGrantOnTargetPostResponseData> {
}

/** Backend response type: EmptyAPIResponse. */
export interface AccessRevokeOnTargetDeleteResponseData extends JsonObject {
  "status": string;
  "message": string;
}
export type AccessRevokeOnTargetDeleteResponse = AccessRevokeOnTargetDeleteResponseData;

/** Backend request type: models::AccessUpdateRequest. */
export type AccessUpdateOnTargetPutInputAccessLevel = "Maintainer" | "Editor" | "Viewer";
export interface AccessUpdateOnTargetPutInput extends JsonObject {
  "access_level": AccessUpdateOnTargetPutInputAccessLevel;
}
/** Backend response type: models::AccessResponseDTO. */
export type AccessUpdateOnTargetPutResponseDataAccessLevel = "Maintainer" | "Editor" | "Viewer";
export interface AccessUpdateOnTargetPutResponseData extends JsonObject {
  "id": string;
  "user_id": string;
  "granted_by_user_id": string;
  "target_id": string;
  "access_level": AccessUpdateOnTargetPutResponseDataAccessLevel;
  "created_at": string;
}
export interface AccessUpdateOnTargetPutResponse extends ApiEnvelope<AccessUpdateOnTargetPutResponseData> {
}

/** Backend response type: Vec<models::AuditLogResponseDTO>. */
export interface AuditLogListOnTargetGetResponseItem extends JsonObject {
  "id": string;
  "user_id": string;
  "action": string;
  "target_id": string | null;
  "metadata": JsonValue | null;
  "created_at": string;
}
export interface AuditLogListOnTargetGetResponse extends ApiEnvelope<AuditLogListOnTargetGetResponseItem[]> {
}

/** Backend response type: SessionResponse. */
export interface SessionGetSelfGetResponseData extends JsonObject {
  "user_id": string;
  "roles": string[];
  "permissions": string[];
}
export interface SessionGetSelfGetResponse extends ApiEnvelope<SessionGetSelfGetResponseData> {
}

/** Backend query type: PaginationQuery. */
export interface AuthorListAuthorsGetQuery extends QueryParams {
  "page_number"?: number | null;
  "page_size"?: number | null;
}
/** Backend response type: models::AuthorListResponse. */
export interface AuthorListAuthorsGetResponseDataAuthors extends JsonObject {
  "id": string;
  "user_id": string;
  "name": string;
  "bio": string | null;
  "avatar_url": string | null;
  "social_links": JsonValue | null;
  "website": string | null;
  "created_at": string;
  "updated_at": string;
}
export interface AuthorListAuthorsGetResponseData extends JsonObject {
  "authors": AuthorListAuthorsGetResponseDataAuthors[];
  "page_number": number;
  "page_size": number;
  "total_items": number;
}
export interface AuthorListAuthorsGetResponse extends ApiEnvelope<AuthorListAuthorsGetResponseData> {
}

/** Backend request type: models::AuthorCreateRequest. */
export interface AuthorCreateAuthorPostInput extends JsonObject {
  "user_id": string;
  "name": string;
  "bio"?: string | null;
  "avatar_url"?: string | null;
  "social_links"?: JsonValue | null;
  "website"?: string | null;
}
/** Backend response type: models::AuthorResponseDTO. */
export interface AuthorCreateAuthorPostResponseData extends JsonObject {
  "id": string;
  "user_id": string;
  "name": string;
  "bio": string | null;
  "avatar_url": string | null;
  "social_links": JsonValue | null;
  "website": string | null;
  "created_at": string;
  "updated_at": string;
}
export interface AuthorCreateAuthorPostResponse extends ApiEnvelope<AuthorCreateAuthorPostResponseData> {
}

/** Backend response type: EmptyAPIResponse. */
export interface AuthorDeleteAuthorDeleteResponseData extends JsonObject {
  "status": string;
  "message": string;
}
export type AuthorDeleteAuthorDeleteResponse = AuthorDeleteAuthorDeleteResponseData;

/** Backend response type: models::AuthorResponseDTO. */
export interface AuthorShowAuthorGetResponseData extends JsonObject {
  "id": string;
  "user_id": string;
  "name": string;
  "bio": string | null;
  "avatar_url": string | null;
  "social_links": JsonValue | null;
  "website": string | null;
  "created_at": string;
  "updated_at": string;
}
export interface AuthorShowAuthorGetResponse extends ApiEnvelope<AuthorShowAuthorGetResponseData> {
}

/** Backend request type: models::AuthorUpdateRequest. */
export interface AuthorUpdateAuthorPatchInput extends JsonObject {
  "name"?: string | null;
  "bio"?: string | null;
  "avatar_url"?: string | null;
  "social_links"?: JsonValue | null;
  "website"?: string | null;
}
/** Backend response type: models::AuthorResponseDTO. */
export interface AuthorUpdateAuthorPatchResponseData extends JsonObject {
  "id": string;
  "user_id": string;
  "name": string;
  "bio": string | null;
  "avatar_url": string | null;
  "social_links": JsonValue | null;
  "website": string | null;
  "created_at": string;
  "updated_at": string;
}
export interface AuthorUpdateAuthorPatchResponse extends ApiEnvelope<AuthorUpdateAuthorPatchResponseData> {
}

/** Backend request type: models::AuthorUpdateRequest. */
export interface AuthorUpdateAuthorPutInput extends JsonObject {
  "name"?: string | null;
  "bio"?: string | null;
  "avatar_url"?: string | null;
  "social_links"?: JsonValue | null;
  "website"?: string | null;
}
/** Backend response type: models::AuthorResponseDTO. */
export interface AuthorUpdateAuthorPutResponseData extends JsonObject {
  "id": string;
  "user_id": string;
  "name": string;
  "bio": string | null;
  "avatar_url": string | null;
  "social_links": JsonValue | null;
  "website": string | null;
  "created_at": string;
  "updated_at": string;
}
export interface AuthorUpdateAuthorPutResponse extends ApiEnvelope<AuthorUpdateAuthorPutResponseData> {
}

/** Backend query type: PaginationQuery. */
export interface BlogListPostsGetQuery extends QueryParams {
  "page_number"?: number | null;
  "page_size"?: number | null;
}
/** Backend response type: models::PostListResponse. */
export interface BlogListPostsGetResponseDataPosts extends JsonObject {
  "id": string;
  "title": string;
  "description": string | null;
  "content": string | null;
  "image_url": string | null;
  "author_id": string | null;
  "status": number;
  "created_at": string;
  "updated_at": string;
}
export interface BlogListPostsGetResponseData extends JsonObject {
  "posts": BlogListPostsGetResponseDataPosts[];
  "page_number": number;
  "page_size": number;
  "total_items": number;
}
export interface BlogListPostsGetResponse extends ApiEnvelope<BlogListPostsGetResponseData> {
}

/** Backend request type: models::PostCreateRequest. */
export interface BlogCreatePostPostInput extends JsonObject {
  "title": string;
  "description"?: string | null;
  "content"?: string | null;
  "image_url"?: string | null;
  "author_id"?: string | null;
  "status"?: number | null;
}
/** Backend response type: models::PostResponseDTO. */
export interface BlogCreatePostPostResponseData extends JsonObject {
  "id": string;
  "title": string;
  "description": string | null;
  "content": string | null;
  "image_url": string | null;
  "author_id": string | null;
  "status": number;
  "created_at": string;
  "updated_at": string;
}
export interface BlogCreatePostPostResponse extends ApiEnvelope<BlogCreatePostPostResponseData> {
}

/** Backend response type: EmptyAPIResponse. */
export interface BlogDeletePostDeleteResponseData extends JsonObject {
  "status": string;
  "message": string;
}
export type BlogDeletePostDeleteResponse = BlogDeletePostDeleteResponseData;

/** Backend response type: models::PostResponseDTO. */
export interface BlogShowPostGetResponseData extends JsonObject {
  "id": string;
  "title": string;
  "description": string | null;
  "content": string | null;
  "image_url": string | null;
  "author_id": string | null;
  "status": number;
  "created_at": string;
  "updated_at": string;
}
export interface BlogShowPostGetResponse extends ApiEnvelope<BlogShowPostGetResponseData> {
}

/** Backend request type: models::PostUpdateRequest. */
export interface BlogUpdatePostPatchInput extends JsonObject {
  "title"?: string | null;
  "description"?: string | null;
  "content"?: string | null;
  "image_url"?: string | null;
  "author_id"?: string | null;
  "status"?: number | null;
}
/** Backend response type: models::PostResponseDTO. */
export interface BlogUpdatePostPatchResponseData extends JsonObject {
  "id": string;
  "title": string;
  "description": string | null;
  "content": string | null;
  "image_url": string | null;
  "author_id": string | null;
  "status": number;
  "created_at": string;
  "updated_at": string;
}
export interface BlogUpdatePostPatchResponse extends ApiEnvelope<BlogUpdatePostPatchResponseData> {
}

/** Backend request type: models::PostUpdateRequest. */
export interface BlogUpdatePostPutInput extends JsonObject {
  "title"?: string | null;
  "description"?: string | null;
  "content"?: string | null;
  "image_url"?: string | null;
  "author_id"?: string | null;
  "status"?: number | null;
}
/** Backend response type: models::PostResponseDTO. */
export interface BlogUpdatePostPutResponseData extends JsonObject {
  "id": string;
  "title": string;
  "description": string | null;
  "content": string | null;
  "image_url": string | null;
  "author_id": string | null;
  "status": number;
  "created_at": string;
  "updated_at": string;
}
export interface BlogUpdatePostPutResponse extends ApiEnvelope<BlogUpdatePostPutResponseData> {
}

/** Backend query type: PreviewQuery. */
export interface RouterEmallsPreviewGetQuery extends QueryParams {
  "page"?: number | null;
}
/** Backend response type: EmallsPreview. */
export type RouterEmallsPreviewGetResponse = Awaited<ReturnType<import("./index.js").ModulesApi["emallsCatalogPreview"]>>["data"];

/** Backend response type: no-content. */
export type CatalogExportDisconnectDeleteResponse = void;

/** Backend response type: Value. */
export type CatalogExportStatusGetResponse = {status:string;shop_domain:string;can_configure:boolean;connection_id?:string;approve_url?:string|null;checked_at?:string;last_webhook_accepted_at?:string|null};

/** Backend response type: Connection. */
export interface CatalogExportConnectPostResponseData extends JsonObject {
  "connection_id": string;
  "shop_domain": string;
  "status": string;
  "approve_url": string | null;
}
export type CatalogExportConnectPostResponse = CatalogExportConnectPostResponseData;

/** Backend response type: Connection. */
export interface CatalogExportRefreshPostResponseData extends JsonObject {
  "connection_id": string;
  "shop_domain": string;
  "status": string;
  "approve_url": string | null;
}
export type CatalogExportRefreshPostResponse = CatalogExportRefreshPostResponseData;

/** Backend query type: HostedListQuery. */
export interface CategoryListCategoriesGetQuery extends QueryParams {
  "page_number"?: number | null;
  "page_size"?: number | null;
  "search"?: string;
}
/** Backend response type: models::CategoryListResponse. */
export interface CategoryListCategoriesGetResponseDataCategories extends JsonObject {
  "id": string;
  "parent_id": string | null;
  "name": string | null;
  "description": string | null;
  "image_url": string | null;
  "scope": string;
  "status": number;
  "requires_confirmation": boolean;
  "created_at": string;
  "updated_at": string;
}
export interface CategoryListCategoriesGetResponseData extends JsonObject {
  "search": string | null;
  "categories": CategoryListCategoriesGetResponseDataCategories[];
  "page_number": number;
  "page_size": number;
  "total_items": number;
}
export interface CategoryListCategoriesGetResponse extends ApiEnvelope<CategoryListCategoriesGetResponseData> {
}

/** Backend request type: models::CategoryCreateRequest. */
export interface CategoryCreateCategoryPostInput extends JsonObject {
  "parent_id"?: string | null;
  "name"?: string | null;
  "description"?: string | null;
  "image_url"?: string | null;
  "scope"?: string | null;
  "status"?: number | null;
  "requires_confirmation"?: boolean | null;
}
/** Backend response type: models::CategoryResponseDTO. */
export interface CategoryCreateCategoryPostResponseData extends JsonObject {
  "id": string;
  "parent_id": string | null;
  "name": string | null;
  "description": string | null;
  "image_url": string | null;
  "scope": string;
  "status": number;
  "requires_confirmation": boolean;
  "created_at": string;
  "updated_at": string;
}
export interface CategoryCreateCategoryPostResponse extends ApiEnvelope<CategoryCreateCategoryPostResponseData> {
}

/** Backend query type: models::CategoryDetachQuery. */
export interface CategoryDetachFromTargetDeleteQuery extends QueryParams {
  "junction_id": string;
}
/** Backend response type: EmptyAPIResponse. */
export interface CategoryDetachFromTargetDeleteResponseData extends JsonObject {
  "status": string;
  "message": string;
}
export type CategoryDetachFromTargetDeleteResponse = CategoryDetachFromTargetDeleteResponseData;

/** Backend response type: Vec<models::CategoryAttachmentDTO>. */
export interface CategoryListOnTargetGetResponseItem extends JsonObject {
  "id": string;
  "category_id": string;
  "target_id": string;
  "sort_order": number;
  "created_at": string;
}
export interface CategoryListOnTargetGetResponse extends ApiEnvelope<CategoryListOnTargetGetResponseItem[]> {
}

/** Backend request type: models::CategoryAttachRequest. */
export interface CategoryAttachToTargetPostInput extends JsonObject {
  "category_id": string;
  "sort_order"?: number | null;
}
/** Backend response type: models::CategoryAttachmentDTO. */
export interface CategoryAttachToTargetPostResponseData extends JsonObject {
  "id": string;
  "category_id": string;
  "target_id": string;
  "sort_order": number;
  "created_at": string;
}
export interface CategoryAttachToTargetPostResponse extends ApiEnvelope<CategoryAttachToTargetPostResponseData> {
}

/** Backend response type: EmptyAPIResponse. */
export interface CategoryDeleteCategoryDeleteResponseData extends JsonObject {
  "status": string;
  "message": string;
}
export type CategoryDeleteCategoryDeleteResponse = CategoryDeleteCategoryDeleteResponseData;

/** Backend response type: models::CategoryResponseDTO. */
export interface CategoryShowCategoryGetResponseData extends JsonObject {
  "id": string;
  "parent_id": string | null;
  "name": string | null;
  "description": string | null;
  "image_url": string | null;
  "scope": string;
  "status": number;
  "requires_confirmation": boolean;
  "created_at": string;
  "updated_at": string;
}
export interface CategoryShowCategoryGetResponse extends ApiEnvelope<CategoryShowCategoryGetResponseData> {
}

/** Backend request type: models::CategoryUpdateRequest. */
export interface CategoryUpdateCategoryPatchInput extends JsonObject {
  "parent_id"?: string | null;
  "name"?: string | null;
  "description"?: string | null;
  "image_url"?: string | null;
  "scope"?: string | null;
  "status"?: number | null;
  "requires_confirmation"?: boolean | null;
}
/** Backend response type: models::CategoryResponseDTO. */
export interface CategoryUpdateCategoryPatchResponseData extends JsonObject {
  "id": string;
  "parent_id": string | null;
  "name": string | null;
  "description": string | null;
  "image_url": string | null;
  "scope": string;
  "status": number;
  "requires_confirmation": boolean;
  "created_at": string;
  "updated_at": string;
}
export interface CategoryUpdateCategoryPatchResponse extends ApiEnvelope<CategoryUpdateCategoryPatchResponseData> {
}

/** Backend request type: models::CategoryUpdateRequest. */
export interface CategoryUpdateCategoryPutInput extends JsonObject {
  "parent_id"?: string | null;
  "name"?: string | null;
  "description"?: string | null;
  "image_url"?: string | null;
  "scope"?: string | null;
  "status"?: number | null;
  "requires_confirmation"?: boolean | null;
}
/** Backend response type: models::CategoryResponseDTO. */
export interface CategoryUpdateCategoryPutResponseData extends JsonObject {
  "id": string;
  "parent_id": string | null;
  "name": string | null;
  "description": string | null;
  "image_url": string | null;
  "scope": string;
  "status": number;
  "requires_confirmation": boolean;
  "created_at": string;
  "updated_at": string;
}
export interface CategoryUpdateCategoryPutResponse extends ApiEnvelope<CategoryUpdateCategoryPutResponseData> {
}

/** Backend query type: PaginationQuery. */
export interface CommentListCommentsGetQuery extends QueryParams {
  "page_number"?: number | null;
  "page_size"?: number | null;
}
/** Backend response type: models::CommentListResponse. */
export interface CommentListCommentsGetResponseDataComments extends JsonObject {
  "id": string;
  "user_id": string;
  "author_id": string | null;
  "parent_id": string | null;
  "content": string;
  "status": number;
  "created_at": string;
  "updated_at": string;
}
export interface CommentListCommentsGetResponseData extends JsonObject {
  "comments": CommentListCommentsGetResponseDataComments[];
  "page_number": number;
  "page_size": number;
  "total_items": number;
}
export interface CommentListCommentsGetResponse extends ApiEnvelope<CommentListCommentsGetResponseData> {
}

/** Backend request type: models::CommentCreateRequest. */
export interface CommentCreateCommentPostInput extends JsonObject {
  "content": string;
  "parent_id"?: string | null;
  "author_id"?: string | null;
  "status"?: number | null;
}
/** Backend response type: models::CommentResponseDTO. */
export interface CommentCreateCommentPostResponseData extends JsonObject {
  "id": string;
  "user_id": string;
  "author_id": string | null;
  "parent_id": string | null;
  "content": string;
  "status": number;
  "created_at": string;
  "updated_at": string;
}
export interface CommentCreateCommentPostResponse extends ApiEnvelope<CommentCreateCommentPostResponseData> {
}

/** Backend response type: Vec<models::CommentAttachmentDTO>. */
export interface CommentListOnTargetGetResponseItem extends JsonObject {
  "id": string;
  "comment_id": string;
  "target_id": string;
  "sort_order": number;
  "created_at": string;
}
export interface CommentListOnTargetGetResponse extends ApiEnvelope<CommentListOnTargetGetResponseItem[]> {
}

/** Backend request type: models::CommentOnTargetRequest. */
export interface CommentCreateOnTargetPostInput extends JsonObject {
  "content": string;
  "parent_id"?: string | null;
  "author_id"?: string | null;
  "status"?: number | null;
  "sort_order"?: number | null;
}
/** Backend response type: models::CommentAttachmentDTO. */
export interface CommentCreateOnTargetPostResponseData extends JsonObject {
  "id": string;
  "comment_id": string;
  "target_id": string;
  "sort_order": number;
  "created_at": string;
}
export interface CommentCreateOnTargetPostResponse extends ApiEnvelope<CommentCreateOnTargetPostResponseData> {
}

/** Backend response type: EmptyAPIResponse. */
export interface CommentDeleteCommentDeleteResponseData extends JsonObject {
  "status": string;
  "message": string;
}
export type CommentDeleteCommentDeleteResponse = CommentDeleteCommentDeleteResponseData;

/** Backend response type: models::CommentResponseDTO. */
export interface CommentShowCommentGetResponseData extends JsonObject {
  "id": string;
  "user_id": string;
  "author_id": string | null;
  "parent_id": string | null;
  "content": string;
  "status": number;
  "created_at": string;
  "updated_at": string;
}
export interface CommentShowCommentGetResponse extends ApiEnvelope<CommentShowCommentGetResponseData> {
}

/** Backend request type: models::CommentUpdateRequest. */
export interface CommentUpdateCommentPatchInput extends JsonObject {
  "content"?: string | null;
  "status"?: number | null;
}
/** Backend response type: models::CommentResponseDTO. */
export interface CommentUpdateCommentPatchResponseData extends JsonObject {
  "id": string;
  "user_id": string;
  "author_id": string | null;
  "parent_id": string | null;
  "content": string;
  "status": number;
  "created_at": string;
  "updated_at": string;
}
export interface CommentUpdateCommentPatchResponse extends ApiEnvelope<CommentUpdateCommentPatchResponseData> {
}

/** Backend request type: models::CommentUpdateRequest. */
export interface CommentUpdateCommentPutInput extends JsonObject {
  "content"?: string | null;
  "status"?: number | null;
}
/** Backend response type: models::CommentResponseDTO. */
export interface CommentUpdateCommentPutResponseData extends JsonObject {
  "id": string;
  "user_id": string;
  "author_id": string | null;
  "parent_id": string | null;
  "content": string;
  "status": number;
  "created_at": string;
  "updated_at": string;
}
export interface CommentUpdateCommentPutResponse extends ApiEnvelope<CommentUpdateCommentPutResponseData> {
}

/** Backend query type: PaginationQuery. */
export interface ContentListContentsGetQuery extends QueryParams {
  "page_number"?: number | null;
  "page_size"?: number | null;
}
/** Backend response type: models::ContentListResponse. */
export interface ContentListContentsGetResponseDataContents extends JsonObject {
  "id": string;
  "created_by_user_id": string | null;
  "created_by_author_id": string | null;
  "content": string | null;
  "auto_saved_content": string | null;
  "created_at": string;
  "updated_at": string;
}
export interface ContentListContentsGetResponseData extends JsonObject {
  "contents": ContentListContentsGetResponseDataContents[];
  "page_number": number;
  "page_size": number;
  "total_items": number;
}
export interface ContentListContentsGetResponse extends ApiEnvelope<ContentListContentsGetResponseData> {
}

/** Backend request type: models::ContentCreateRequest. */
export interface ContentCreateContentPostInput extends JsonObject {
  "content"?: string | null;
  "created_by_author_id"?: string | null;
}
/** Backend response type: models::ContentResponseDTO. */
export interface ContentCreateContentPostResponseData extends JsonObject {
  "id": string;
  "created_by_user_id": string | null;
  "created_by_author_id": string | null;
  "content": string | null;
  "auto_saved_content": string | null;
  "created_at": string;
  "updated_at": string;
}
export interface ContentCreateContentPostResponse extends ApiEnvelope<ContentCreateContentPostResponseData> {
}

/** Backend query type: models::ContentDetachQuery. */
export interface ContentDetachFromTargetDeleteQuery extends QueryParams {
  "junction_id": string;
}
/** Backend response type: EmptyAPIResponse. */
export interface ContentDetachFromTargetDeleteResponseData extends JsonObject {
  "status": string;
  "message": string;
}
export type ContentDetachFromTargetDeleteResponse = ContentDetachFromTargetDeleteResponseData;

/** Backend response type: Vec<models::ContentAttachmentDTO>. */
export type ContentListOnTargetGetResponseItemContentType = "Primary" | "Secondary" | "Description" | "Complementary" | "Explanation" | "FullDetail";
export interface ContentListOnTargetGetResponseItem extends JsonObject {
  "id": string;
  "content_id": string;
  "target_id": string;
  "content_type": ContentListOnTargetGetResponseItemContentType;
  "sort_order": number;
  "priority": number | null;
  "created_at": string;
}
export interface ContentListOnTargetGetResponse extends ApiEnvelope<ContentListOnTargetGetResponseItem[]> {
}

/** Backend request type: models::ContentAttachRequest. */
export type ContentAttachToTargetPostInputContentType = "Primary" | "Secondary" | "Description" | "Complementary" | "Explanation" | "FullDetail";
export interface ContentAttachToTargetPostInput extends JsonObject {
  "content_id": string;
  "content_type": ContentAttachToTargetPostInputContentType;
  "sort_order"?: number | null;
  "priority"?: number | null;
}
/** Backend response type: models::ContentAttachmentDTO. */
export type ContentAttachToTargetPostResponseDataContentType = "Primary" | "Secondary" | "Description" | "Complementary" | "Explanation" | "FullDetail";
export interface ContentAttachToTargetPostResponseData extends JsonObject {
  "id": string;
  "content_id": string;
  "target_id": string;
  "content_type": ContentAttachToTargetPostResponseDataContentType;
  "sort_order": number;
  "priority": number | null;
  "created_at": string;
}
export interface ContentAttachToTargetPostResponse extends ApiEnvelope<ContentAttachToTargetPostResponseData> {
}

/** Backend response type: EmptyAPIResponse. */
export interface ContentDeleteContentDeleteResponseData extends JsonObject {
  "status": string;
  "message": string;
}
export type ContentDeleteContentDeleteResponse = ContentDeleteContentDeleteResponseData;

/** Backend response type: models::ContentResponseDTO. */
export interface ContentShowContentGetResponseData extends JsonObject {
  "id": string;
  "created_by_user_id": string | null;
  "created_by_author_id": string | null;
  "content": string | null;
  "auto_saved_content": string | null;
  "created_at": string;
  "updated_at": string;
}
export interface ContentShowContentGetResponse extends ApiEnvelope<ContentShowContentGetResponseData> {
}

/** Backend request type: models::ContentUpdateRequest. */
export interface ContentUpdateContentPatchInput extends JsonObject {
  "content"?: string | null;
  "auto_saved_content"?: string | null;
}
/** Backend query type: models::ContentUpdateQuery. */
export interface ContentUpdateContentPatchQuery extends QueryParams {
  "autosave"?: boolean | null;
  "host"?: string | null;
  "target_id"?: string | null;
}
/** Backend response type: models::ContentResponseDTO. */
export interface ContentUpdateContentPatchResponseData extends JsonObject {
  "id": string;
  "created_by_user_id": string | null;
  "created_by_author_id": string | null;
  "content": string | null;
  "auto_saved_content": string | null;
  "created_at": string;
  "updated_at": string;
}
export interface ContentUpdateContentPatchResponse extends ApiEnvelope<ContentUpdateContentPatchResponseData> {
}

/** Backend request type: models::ContentUpdateRequest. */
export interface ContentUpdateContentPutInput extends JsonObject {
  "content"?: string | null;
  "auto_saved_content"?: string | null;
}
/** Backend query type: models::ContentUpdateQuery. */
export interface ContentUpdateContentPutQuery extends QueryParams {
  "autosave"?: boolean | null;
  "host"?: string | null;
  "target_id"?: string | null;
}
/** Backend response type: models::ContentResponseDTO. */
export interface ContentUpdateContentPutResponseData extends JsonObject {
  "id": string;
  "created_by_user_id": string | null;
  "created_by_author_id": string | null;
  "content": string | null;
  "auto_saved_content": string | null;
  "created_at": string;
  "updated_at": string;
}
export interface ContentUpdateContentPutResponse extends ApiEnvelope<ContentUpdateContentPutResponseData> {
}

/** Backend query type: models::InventoryListQuery. */
export interface InventoryListInventoriesGetQuery extends QueryParams {
  "variant_id"?: string | null;
  "warehouse_id"?: string | null;
  "page_number"?: number | null;
  "page_size"?: number | null;
}
/** Backend response type: models::InventoryListResponse. */
export interface InventoryListInventoriesGetResponseDataInventories extends JsonObject {
  "id": string;
  "variant_id": string;
  "warehouse_id": string;
  "priority": number;
  "quantity": number;
  "reserved": number;
  "available": number;
  "created_at": string;
  "updated_at": string;
}
export interface InventoryListInventoriesGetResponseData extends JsonObject {
  "reviewed_operations": boolean;
  "inventories": InventoryListInventoriesGetResponseDataInventories[];
  "page_number": number;
  "page_size": number;
  "total_items": number;
}
export interface InventoryListInventoriesGetResponse extends ApiEnvelope<InventoryListInventoriesGetResponseData> {
}

/** Backend request type: models::InventoryCreateRequest. */
export interface InventoryCreateInventoryPostInput extends JsonObject {
  "variant_id": string;
  "warehouse_id": string;
  "priority"?: number | null;
  "quantity": number;
}
/** Backend response type: models::InventoryResponseDTO. */
export interface InventoryCreateInventoryPostResponseData extends JsonObject {
  "id": string;
  "variant_id": string;
  "warehouse_id": string;
  "priority": number;
  "quantity": number;
  "reserved": number;
  "available": number;
  "created_at": string;
  "updated_at": string;
}
export interface InventoryCreateInventoryPostResponse extends ApiEnvelope<InventoryCreateInventoryPostResponseData> {
}

/** Backend response type: EmptyAPIResponse. */
export interface InventoryDeleteInventoryDeleteResponseData extends JsonObject {
  "status": string;
  "message": string;
}
export type InventoryDeleteInventoryDeleteResponse = InventoryDeleteInventoryDeleteResponseData;

/** Backend response type: models::InventoryResponseDTO. */
export interface InventoryShowInventoryGetResponseData extends JsonObject {
  "id": string;
  "variant_id": string;
  "warehouse_id": string;
  "priority": number;
  "quantity": number;
  "reserved": number;
  "available": number;
  "created_at": string;
  "updated_at": string;
}
export interface InventoryShowInventoryGetResponse extends ApiEnvelope<InventoryShowInventoryGetResponseData> {
}

/** Backend request type: models::InventoryUpdateRequest. */
export interface InventoryUpdateInventoryPatchInput extends JsonObject {
  "priority"?: number | null;
  "quantity"?: number | null;
  "reserved"?: number | null;
}
/** Backend response type: models::InventoryResponseDTO. */
export interface InventoryUpdateInventoryPatchResponseData extends JsonObject {
  "id": string;
  "variant_id": string;
  "warehouse_id": string;
  "priority": number;
  "quantity": number;
  "reserved": number;
  "available": number;
  "created_at": string;
  "updated_at": string;
}
export interface InventoryUpdateInventoryPatchResponse extends ApiEnvelope<InventoryUpdateInventoryPatchResponseData> {
}

/** Backend request type: models::InventoryUpdateRequest. */
export interface InventoryUpdateInventoryPutInput extends JsonObject {
  "priority"?: number | null;
  "quantity"?: number | null;
  "reserved"?: number | null;
}
/** Backend response type: models::InventoryResponseDTO. */
export interface InventoryUpdateInventoryPutResponseData extends JsonObject {
  "id": string;
  "variant_id": string;
  "warehouse_id": string;
  "priority": number;
  "quantity": number;
  "reserved": number;
  "available": number;
  "created_at": string;
  "updated_at": string;
}
export interface InventoryUpdateInventoryPutResponse extends ApiEnvelope<InventoryUpdateInventoryPutResponseData> {
}

/** Backend query type: models::StockMovementListQuery. */
export interface StockMovementListStockMovementsGetQuery extends QueryParams {
  "variant_id"?: string | null;
  "warehouse_id"?: string | null;
  "page_number"?: number | null;
  "page_size"?: number | null;
}
/** Backend response type: models::StockMovementListResponse. */
export interface StockMovementListStockMovementsGetResponseDataStockMovements extends JsonObject {
  "id": string;
  "variant_id": string;
  "warehouse_id": string;
  "type": string;
  "quantity": number;
  "reference_id": string | null;
  "reason": string | null;
  "created_at": string;
}
export interface StockMovementListStockMovementsGetResponseData extends JsonObject {
  "stock_movements": StockMovementListStockMovementsGetResponseDataStockMovements[];
  "page_number": number;
  "page_size": number;
  "total_items": number;
}
export interface StockMovementListStockMovementsGetResponse extends ApiEnvelope<StockMovementListStockMovementsGetResponseData> {
}

/** Backend request type: models::StockMovementCreateRequest. */
export interface StockMovementCreateStockMovementPostInputReviewed extends JsonObject {
  "id": string;
  "quantity": number;
  "reserved": number;
}
export interface StockMovementCreateStockMovementPostInput extends JsonObject {
  "request_id"?: string | null;
  "reviewed"?: StockMovementCreateStockMovementPostInputReviewed | null;
  "variant_id": string;
  "warehouse_id": string;
  "type": string;
  "quantity": number;
  "reference_id"?: string | null;
  "reason"?: string | null;
}
/** Backend response type: models::StockMovementResponseDTO. */
export interface StockMovementCreateStockMovementPostResponseData extends JsonObject {
  "id": string;
  "variant_id": string;
  "warehouse_id": string;
  "type": string;
  "quantity": number;
  "reference_id": string | null;
  "reason": string | null;
  "created_at": string;
}
export interface StockMovementCreateStockMovementPostResponse extends ApiEnvelope<StockMovementCreateStockMovementPostResponseData> {
}

/** Backend request type: Transfer. */
export interface StockMovementTransferPostInputSource extends JsonObject {
  "id": string;
  "quantity": number;
  "reserved": number;
}
export interface StockMovementTransferPostInputDestination extends JsonObject {
  "id": string;
  "quantity": number;
  "reserved": number;
}
export interface StockMovementTransferPostInput extends JsonObject {
  "request_id": string;
  "source": StockMovementTransferPostInputSource;
  "destination": StockMovementTransferPostInputDestination;
  "quantity": number;
  "reason": string;
}
/** Backend response type: Value. */
export type StockMovementTransferPostResponse = Awaited<ReturnType<import("./index.js").ModulesApi["transferStock"]>>["data"];

/** Backend query type: PaginationQuery. */
export interface InventoryListWarehousesGetQuery extends QueryParams {
  "page_number"?: number | null;
  "page_size"?: number | null;
}
/** Backend response type: models::WarehouseListResponse. */
export interface InventoryListWarehousesGetResponseDataWarehouses extends JsonObject {
  "id": string;
  "name": string;
  "location": string;
  "capacity": number;
  "created_at": string;
  "updated_at": string;
}
export interface InventoryListWarehousesGetResponseData extends JsonObject {
  "warehouses": InventoryListWarehousesGetResponseDataWarehouses[];
  "page_number": number;
  "page_size": number;
  "total_items": number;
}
export interface InventoryListWarehousesGetResponse extends ApiEnvelope<InventoryListWarehousesGetResponseData> {
}

/** Backend request type: models::WarehouseCreateRequest. */
export interface InventoryCreateWarehousePostInput extends JsonObject {
  "name": string;
  "location": string;
  "capacity": number;
}
/** Backend response type: models::WarehouseResponseDTO. */
export interface InventoryCreateWarehousePostResponseData extends JsonObject {
  "id": string;
  "name": string;
  "location": string;
  "capacity": number;
  "created_at": string;
  "updated_at": string;
}
export interface InventoryCreateWarehousePostResponse extends ApiEnvelope<InventoryCreateWarehousePostResponseData> {
}

/** Backend response type: EmptyAPIResponse. */
export interface InventoryDeleteWarehouseDeleteResponseData extends JsonObject {
  "status": string;
  "message": string;
}
export type InventoryDeleteWarehouseDeleteResponse = InventoryDeleteWarehouseDeleteResponseData;

/** Backend response type: models::WarehouseResponseDTO. */
export interface InventoryShowWarehouseGetResponseData extends JsonObject {
  "id": string;
  "name": string;
  "location": string;
  "capacity": number;
  "created_at": string;
  "updated_at": string;
}
export interface InventoryShowWarehouseGetResponse extends ApiEnvelope<InventoryShowWarehouseGetResponseData> {
}

/** Backend request type: models::WarehouseUpdateRequest. */
export interface InventoryUpdateWarehousePatchInput extends JsonObject {
  "name"?: string | null;
  "location"?: string | null;
  "capacity"?: number | null;
}
/** Backend response type: models::WarehouseResponseDTO. */
export interface InventoryUpdateWarehousePatchResponseData extends JsonObject {
  "id": string;
  "name": string;
  "location": string;
  "capacity": number;
  "created_at": string;
  "updated_at": string;
}
export interface InventoryUpdateWarehousePatchResponse extends ApiEnvelope<InventoryUpdateWarehousePatchResponseData> {
}

/** Backend request type: models::WarehouseUpdateRequest. */
export interface InventoryUpdateWarehousePutInput extends JsonObject {
  "name"?: string | null;
  "location"?: string | null;
  "capacity"?: number | null;
}
/** Backend response type: models::WarehouseResponseDTO. */
export interface InventoryUpdateWarehousePutResponseData extends JsonObject {
  "id": string;
  "name": string;
  "location": string;
  "capacity": number;
  "created_at": string;
  "updated_at": string;
}
export interface InventoryUpdateWarehousePutResponse extends ApiEnvelope<InventoryUpdateWarehousePutResponseData> {
}

/** Backend response type: Value. */
export type ManagementApiAgentModelsGetResponse = import("./contracts.types.js").ModulesAgentModelCatalog;

/** Backend response type: Vec<ProposalRecord>. */
export interface ManagementApiListProposalsGetResponseItem extends JsonObject {
  "id": string;
  "agentic_run_id": string | null;
  "actor_user_id": string;
  "specialist": string;
  "operation": string;
  "target_type": string;
  "target_id": string | null;
  "expected_etag": string | null;
  "diff": JsonValue;
  "risk": string;
  "status": string;
  "idempotency_key": string;
  "expires_at": string;
  "approved_by": string | null;
  "applied_at": string | null;
  "created_at": string;
  "updated_at": string;
}
export type ManagementApiListProposalsGetResponse = ManagementApiListProposalsGetResponseItem[];

/** Backend response type: ProposalRecord. */
export interface ManagementApiGetProposalGetResponseData extends JsonObject {
  "id": string;
  "agentic_run_id": string | null;
  "actor_user_id": string;
  "specialist": string;
  "operation": string;
  "target_type": string;
  "target_id": string | null;
  "expected_etag": string | null;
  "diff": JsonValue;
  "risk": string;
  "status": string;
  "idempotency_key": string;
  "expires_at": string;
  "approved_by": string | null;
  "applied_at": string | null;
  "created_at": string;
  "updated_at": string;
}
export type ManagementApiGetProposalGetResponse = ManagementApiGetProposalGetResponseData;

/** Backend response type: ProposalRecord. */
export interface ManagementApiApproveProposalPostResponseData extends JsonObject {
  "id": string;
  "agentic_run_id": string | null;
  "actor_user_id": string;
  "specialist": string;
  "operation": string;
  "target_type": string;
  "target_id": string | null;
  "expected_etag": string | null;
  "diff": JsonValue;
  "risk": string;
  "status": string;
  "idempotency_key": string;
  "expires_at": string;
  "approved_by": string | null;
  "applied_at": string | null;
  "created_at": string;
  "updated_at": string;
}
export type ManagementApiApproveProposalPostResponse = ManagementApiApproveProposalPostResponseData;

/** Backend response type: ProposalRecord. */
export interface ManagementApiRejectProposalPostResponseData extends JsonObject {
  "id": string;
  "agentic_run_id": string | null;
  "actor_user_id": string;
  "specialist": string;
  "operation": string;
  "target_type": string;
  "target_id": string | null;
  "expected_etag": string | null;
  "diff": JsonValue;
  "risk": string;
  "status": string;
  "idempotency_key": string;
  "expires_at": string;
  "approved_by": string | null;
  "applied_at": string | null;
  "created_at": string;
  "updated_at": string;
}
export type ManagementApiRejectProposalPostResponse = ManagementApiRejectProposalPostResponseData;

/** Backend request type: AgentRunInput. */
export interface ManagementApiRunAgentPostInput extends JsonObject {
  "operation": string;
  "message": string;
  "specialist": string;
  "target_type": string;
  "target_id"?: string | null;
  "expected_etag"?: string | null;
  "resource_ids"?: string[];
  "context"?: JsonValue;
  "model_ref"?: string | null;
  "risk"?: string;
}
/** Backend response type: raw-response. */
export type ManagementApiRunAgentPostResponse = import("./contracts.types.js").ModulesAgentRunResponse;

/** Backend query type: Browse. */
export interface ManagementApiIndexGetApiV1ManageBlocksHostTargetIdQuery extends QueryParams {
  "page"?: number | null;
  "size"?: number | null;
  "search"?: string | null;
}
/** Backend response type: raw-response. */
export type ManagementApiIndexGetApiV1ManageBlocksHostTargetIdResponse = Awaited<ReturnType<import("./blocks.js").PageBlocks["list"]>>["data"];

/** Backend request type: Text. */
export interface ManagementApiCreatePostApiV1ManageBlocksHostTargetIdInput extends JsonObject {
  "content": string;
  "kind": string;
  "position": number;
}
/** Backend response type: raw-response. */
export type ManagementApiCreatePostApiV1ManageBlocksHostTargetIdResponse = Awaited<ReturnType<import("./blocks.js").PageBlocks["create"]>>["data"];

/** Backend response type: raw-response. */
export type ManagementApiRemoveDeleteApiV1ManageBlocksHostTargetIdLinkIdResponse = Awaited<ReturnType<import("./blocks.js").PageBlocks["detach"]>>["data"];

/** Backend response type: raw-response. */
export type ManagementApiDetailGetApiV1ManageBlocksHostTargetIdLinkIdResponse = Awaited<ReturnType<import("./blocks.js").PageBlocks["get"]>>["data"];

/** Backend request type: Place. */
export interface ManagementApiPositionPatchInput extends JsonObject {
  "position": number;
}
/** Backend response type: raw-response. */
export type ManagementApiPositionPatchResponse = Awaited<ReturnType<import("./blocks.js").PageBlocks["move"]>>["data"];

/** Backend request type: Text. */
export interface ManagementApiEditPutInput extends JsonObject {
  "content": string;
  "kind": string;
  "position": number;
}
/** Backend response type: raw-response. */
export type ManagementApiEditPutResponse = Awaited<ReturnType<import("./blocks.js").PageBlocks["update"]>>["data"];

/** Backend request type: Text. */
export interface ManagementApiForkPutInput extends JsonObject {
  "content": string;
  "kind": string;
  "position": number;
}
/** Backend response type: raw-response. */
export type ManagementApiForkPutResponse = Awaited<ReturnType<import("./blocks.js").PageBlocks["makeIndependent"]>>["data"];

/** Backend query type: Cursor. */
export interface ManagementApiHistoryGetApiV1ManageBlocksHostTargetIdLinkIdHistoryQuery extends QueryParams {
  "before"?: number | null;
}
/** Backend response type: raw-response. */
export type ManagementApiHistoryGetApiV1ManageBlocksHostTargetIdLinkIdHistoryResponse = Awaited<ReturnType<import("./blocks.js").PageBlocks["history"]>>["data"];

/** Backend response type: raw-response. */
export type ManagementApiPreviousGetResponse = Awaited<ReturnType<import("./blocks.js").PageBlocks["version"]>>["data"];

/** Backend request type: Link. */
export interface ManagementApiLinkPostApiV1ManageBlocksHostTargetIdLinkInput extends JsonObject {
  "content_id": string;
  "source_revision": string;
  "kind": string;
  "position": number;
}
/** Backend response type: raw-response. */
export type ManagementApiLinkPostApiV1ManageBlocksHostTargetIdLinkResponse = Awaited<ReturnType<import("./blocks.js").PageBlocks["link"]>>["data"];

/** Backend query type: Browse. */
export interface ManagementApiLibraryGetQuery extends QueryParams {
  "page"?: number | null;
  "size"?: number | null;
  "search"?: string | null;
}
/** Backend response type: raw-response. */
export type ManagementApiLibraryGetResponse = Awaited<ReturnType<import("./blocks.js").PageBlocks["library"]>>["data"];

/** Backend request type: CopyInput. */
export interface ManagementApiInsertPostInput extends JsonObject {
  "content": string;
}
/** Backend response type: raw-response. */
export type ManagementApiInsertPostResponse = Awaited<ReturnType<import("./blocks.js").PageBlocks["createSource"]>>["data"];

/** Backend response type: raw-response. */
export type ManagementApiDiscardDeleteResponse = Awaited<ReturnType<import("./blocks.js").PageBlocks["removeSource"]>>["data"];

/** Backend response type: raw-response. */
export type ManagementApiSourceGetResponse = Awaited<ReturnType<import("./blocks.js").PageBlocks["source"]>>["data"];

/** Backend request type: CopyInput. */
export interface ManagementApiRevisePatchApiV1ManageBlocksLibraryContentIdInput extends JsonObject {
  "content": string;
}
/** Backend response type: raw-response. */
export type ManagementApiRevisePatchApiV1ManageBlocksLibraryContentIdResponse = Awaited<ReturnType<import("./blocks.js").PageBlocks["reviseSource"]>>["data"];

/** Backend query type: Cursor. */
export interface ManagementApiLogGetQuery extends QueryParams {
  "before"?: number | null;
}
/** Backend response type: raw-response. */
export type ManagementApiLogGetResponse = Awaited<ReturnType<import("./blocks.js").PageBlocks["sourceHistory"]>>["data"];

/** Backend response type: raw-response. */
export type ManagementApiOldGetResponse = Awaited<ReturnType<import("./blocks.js").PageBlocks["sourceVersion"]>>["data"];

/** Backend query type: Browse. */
export interface ManagementApiDestinationsGetQuery extends QueryParams {
  "page"?: number | null;
  "size"?: number | null;
  "search"?: string | null;
}
/** Backend response type: raw-response. */
export type ManagementApiDestinationsGetResponse = Awaited<ReturnType<import("./blocks.js").PageBlocks["destinations"]>>["data"];

/** Backend query type: Browse. */
export interface ManagementApiInspectGetQuery extends QueryParams {
  "page"?: number | null;
  "size"?: number | null;
  "search"?: string | null;
}
/** Backend response type: raw-response. */
export type ManagementApiInspectGetResponse = Awaited<ReturnType<import("./blocks.js").PageBlocks["impact"]>>["data"];

/** Backend request type: SyncInput. */
export interface ManagementApiSyncPutInput extends JsonObject {
  "content": string;
  "placements": number;
}
/** Backend response type: raw-response. */
export type ManagementApiSyncPutResponse = Awaited<ReturnType<import("./blocks.js").PageBlocks["syncSource"]>>["data"];

/** Backend query type: QueryPage. */
export interface ManagementApiIndexGetApiV1ManageBlogIndexQuery extends QueryParams {
  "include_documents"?: boolean | null;
  "collection"?: string | null;
  "search"?: string | null;
  "kind"?: string | null;
  "locale"?: string | null;
  "status"?: string | null;
  "mine"?: boolean | null;
  "unresolved"?: boolean | null;
  "page"?: number | null;
  "page_size"?: number | null;
}
/** Backend response type: Value. */
export type ManagementApiIndexGetApiV1ManageBlogIndexResponse = Awaited<ReturnType<import("./index.js").ModulesApi["blogIndex"]>>["data"];

/** Backend response type: Value. */
export type ManagementApiRemoveDeleteApiV1ManageBlogPostsIdResponse = Awaited<ReturnType<import("./index.js").ModulesApi["removeBlogPost"]>>["data"];

/** Backend response type: raw-response. */
export type ManagementApiShowGetApiV1ManageBlogPostsIdResponse = Awaited<ReturnType<import("./index.js").ModulesApi["managedBlogPost"]>>["data"];

/** Backend request type: BeginDraft. */
export interface ManagementApiAdoptPostInput extends JsonObject {
  "slug": string;
  "locale": string;
}
/** Backend response type: raw-response. */
export type ManagementApiAdoptPostResponse = Awaited<ReturnType<import("./index.js").ModulesApi["startBlogDraft"]>>["data"];

/** Backend request type: Visibility. */
export interface ManagementApiVisibilityPatchInput extends JsonObject {
  "active": boolean;
}
/** Backend response type: raw-response. */
export type ManagementApiVisibilityPatchResponse = Awaited<ReturnType<import("./index.js").ModulesApi["setBlogVisibility"]>>["data"];

/** Backend query type: Browse. */
export interface ManagementApiListGetApiV1ManageCatalogQuery extends QueryParams {
  "ids"?: string | null;
  "search"?: string | null;
  "active"?: boolean | null;
  "category_id"?: string | null;
  "from"?: string | null;
  "before"?: string | null;
  "issue"?: string | null;
  "threshold"?: number | null;
  "sort"?: string | null;
  "page"?: number | null;
  "per_page"?: number | null;
}
/** Backend response type: Value. */
export type ManagementApiListGetApiV1ManageCatalogResponse = Awaited<ReturnType<import("./catalog.js").ProductCatalog["list"]>>["data"];

/** Backend query type: Browse. */
export interface ManagementApiReviewGetQuery extends QueryParams {
  "ids"?: string | null;
  "search"?: string | null;
  "active"?: boolean | null;
  "category_id"?: string | null;
  "from"?: string | null;
  "before"?: string | null;
  "issue"?: string | null;
  "threshold"?: number | null;
  "sort"?: string | null;
  "page"?: number | null;
  "per_page"?: number | null;
}
/** Backend response type: Value. */
export type ManagementApiReviewGetResponse = Awaited<ReturnType<import("./catalog.js").ProductCatalog["review"]>>["data"];

/** Backend request type: Batch. */
export interface ManagementApiApplyPatchInputItems extends JsonObject {
  "id": string;
  "revision": string;
}
export interface ManagementApiApplyPatchInput extends JsonObject {
  "request_id": string;
  "active": boolean;
  "items": ManagementApiApplyPatchInputItems[];
}
/** Backend response type: Value. */
export type ManagementApiApplyPatchResponse = Awaited<ReturnType<import("./catalog.js").ProductCatalog["status"]>>["data"];

/** Backend query type: ContentListQuery. */
export interface ManagementApiListContentGetQuery extends QueryParams {
  "kind"?: string | null;
  "locale"?: string | null;
  "status"?: string | null;
  "search"?: string | null;
  "limit"?: number | null;
  "offset"?: number | null;
}
/** Backend response type: Vec<ContentRecord>. */
export interface ManagementApiListContentGetResponseItem extends JsonObject {
  "id": string;
  "kind": string;
  "legacy_host": string | null;
  "legacy_id": string | null;
  "slug": string;
  "locale": string;
  "title": string;
  "status": string;
  "editor_json": JsonValue;
  "sanitized_html": string;
  "plain_text": string;
  "current_revision": number;
  "live_revision": number | null;
  "blog_post_id": string | null;
  "open_reviews": number;
  "etag": string;
  "publish_at": string | null;
  "published_at": string | null;
  "created_by": string;
  "updated_by": string;
  "created_at": string;
  "updated_at": string;
}
export type ManagementApiListContentGetResponse = ManagementApiListContentGetResponseItem[];

/** Backend request type: ContentWrite. */
export interface ManagementApiCreateContentPostInput extends JsonObject {
  "kind": string;
  "slug": string;
  "locale"?: string;
  "title": string;
  "editor_json"?: JsonValue;
  "publish_at"?: string | null;
}
/** Backend response type: raw-response. */
export type ManagementApiCreateContentPostResponse = import("./types.js").ContentDocument;

/** Backend query type: Search. */
export interface ManagementApiIndexGetApiV1ManageContentIndexQuery extends QueryParams {
  "kind"?: string | null;
  "locale"?: string | null;
  "status"?: string | null;
  "search"?: string | null;
  "mine"?: boolean | null;
  "unresolved"?: boolean | null;
  "page"?: number | null;
  "page_size"?: number | null;
}
/** Backend response type: Value. */
export type ManagementApiIndexGetApiV1ManageContentIndexResponse = Awaited<ReturnType<import("./index.js").ModulesApi["editorialIndex"]>>["data"];

/** Backend response type: raw-response. */
export type ManagementApiGetContentGetResponse = import("./types.js").ContentDocument;

/** Backend request type: ContentWrite. */
export interface ManagementApiUpdateContentPutInput extends JsonObject {
  "kind": string;
  "slug": string;
  "locale"?: string;
  "title": string;
  "editor_json"?: JsonValue;
  "publish_at"?: string | null;
}
/** Backend response type: raw-response. */
export type ManagementApiUpdateContentPutResponse = import("./types.js").ContentDocument;

/** Backend response type: raw-response. */
export type ManagementApiDetachPostResponse = Awaited<ReturnType<import("./index.js").ModulesApi["detachBlogDocument"]>>["data"];

/** Backend query type: HistoryPage. */
export interface ManagementApiHistoryGetApiV1ManageContentIdHistoryQuery extends QueryParams {
  "before"?: number | null;
  "limit"?: number | null;
}
/** Backend response type: Value. */
export type ManagementApiHistoryGetApiV1ManageContentIdHistoryResponse = Awaited<ReturnType<import("./index.js").ModulesApi["editorialHistory"]>>["data"];

/** Backend query type: NotePage. */
export interface ManagementApiListGetApiV1ManageContentIdNotesQuery extends QueryParams {
  "offset"?: number | null;
}
/** Backend response type: Vec<Note>. */
export type ManagementApiListGetApiV1ManageContentIdNotesResponse = Awaited<ReturnType<import("./index.js").ModulesApi["reviewNotes"]>>["data"];

/** Backend request type: NewNote. */
export interface ManagementApiAddPostInput extends JsonObject {
  "request_id": string;
  "revision": number;
  "body": string;
  "reply_to"?: string | null;
}
/** Backend response type: Note. */
export type ManagementApiAddPostResponse = Awaited<ReturnType<import("./index.js").ModulesApi["addReviewNote"]>>["data"];

/** Backend request type: Resolve. */
export interface ManagementApiResolvePatchInput extends JsonObject {
  "resolved": boolean;
}
/** Backend response type: Note. */
export type ManagementApiResolvePatchResponse = Awaited<ReturnType<import("./index.js").ModulesApi["resolveReviewNote"]>>["data"];

/** Backend response type: raw-response. */
export type ManagementApiPublishContentPostResponse = import("./types.js").ContentDocument;

/** Backend response type: raw-response. */
export type ManagementApiPublishNewPostResponse = Awaited<ReturnType<import("./index.js").ModulesApi["publishBlogDocument"]>>["data"];

/** Backend request type: ReviewStatus. */
export interface ManagementApiSendForReviewPostInput extends JsonObject {
  "review": boolean;
}
/** Backend response type: raw-response. */
export type ManagementApiSendForReviewPostResponse = Awaited<ReturnType<import("./index.js").ModulesApi["setContentReview"]>>["data"];

/** Backend response type: Vec<ContentRevisionRecord>. */
export interface ManagementApiListContentRevisionsGetResponseItem extends JsonObject {
  "id": string;
  "document_id": string;
  "revision": number;
  "title": string;
  "editor_json": JsonValue;
  "sanitized_html": string;
  "plain_text": string;
  "actor_user_id": string;
  "provenance": JsonValue;
  "created_at": string;
}
export type ManagementApiListContentRevisionsGetResponse = ManagementApiListContentRevisionsGetResponseItem[];

/** Backend response type: ContentRevisionRecord. */
export type ManagementApiRevisionGetResponse = Awaited<ReturnType<import("./index.js").ModulesApi["contentRevision"]>>["data"];

/** Backend response type: raw-response. */
export type ManagementApiRestoreContentRevisionPostResponse = import("./types.js").ContentDocument;

/** Backend response type: raw-response. */
export type ManagementApiWithdrawPostApiV1ManageContentIdWithdrawResponse = Awaited<ReturnType<import("./index.js").ModulesApi["withdrawContent"]>>["data"];

/** Backend request type: CategoryImport. */
export interface ContentTransferUpsertCategoryPutInput extends JsonObject {
  "parent_id"?: string | null;
  "legacy_host": string;
  "legacy_id": string;
  "slug": string;
  "locale"?: string;
  "name": string;
  "description"?: string | null;
  "image_url"?: string | null;
  "scope"?: string;
  "status"?: number;
  "seo"?: JsonValue;
}
/** Backend response type: CategoryRecord. */
export interface ContentTransferUpsertCategoryPutResponseData extends JsonObject {
  "id": string;
  "parent_id": string | null;
  "legacy_host": string | null;
  "legacy_id": string | null;
  "slug": string | null;
  "locale": string;
  "name": string | null;
  "description": string | null;
  "image_url": string | null;
  "scope": string;
  "status": number;
  "seo": JsonValue;
  "created_at": string;
  "updated_at": string;
}
export type ContentTransferUpsertCategoryPutResponse = ContentTransferUpsertCategoryPutResponseData;

/** Backend request type: ContentImport. */
export interface ContentTransferUpsertContentPutInput extends JsonObject {
  "kind": string;
  "slug": string;
  "locale"?: string;
  "title": string;
  "legacy_host": string;
  "legacy_id": string;
  "source_checksum": string;
  "editor_json"?: JsonValue;
  "status"?: string;
  "publish_at"?: string | null;
  "published_at"?: string | null;
  "category_ids"?: string[];
}
/** Backend response type: ContentRecord. */
export interface ContentTransferUpsertContentPutResponseData extends JsonObject {
  "id": string;
  "kind": string;
  "legacy_host": string | null;
  "legacy_id": string | null;
  "slug": string;
  "locale": string;
  "title": string;
  "status": string;
  "editor_json": JsonValue;
  "sanitized_html": string;
  "plain_text": string;
  "current_revision": number;
  "etag": string;
  "publish_at": string | null;
  "published_at": string | null;
  "created_by": string;
  "updated_by": string;
  "created_at": string;
  "updated_at": string;
}
export type ContentTransferUpsertContentPutResponse = ContentTransferUpsertContentPutResponseData;

/** Backend query type: Orders. */
export interface ManagementApiOrderListGetQuery extends QueryParams {
  "page"?: number | null;
  "per_page"?: number | null;
  "stage"?: string | null;
  "from"?: string | null;
  "before"?: string | null;
  "buyer"?: string | null;
  "payment"?: string | null;
  "search"?: string | null;
  "summary"?: boolean | null;
}
/** Backend response type: Value. */
export type ManagementApiOrderListGetResponse = Awaited<ReturnType<import("./reports.js").ModulesReportsApi["listOrders"]>>["data"];

/** Backend request type: Orders. */
export interface ManagementApiOrderSearchPostInput extends JsonObject {
  "page"?: number | null;
  "per_page"?: number | null;
  "stage"?: string | null;
  "from"?: string | null;
  "before"?: string | null;
  "buyer"?: string | null;
  "payment"?: string | null;
  "search"?: string | null;
  "summary"?: boolean | null;
}
/** Backend response type: Value. */
export type ManagementApiOrderSearchPostResponse = Awaited<ReturnType<import("./reports.js").ModulesReportsApi["searchOrders"]>>["data"];

/** Backend query type: Interval. */
export interface ManagementApiActivityGetApiV1ManageReportsEditorialQuery extends QueryParams {
  "edges": string;
}
/** Backend response type: Value. */
export type ManagementApiActivityGetApiV1ManageReportsEditorialResponse = Awaited<ReturnType<import("./reports.js").ModulesReportsApi["activity"]>>["data"];

/** Backend query type: StockLimit. */
export interface ManagementApiStockSummaryGetQuery extends QueryParams {
  "threshold"?: number | null;
}
/** Backend response type: Value. */
export type ManagementApiStockSummaryGetResponse = Awaited<ReturnType<import("./reports.js").ModulesReportsApi["stockSummary"]>>["data"];

/** Backend query type: Interval. */
export interface ManagementApiActivityGetApiV1ManageReportsMovementsQuery extends QueryParams {
  "edges": string;
}
/** Backend response type: Value. */
export type ManagementApiActivityGetApiV1ManageReportsMovementsResponse = Awaited<ReturnType<import("./reports.js").ModulesReportsApi["activity"]>>["data"];

/** Backend query type: Interval. */
export interface ManagementApiActivityGetApiV1ManageReportsOrdersQuery extends QueryParams {
  "edges": string;
}
/** Backend response type: Value. */
export type ManagementApiActivityGetApiV1ManageReportsOrdersResponse = Awaited<ReturnType<import("./reports.js").ModulesReportsApi["activity"]>>["data"];

/** Backend query type: Interval. */
export interface ManagementApiActivityGetApiV1ManageReportsPostsQuery extends QueryParams {
  "edges": string;
}
/** Backend response type: Value. */
export type ManagementApiActivityGetApiV1ManageReportsPostsResponse = Awaited<ReturnType<import("./reports.js").ModulesReportsApi["activity"]>>["data"];

/** Backend query type: Interval. */
export interface ManagementApiActivityGetApiV1ManageReportsProductsQuery extends QueryParams {
  "edges": string;
}
/** Backend response type: Value. */
export type ManagementApiActivityGetApiV1ManageReportsProductsResponse = Awaited<ReturnType<import("./reports.js").ModulesReportsApi["activity"]>>["data"];

/** Backend query type: Interval. */
export interface ManagementApiActivityGetApiV1ManageReportsSubmissionsQuery extends QueryParams {
  "edges": string;
}
/** Backend response type: Value. */
export type ManagementApiActivityGetApiV1ManageReportsSubmissionsResponse = Awaited<ReturnType<import("./reports.js").ModulesReportsApi["activity"]>>["data"];

/** Backend query type: Search. */
export interface ManagementApiAuditGetQuery extends QueryParams {
  "scope": string;
  "page"?: number | null;
  "per_page"?: number | null;
  "active"?: boolean | null;
  "search"?: string | null;
  "issue"?: string | null;
}
/** Backend response type: Value. */
export type ManagementApiAuditGetResponse = Awaited<ReturnType<import("./search-appearance.js").SearchAppearanceApi["audit"]>>["data"];

/** Backend request type: Entry. */
export interface ManagementApiCreatePostApiV1ManageSearchAppearanceInput extends JsonObject {
  "id": string;
  "meta_title": string;
  "meta_url": string;
  "meta_keyword": string;
  "meta_description": string;
  "meta_ld": JsonValue;
}
/** Backend response type: Value. */
export type ManagementApiCreatePostApiV1ManageSearchAppearanceResponse = Awaited<ReturnType<import("./search-appearance.js").SearchAppearanceApi["create"]>>["data"];

/** Backend response type: Value. */
export type ManagementApiRemoveDeleteApiV1ManageSearchAppearanceScopeIdResponse = Awaited<ReturnType<import("./search-appearance.js").SearchAppearanceApi["remove"]>>["data"];

/** Backend response type: Value. */
export type ManagementApiDetailGetApiV1ManageSearchAppearanceScopeIdResponse = Awaited<ReturnType<import("./search-appearance.js").SearchAppearanceApi["entry"]>>["data"];

/** Backend request type: Entry. */
export interface ManagementApiRevisePatchApiV1ManageSearchAppearanceScopeIdInput extends JsonObject {
  "id": string;
  "meta_title": string;
  "meta_url": string;
  "meta_keyword": string;
  "meta_description": string;
  "meta_ld": JsonValue;
}
/** Backend response type: Value. */
export type ManagementApiRevisePatchApiV1ManageSearchAppearanceScopeIdResponse = Awaited<ReturnType<import("./search-appearance.js").SearchAppearanceApi["revise"]>>["data"];

/** Backend response type: Value. */
export type ManagementApiUnlinkDeleteResponse = Awaited<ReturnType<import("./search-appearance.js").SearchAppearanceApi["unlink"]>>["data"];

/** Backend request type: Candidate. */
export interface ManagementApiLinkPostApiV1ManageSearchAppearanceScopeIdLinkInput extends JsonObject {
  "id": string;
  "revision": string;
}
/** Backend response type: Value. */
export type ManagementApiLinkPostApiV1ManageSearchAppearanceScopeIdLinkResponse = Awaited<ReturnType<import("./search-appearance.js").SearchAppearanceApi["link"]>>["data"];

/** Backend request type: Candidate. */
export interface ManagementApiReplacePutInput extends JsonObject {
  "id": string;
  "revision": string;
}
/** Backend response type: Value. */
export type ManagementApiReplacePutResponse = Awaited<ReturnType<import("./search-appearance.js").SearchAppearanceApi["replace"]>>["data"];

/** Backend response type: raw-response. */
export type ManagementApiGetSettingsGetResponse = import("./contracts.types.js").ModulesSettingsWire;

/** Backend request type: SettingsUpdate. */
export interface ManagementApiUpdateSettingsPutInput extends JsonObject {
  "title": string;
  "locales": JsonValue;
  "timezone": string;
  "currency": string;
  "contact"?: JsonValue;
  "seo_defaults"?: JsonValue;
  "checkout_rules"?: JsonValue;
  "delivery"?: JsonValue;
}
/** Backend response type: raw-response. */
export type ManagementApiUpdateSettingsPutResponse = import("./contracts.types.js").ModulesSettingsWire;

/** Backend response type: raw-response. */
export type ManagementApiShowGetApiV1ManageSiteResponse = Awaited<ReturnType<import("./site.js").SiteApi["read"]>>["data"];

/** Backend request type: Draft. */
export interface ManagementApiSavePutInputDetails extends JsonObject {
  "title": string;
  "origin"?: string;
  "description"?: string;
  "logo_url"?: string;
  "cover_url"?: string;
  "email"?: string;
  "phone"?: string;
  "address"?: string;
  "about_url"?: string;
  "support_url"?: string;
  "privacy_url"?: string;
  "terms_url"?: string;
  "shipping_url"?: string;
  "returns_url"?: string;
  "enamad_url"?: string;
}
export type ManagementApiSavePutInputSealProgress = "preparing" | "applied" | "provided" | "skipped";
export interface ManagementApiSavePutInput extends JsonObject {
  "details": ManagementApiSavePutInputDetails;
  "seal_progress": ManagementApiSavePutInputSealProgress;
}
/** Backend response type: raw-response. */
export type ManagementApiSavePutResponse = Awaited<ReturnType<import("./site.js").SiteApi["save"]>>["data"];

/** Backend request type: Publication. */
export interface ManagementApiPublishPostInput extends JsonObject {
  "confirm_origin": string;
  "reviewed_seal"?: boolean;
}
/** Backend response type: raw-response. */
export type ManagementApiPublishPostResponse = Awaited<ReturnType<import("./site.js").SiteApi["publish"]>>["data"];

/** Backend query type: History. */
export interface ManagementApiHistoryGetApiV1ManageSiteRevisionsQuery extends QueryParams {
  "before"?: number | null;
}
/** Backend response type: raw-response. */
export type ManagementApiHistoryGetApiV1ManageSiteRevisionsResponse = Awaited<ReturnType<import("./site.js").SiteApi["history"]>>["data"];

/** Backend response type: raw-response. */
export type ManagementApiPreviewGetResponse = Awaited<ReturnType<import("./site.js").SiteApi["version"]>>["data"];

/** Backend response type: raw-response. */
export type ManagementApiRestorePostResponse = Awaited<ReturnType<import("./site.js").SiteApi["restore"]>>["data"];

/** Backend response type: raw-response. */
export type ManagementApiWithdrawPostApiV1ManageSiteWithdrawResponse = Awaited<ReturnType<import("./site.js").SiteApi["withdraw"]>>["data"];

/** Backend request type: Stock. */
export interface ManagementApiStockIndexPostInput extends JsonObject {
  "page"?: number | null;
  "per_page"?: number | null;
  "threshold"?: number | null;
  "level"?: string | null;
  "warehouse_id"?: string | null;
  "variant_id"?: string | null;
  "search"?: string | null;
  "matrix"?: boolean | null;
  "warehouse_page"?: number | null;
}
/** Backend response type: Value. */
export type ManagementApiStockIndexPostResponse = Awaited<ReturnType<import("./reports.js").ModulesReportsApi["stockIndex"]>>["data"];

/** Backend query type: Filters. */
export interface RequestIndexGetQuery extends QueryParams {
  "page_number"?: number | null;
  "page_size"?: number | null;
  "request_id"?: string | null;
  "status"?: number | null;
  "search"?: string | null;
  "include_contacts"?: boolean | null;
}
/** Backend response type: Value. */
export type RequestIndexGetResponse = Awaited<ReturnType<import("./index.js").ModulesApi["submissionIndex"]>>["data"];

/** Backend response type: Value. */
export type RequestDetailGetResponse = Awaited<ReturnType<import("./index.js").ModulesApi["submission"]>>["data"];

/** Backend request type: Decision. */
export interface RequestReviewPatchInput extends JsonObject {
  "request_id": string;
  "expected_revision": number;
  "status": number;
  "note": string;
}
/** Backend response type: Value. */
export type RequestReviewPatchResponse = Awaited<ReturnType<import("./index.js").ModulesApi["reviewSubmission"]>>["data"];

/** Backend request type: multipart/form-data. */
export type MediaUploadAssetPostInput = FormData;
/** Backend response type: UploadResponse. */
export interface MediaUploadAssetPostResponseData extends JsonObject {
  "url": string;
  "key": string;
  "content_type": string;
  "size": number;
}
export type MediaUploadAssetPostResponse = MediaUploadAssetPostResponseData;

/** Backend response type: raw-response. */
export type MediaGetFileGetResponse = ArrayBuffer | Uint8Array;

/** Backend request type: multipart/form-data. */
export type MediaUploadImagePostInput = FormData;
/** Backend response type: UploadResponse. */
export interface MediaUploadImagePostResponseData extends JsonObject {
  "url": string;
  "key": string;
  "content_type": string;
  "size": number;
}
export type MediaUploadImagePostResponse = MediaUploadImagePostResponseData;

/** Backend response type: Vec<entity::podcast::Model>. */
export interface PodcastListGetResponseItem extends JsonObject {
  "id": string;
  "title": string;
  "description": string | null;
  "cover_image_url": string | null;
  "status": number;
  "created_by_user_id": string;
  "created_at": string;
  "updated_at": string;
}
export interface PodcastListGetResponse extends ApiEnvelope<PodcastListGetResponseItem[]> {
}

/** Backend request type: models::PodcastInput. */
export interface PodcastCreatePostInput extends JsonObject {
  "title": string;
  "description"?: string | null;
  "cover_image_url"?: string | null;
  "status"?: number | null;
}
/** Backend response type: entity::podcast::Model. */
export interface PodcastCreatePostResponseData extends JsonObject {
  "id": string;
  "title": string;
  "description": string | null;
  "cover_image_url": string | null;
  "status": number;
  "created_by_user_id": string;
  "created_at": string;
  "updated_at": string;
}
export interface PodcastCreatePostResponse extends ApiEnvelope<PodcastCreatePostResponseData> {
}

/** Backend response type: EmptyAPIResponse. */
export interface PodcastRemoveDeleteResponseData extends JsonObject {
  "status": string;
  "message": string;
}
export type PodcastRemoveDeleteResponse = PodcastRemoveDeleteResponseData;

/** Backend response type: models::PodcastDetail. */
export interface PodcastShowGetResponseDataEpisodes extends JsonObject {
  "id": string;
  "podcast_id": string;
  "title": string;
  "description": string | null;
  "sort_order": number;
  "audio_source": string;
  "external_audio_url": string | null;
  "drm_media_id": string | null;
  "duration_seconds": number | null;
  "status": number;
  "published_at": string | null;
  "created_at": string;
  "updated_at": string;
}
export interface PodcastShowGetResponseData extends JsonObject {
  "id": string;
  "title": string;
  "description": string | null;
  "cover_image_url": string | null;
  "status": number;
  "created_by_user_id": string;
  "created_at": string;
  "updated_at": string;
  "episodes": PodcastShowGetResponseDataEpisodes[];
}
export interface PodcastShowGetResponse extends ApiEnvelope<PodcastShowGetResponseData> {
}

/** Backend request type: models::PodcastUpdate. */
export interface PodcastUpdatePatchInput extends JsonObject {
  "title"?: string | null;
  "description"?: string | null;
  "cover_image_url"?: string | null;
  "status"?: number | null;
}
/** Backend response type: entity::podcast::Model. */
export interface PodcastUpdatePatchResponseData extends JsonObject {
  "id": string;
  "title": string;
  "description": string | null;
  "cover_image_url": string | null;
  "status": number;
  "created_by_user_id": string;
  "created_at": string;
  "updated_at": string;
}
export interface PodcastUpdatePatchResponse extends ApiEnvelope<PodcastUpdatePatchResponseData> {
}

/** Backend request type: models::EpisodeInput. */
export type PodcastCreateEpisodePostInput = import("./contracts.types.js").ModulesEpisodeInput;
/** Backend response type: entity::podcast_episode::Model. */
export interface PodcastCreateEpisodePostResponseData extends JsonObject {
  "id": string;
  "podcast_id": string;
  "title": string;
  "description": string | null;
  "sort_order": number;
  "audio_source": string;
  "external_audio_url": string | null;
  "drm_media_id": string | null;
  "duration_seconds": number | null;
  "status": number;
  "published_at": string | null;
  "created_at": string;
  "updated_at": string;
}
export interface PodcastCreateEpisodePostResponse extends ApiEnvelope<PodcastCreateEpisodePostResponseData> {
}

/** Backend response type: EmptyAPIResponse. */
export interface PodcastRemoveEpisodeDeleteResponseData extends JsonObject {
  "status": string;
  "message": string;
}
export type PodcastRemoveEpisodeDeleteResponse = PodcastRemoveEpisodeDeleteResponseData;

/** Backend request type: models::EpisodeUpdate. */
export type PodcastUpdateEpisodePatchInput = import("./contracts.types.js").ModulesEpisodeUpdateInput;
/** Backend response type: entity::podcast_episode::Model. */
export interface PodcastUpdateEpisodePatchResponseData extends JsonObject {
  "id": string;
  "podcast_id": string;
  "title": string;
  "description": string | null;
  "sort_order": number;
  "audio_source": string;
  "external_audio_url": string | null;
  "drm_media_id": string | null;
  "duration_seconds": number | null;
  "status": number;
  "published_at": string | null;
  "created_at": string;
  "updated_at": string;
}
export interface PodcastUpdateEpisodePatchResponse extends ApiEnvelope<PodcastUpdateEpisodePatchResponseData> {
}

/** Backend query type: PaginationQuery. */
export interface ServicePricingListPricingGetQuery extends QueryParams {
  "page_number"?: number | null;
  "page_size"?: number | null;
}
/** Backend response type: models::ServicePricingListResponse. */
export interface ServicePricingListPricingGetResponseDataPricings extends JsonObject {
  "id": string;
  "service_name": string;
  "display_name": string | null;
  "hourly_price": string;
  "monthly_price": string;
  "annual_price": string;
  "currency": string;
  "status": number;
  "created_at": string;
  "updated_at": string;
}
export interface ServicePricingListPricingGetResponseData extends JsonObject {
  "pricings": ServicePricingListPricingGetResponseDataPricings[];
  "page_number": number;
  "page_size": number;
  "total_items": number;
}
export interface ServicePricingListPricingGetResponse extends ApiEnvelope<ServicePricingListPricingGetResponseData> {
}

/** Backend request type: models::ServicePricingCreateRequest. */
export interface ServicePricingCreatePricingPostInput extends JsonObject {
  "service_name": string;
  "display_name"?: string | null;
  "hourly_price": string | number;
  "monthly_price": string | number;
  "annual_price": string | number;
  "currency"?: string | null;
  "status"?: number | null;
}
/** Backend response type: models::ServicePricingResponseDTO. */
export interface ServicePricingCreatePricingPostResponseData extends JsonObject {
  "id": string;
  "service_name": string;
  "display_name": string | null;
  "hourly_price": string;
  "monthly_price": string;
  "annual_price": string;
  "currency": string;
  "status": number;
  "created_at": string;
  "updated_at": string;
}
export interface ServicePricingCreatePricingPostResponse extends ApiEnvelope<ServicePricingCreatePricingPostResponseData> {
}

/** Backend response type: EmptyAPIResponse. */
export interface ServicePricingDeletePricingDeleteResponseData extends JsonObject {
  "status": string;
  "message": string;
}
export type ServicePricingDeletePricingDeleteResponse = ServicePricingDeletePricingDeleteResponseData;

/** Backend response type: models::ServicePricingResponseDTO. */
export interface ServicePricingShowPricingGetResponseData extends JsonObject {
  "id": string;
  "service_name": string;
  "display_name": string | null;
  "hourly_price": string;
  "monthly_price": string;
  "annual_price": string;
  "currency": string;
  "status": number;
  "created_at": string;
  "updated_at": string;
}
export interface ServicePricingShowPricingGetResponse extends ApiEnvelope<ServicePricingShowPricingGetResponseData> {
}

/** Backend request type: models::ServicePricingUpdateRequest. */
export interface ServicePricingUpdatePricingPatchInput extends JsonObject {
  "service_name"?: string | null;
  "display_name"?: string | null;
  "hourly_price"?: string | number | null;
  "monthly_price"?: string | number | null;
  "annual_price"?: string | number | null;
  "currency"?: string | null;
  "status"?: number | null;
}
/** Backend response type: models::ServicePricingResponseDTO. */
export interface ServicePricingUpdatePricingPatchResponseData extends JsonObject {
  "id": string;
  "service_name": string;
  "display_name": string | null;
  "hourly_price": string;
  "monthly_price": string;
  "annual_price": string;
  "currency": string;
  "status": number;
  "created_at": string;
  "updated_at": string;
}
export interface ServicePricingUpdatePricingPatchResponse extends ApiEnvelope<ServicePricingUpdatePricingPatchResponseData> {
}

/** Backend request type: models::ServicePricingUpdateRequest. */
export interface ServicePricingUpdatePricingPutInput extends JsonObject {
  "service_name"?: string | null;
  "display_name"?: string | null;
  "hourly_price"?: string | number | null;
  "monthly_price"?: string | number | null;
  "annual_price"?: string | number | null;
  "currency"?: string | null;
  "status"?: number | null;
}
/** Backend response type: models::ServicePricingResponseDTO. */
export interface ServicePricingUpdatePricingPutResponseData extends JsonObject {
  "id": string;
  "service_name": string;
  "display_name": string | null;
  "hourly_price": string;
  "monthly_price": string;
  "annual_price": string;
  "currency": string;
  "status": number;
  "created_at": string;
  "updated_at": string;
}
export interface ServicePricingUpdatePricingPutResponse extends ApiEnvelope<ServicePricingUpdatePricingPutResponseData> {
}

/** Backend query type: Approval. */
export interface CatalogExportApproveGetQuery extends QueryParams {
  "state": string;
  "connection_id": string;
  "code"?: string | null;
  "error"?: string | null;
}
/** Backend response type: Connection. */
export interface CatalogExportApproveGetResponseData extends JsonObject {
  "connection_id": string;
  "shop_domain": string;
  "status": string;
  "approve_url": string | null;
}
export type CatalogExportApproveGetResponse = CatalogExportApproveGetResponseData;

/** Backend request type: FeedRequest. */
export type RouterTorobProductsPostInputSort = "date_added_desc" | "date_updated_desc" | "product_id_desc";
export interface RouterTorobProductsPostInput extends JsonObject {
  "page_urls"?: string[] | null;
  "page_uniques"?: string[] | null;
  "page"?: number | null;
  "sort"?: RouterTorobProductsPostInputSort | null;
  "cursor"?: string | null;
}
/** Backend response type: Value. */
export type RouterTorobProductsPostResponse = {api_version:"torob_api_v3";current_page:number|null;total:number|null;max_pages:number|null;next_cursor:string|null;products:Array<{page_unique:string;product_group_id:string;page_url:string;title:string;short_desc:string|null;image_links:string[];current_price:number;availability:boolean;spec:Record<string,string>;date_added:string;date_updated:string}>};

/** Backend response type: Vec<CategoryRecord>. */
export interface ContentTransferListPublicCategoriesGetResponseItem extends JsonObject {
  "id": string;
  "parent_id": string | null;
  "legacy_host": string | null;
  "legacy_id": string | null;
  "slug": string | null;
  "locale": string;
  "name": string | null;
  "description": string | null;
  "image_url": string | null;
  "scope": string;
  "status": number;
  "seo": JsonValue;
  "created_at": string;
  "updated_at": string;
}
export type ContentTransferListPublicCategoriesGetResponse = ContentTransferListPublicCategoriesGetResponseItem[];

/** Backend query type: PublicContentQuery. */
export interface ContentTransferListPublicContentGetQuery extends QueryParams {
  "page_number"?: number | null;
  "page_size"?: number | null;
  "category"?: string | null;
}
/** Backend response type: PublicContentList. */
export interface ContentTransferListPublicContentGetResponseDataItems extends JsonObject {
  "id": string;
  "kind": string;
  "legacy_host": string | null;
  "legacy_id": string | null;
  "slug": string;
  "locale": string;
  "title": string;
  "status": string;
  "editor_json": JsonValue;
  "sanitized_html": string;
  "plain_text": string;
  "current_revision": number;
  "etag": string;
  "publish_at": string | null;
  "published_at": string | null;
  "created_by": string;
  "updated_by": string;
  "created_at": string;
  "updated_at": string;
}
export interface ContentTransferListPublicContentGetResponseData extends JsonObject {
  "items": ContentTransferListPublicContentGetResponseDataItems[];
  "page_number": number;
  "page_size": number;
  "total_items": number;
}
export type ContentTransferListPublicContentGetResponse = ContentTransferListPublicContentGetResponseData;

/** Backend response type: raw-response. */
export type ManagementApiPublicContentGetResponse = import("./types.js").ContentDocument;

/** Backend request type: WebsiteSubmission. */
export interface RequestSubmitPostApiV1PublicRequestsKeyInput extends JsonObject {
  "submission_id": string;
  "email": string;
  "name"?: string;
  "subject"?: string;
  "message"?: string;
  "website"?: string;
}
/** Backend response type: SubmissionReceipt. */
export interface RequestSubmitPostApiV1PublicRequestsKeyResponseData extends JsonObject {
  "submission_id": string;
  "status": string;
}
export type RequestSubmitPostApiV1PublicRequestsKeyResponse = RequestSubmitPostApiV1PublicRequestsKeyResponseData;

/** Backend response type: Value. */
export type ManagementApiPublicRoutesGetResponse = import("./contracts.types.js").ModulesPublicRoutesResponse;

/** Backend query type: AutocompleteQuery. */
export type SearchAutocompleteGetQuery = import("./types.js").AutocompleteQuery;
/** Backend response type: AutocompleteResponse. */
export type SearchAutocompleteGetResponseDataScope = "posts" | "products" | "mixed";
export interface SearchAutocompleteGetResponseDataItems extends JsonObject {
  "id": string;
  "kind": string;
  "title": string;
  "description": string | null;
  "image_url": string | null;
  "slug": string | null;
  "locale": string | null;
  "score": number;
}
export interface SearchAutocompleteGetResponseData extends JsonObject {
  "query": string;
  "scope": SearchAutocompleteGetResponseDataScope;
  "items": SearchAutocompleteGetResponseDataItems[];
}
export type SearchAutocompleteGetResponse = SearchAutocompleteGetResponseData;

/** Backend query type: Page. */
export interface RouterListGetQuery extends QueryParams {
  "page"?: number;
  "country"?: string | null;
  "province"?: string | null;
  "city"?: string | null;
}
/** Backend response type: Value. */
export type RouterListGetResponse = import("./contracts.types.js").ShopCatalogResponse;

/** Backend response type: raw-response. */
export type ManagementApiPublicGetResponse = Awaited<ReturnType<import("./site.js").SiteApi["publicProfile"]>>["data"];

/** Backend query type: models::ReactionDeleteQuery. */
export interface ReactionDeleteOnTargetDeleteQuery extends QueryParams {
  "reaction_id": string;
}
/** Backend response type: EmptyAPIResponse. */
export interface ReactionDeleteOnTargetDeleteResponseData extends JsonObject {
  "status": string;
  "message": string;
}
export type ReactionDeleteOnTargetDeleteResponse = ReactionDeleteOnTargetDeleteResponseData;

/** Backend response type: Vec<models::ReactionResponseDTO>. */
export type ReactionListOnTargetGetResponseItemReactionType = "Like" | "Dislike" | "Favorite" | "Bookmark" | "Share";
export interface ReactionListOnTargetGetResponseItem extends JsonObject {
  "id": string;
  "user_id": string;
  "target_id": string;
  "reaction_type": ReactionListOnTargetGetResponseItemReactionType;
  "created_at": string;
}
export interface ReactionListOnTargetGetResponse extends ApiEnvelope<ReactionListOnTargetGetResponseItem[]> {
}

/** Backend request type: models::ReactionCreateRequest. */
export type ReactionCreateOnTargetPostInputReactionType = "Like" | "Dislike" | "Favorite" | "Bookmark" | "Share";
export interface ReactionCreateOnTargetPostInput extends JsonObject {
  "reaction_type": ReactionCreateOnTargetPostInputReactionType;
}
/** Backend response type: models::ReactionResponseDTO. */
export type ReactionCreateOnTargetPostResponseDataReactionType = "Like" | "Dislike" | "Favorite" | "Bookmark" | "Share";
export interface ReactionCreateOnTargetPostResponseData extends JsonObject {
  "id": string;
  "user_id": string;
  "target_id": string;
  "reaction_type": ReactionCreateOnTargetPostResponseDataReactionType;
  "created_at": string;
}
export interface ReactionCreateOnTargetPostResponse extends ApiEnvelope<ReactionCreateOnTargetPostResponseData> {
}

/** Backend query type: PaginationQuery. */
export interface RequestListRequestsGetQuery extends QueryParams {
  "page_number"?: number | null;
  "page_size"?: number | null;
}
/** Backend response type: models::RequestListResponse. */
export interface RequestListRequestsGetResponseDataRequests extends JsonObject {
  "id": string;
  "key": string;
  "name": string;
  "description": string | null;
  "status": number;
  "route_to_crm": boolean;
  "crm_flags": string[];
  "created_at": string;
  "updated_at": string;
}
export interface RequestListRequestsGetResponseData extends JsonObject {
  "requests": RequestListRequestsGetResponseDataRequests[];
  "page_number": number;
  "page_size": number;
  "total_items": number;
}
export interface RequestListRequestsGetResponse extends ApiEnvelope<RequestListRequestsGetResponseData> {
}

/** Backend request type: models::RequestCreateRequest. */
export interface RequestCreateRequestPostInput extends JsonObject {
  "key": string;
  "name": string;
  "description"?: string | null;
  "status"?: number | null;
  "route_to_crm"?: boolean;
  "crm_flags"?: string[];
}
/** Backend response type: models::RequestResponseDTO. */
export interface RequestCreateRequestPostResponseData extends JsonObject {
  "id": string;
  "key": string;
  "name": string;
  "description": string | null;
  "status": number;
  "route_to_crm": boolean;
  "crm_flags": string[];
  "created_at": string;
  "updated_at": string;
}
export interface RequestCreateRequestPostResponse extends ApiEnvelope<RequestCreateRequestPostResponseData> {
}

/** Backend query type: models::RequestDetachQuery. */
export interface RequestDetachFromTargetDeleteQuery extends QueryParams {
  "junction_id": string;
}
/** Backend response type: EmptyAPIResponse. */
export interface RequestDetachFromTargetDeleteResponseData extends JsonObject {
  "status": string;
  "message": string;
}
export type RequestDetachFromTargetDeleteResponse = RequestDetachFromTargetDeleteResponseData;

/** Backend response type: Vec<models::RequestAttachmentDTO>. */
export interface RequestListOnTargetGetResponseItem extends JsonObject {
  "id": string;
  "request_id": string;
  "target_id": string;
  "sort_order": number;
  "created_at": string;
}
export interface RequestListOnTargetGetResponse extends ApiEnvelope<RequestListOnTargetGetResponseItem[]> {
}

/** Backend request type: models::RequestAttachRequest. */
export interface RequestAttachToTargetPostInput extends JsonObject {
  "request_id": string;
  "sort_order"?: number | null;
}
/** Backend response type: models::RequestAttachmentDTO. */
export interface RequestAttachToTargetPostResponseData extends JsonObject {
  "id": string;
  "request_id": string;
  "target_id": string;
  "sort_order": number;
  "created_at": string;
}
export interface RequestAttachToTargetPostResponse extends ApiEnvelope<RequestAttachToTargetPostResponseData> {
}

/** Backend response type: EmptyAPIResponse. */
export interface RequestDeleteRequestDeleteResponseData extends JsonObject {
  "status": string;
  "message": string;
}
export type RequestDeleteRequestDeleteResponse = RequestDeleteRequestDeleteResponseData;

/** Backend response type: models::RequestResponseDTO. */
export interface RequestShowRequestGetResponseData extends JsonObject {
  "id": string;
  "key": string;
  "name": string;
  "description": string | null;
  "status": number;
  "route_to_crm": boolean;
  "crm_flags": string[];
  "created_at": string;
  "updated_at": string;
}
export interface RequestShowRequestGetResponse extends ApiEnvelope<RequestShowRequestGetResponseData> {
}

/** Backend request type: models::RequestUpdateRequest. */
export interface RequestUpdateRequestPatchInput extends JsonObject {
  "key"?: string | null;
  "name"?: string | null;
  "description"?: string | null;
  "status"?: number | null;
  "route_to_crm"?: boolean | null;
  "crm_flags"?: string[] | null;
}
/** Backend response type: models::RequestResponseDTO. */
export interface RequestUpdateRequestPatchResponseData extends JsonObject {
  "id": string;
  "key": string;
  "name": string;
  "description": string | null;
  "status": number;
  "route_to_crm": boolean;
  "crm_flags": string[];
  "created_at": string;
  "updated_at": string;
}
export interface RequestUpdateRequestPatchResponse extends ApiEnvelope<RequestUpdateRequestPatchResponseData> {
}

/** Backend request type: models::RequestUpdateRequest. */
export interface RequestUpdateRequestPutInput extends JsonObject {
  "key"?: string | null;
  "name"?: string | null;
  "description"?: string | null;
  "status"?: number | null;
  "route_to_crm"?: boolean | null;
  "crm_flags"?: string[] | null;
}
/** Backend response type: models::RequestResponseDTO. */
export interface RequestUpdateRequestPutResponseData extends JsonObject {
  "id": string;
  "key": string;
  "name": string;
  "description": string | null;
  "status": number;
  "route_to_crm": boolean;
  "crm_flags": string[];
  "created_at": string;
  "updated_at": string;
}
export interface RequestUpdateRequestPutResponse extends ApiEnvelope<RequestUpdateRequestPutResponseData> {
}

/** Backend response type: Vec<models::RequestLogResponseDTO>. */
export interface RequestListLogsForRequestGetResponseItem extends JsonObject {
  "id": string;
  "user_id": string | null;
  "request_id": string;
  "data": JsonValue;
  "status": number;
  "created_at": string;
}
export interface RequestListLogsForRequestGetResponse extends ApiEnvelope<RequestListLogsForRequestGetResponseItem[]> {
}

/** Backend request type: models::RequestSubmitRequest. */
export interface RequestSubmitPostInput extends JsonObject {
  "data": JsonValue;
}
/** Backend response type: models::RequestLogResponseDTO. */
export interface RequestSubmitPostResponseData extends JsonObject {
  "id": string;
  "user_id": string | null;
  "request_id": string;
  "data": JsonValue;
  "status": number;
  "created_at": string;
}
export interface RequestSubmitPostResponse extends ApiEnvelope<RequestSubmitPostResponseData> {
}

/** Backend query type: models::RequestLogListQuery. */
export interface RequestListLogsForCategoryGetQuery extends QueryParams {
  "request_id"?: string | null;
}
/** Backend response type: Vec<models::RequestLogResponseDTO>. */
export interface RequestListLogsForCategoryGetResponseItem extends JsonObject {
  "id": string;
  "user_id": string | null;
  "request_id": string;
  "data": JsonValue;
  "status": number;
  "created_at": string;
}
export interface RequestListLogsForCategoryGetResponse extends ApiEnvelope<RequestListLogsForCategoryGetResponseItem[]> {
}

/** Backend response type: serde_json::Value. */
export type RouterInitializePostResponse = import("./contracts.types.js").WebsiteFormsReady;

/** Backend query type: PaginationQuery. */
export interface UserSampleListSamplesGetQuery extends QueryParams {
  "page_number"?: number | null;
  "page_size"?: number | null;
}
/** Backend response type: models::UserSampleListResponse. */
export interface UserSampleListSamplesGetResponseDataSamples extends JsonObject {
  "id": string;
  "slug": string;
  "name": string;
  "description": string | null;
  "project_slug": string | null;
  "preview_url": string | null;
  "thumbnail_url": string | null;
  "category": string | null;
  "status": number;
  "created_at": string;
  "updated_at": string;
}
export interface UserSampleListSamplesGetResponseData extends JsonObject {
  "samples": UserSampleListSamplesGetResponseDataSamples[];
  "page_number": number;
  "page_size": number;
  "total_items": number;
}
export interface UserSampleListSamplesGetResponse extends ApiEnvelope<UserSampleListSamplesGetResponseData> {
}

/** Backend request type: models::UserSampleCreateRequest. */
export interface UserSampleCreateSamplePostInput extends JsonObject {
  "slug": string;
  "name": string;
  "description"?: string | null;
  "project_slug"?: string | null;
  "preview_url"?: string | null;
  "thumbnail_url"?: string | null;
  "category"?: string | null;
  "status"?: number | null;
}
/** Backend response type: models::UserSampleResponseDTO. */
export interface UserSampleCreateSamplePostResponseData extends JsonObject {
  "id": string;
  "slug": string;
  "name": string;
  "description": string | null;
  "project_slug": string | null;
  "preview_url": string | null;
  "thumbnail_url": string | null;
  "category": string | null;
  "status": number;
  "created_at": string;
  "updated_at": string;
}
export interface UserSampleCreateSamplePostResponse extends ApiEnvelope<UserSampleCreateSamplePostResponseData> {
}

/** Backend response type: EmptyAPIResponse. */
export interface UserSampleDeleteSampleDeleteResponseData extends JsonObject {
  "status": string;
  "message": string;
}
export type UserSampleDeleteSampleDeleteResponse = UserSampleDeleteSampleDeleteResponseData;

/** Backend response type: models::UserSampleResponseDTO. */
export interface UserSampleShowSampleGetResponseData extends JsonObject {
  "id": string;
  "slug": string;
  "name": string;
  "description": string | null;
  "project_slug": string | null;
  "preview_url": string | null;
  "thumbnail_url": string | null;
  "category": string | null;
  "status": number;
  "created_at": string;
  "updated_at": string;
}
export interface UserSampleShowSampleGetResponse extends ApiEnvelope<UserSampleShowSampleGetResponseData> {
}

/** Backend request type: models::UserSampleUpdateRequest. */
export interface UserSampleUpdateSamplePatchInput extends JsonObject {
  "slug"?: string | null;
  "name"?: string | null;
  "description"?: string | null;
  "project_slug"?: string | null;
  "preview_url"?: string | null;
  "thumbnail_url"?: string | null;
  "category"?: string | null;
  "status"?: number | null;
}
/** Backend response type: models::UserSampleResponseDTO. */
export interface UserSampleUpdateSamplePatchResponseData extends JsonObject {
  "id": string;
  "slug": string;
  "name": string;
  "description": string | null;
  "project_slug": string | null;
  "preview_url": string | null;
  "thumbnail_url": string | null;
  "category": string | null;
  "status": number;
  "created_at": string;
  "updated_at": string;
}
export interface UserSampleUpdateSamplePatchResponse extends ApiEnvelope<UserSampleUpdateSamplePatchResponseData> {
}

/** Backend request type: models::UserSampleUpdateRequest. */
export interface UserSampleUpdateSamplePutInput extends JsonObject {
  "slug"?: string | null;
  "name"?: string | null;
  "description"?: string | null;
  "project_slug"?: string | null;
  "preview_url"?: string | null;
  "thumbnail_url"?: string | null;
  "category"?: string | null;
  "status"?: number | null;
}
/** Backend response type: models::UserSampleResponseDTO. */
export interface UserSampleUpdateSamplePutResponseData extends JsonObject {
  "id": string;
  "slug": string;
  "name": string;
  "description": string | null;
  "project_slug": string | null;
  "preview_url": string | null;
  "thumbnail_url": string | null;
  "category": string | null;
  "status": number;
  "created_at": string;
  "updated_at": string;
}
export interface UserSampleUpdateSamplePutResponse extends ApiEnvelope<UserSampleUpdateSamplePutResponseData> {
}

/** Backend query type: PaginationQuery. */
export interface UserSampleListSampleVariablesGetQuery extends QueryParams {
  "page_number"?: number | null;
  "page_size"?: number | null;
}
/** Backend response type: models::SampleVariableListResponse. */
export interface UserSampleListSampleVariablesGetResponseDataVariables extends JsonObject {
  "id": string;
  "sample_id": string;
  "sample_slug": string | null;
  "sample_name": string | null;
  "key": string;
  "label": string;
  "value": string | null;
  "group_name": string | null;
  "variable_type": string;
  "description": string | null;
  "sort_order": number;
  "created_at": string;
  "updated_at": string;
}
export interface UserSampleListSampleVariablesGetResponseData extends JsonObject {
  "variables": UserSampleListSampleVariablesGetResponseDataVariables[];
  "page_number": number;
  "page_size": number;
  "total_items": number;
}
export interface UserSampleListSampleVariablesGetResponse extends ApiEnvelope<UserSampleListSampleVariablesGetResponseData> {
}

/** Backend request type: models::SampleVariableCreateRequest. */
export interface UserSampleCreateSampleVariablePostInput extends JsonObject {
  "key": string;
  "label": string;
  "value"?: string | null;
  "group_name"?: string | null;
  "variable_type"?: string | null;
  "description"?: string | null;
  "sort_order"?: number | null;
}
/** Backend response type: models::SampleVariableResponseDTO. */
export interface UserSampleCreateSampleVariablePostResponseData extends JsonObject {
  "id": string;
  "sample_id": string;
  "sample_slug": string | null;
  "sample_name": string | null;
  "key": string;
  "label": string;
  "value": string | null;
  "group_name": string | null;
  "variable_type": string;
  "description": string | null;
  "sort_order": number;
  "created_at": string;
  "updated_at": string;
}
export interface UserSampleCreateSampleVariablePostResponse extends ApiEnvelope<UserSampleCreateSampleVariablePostResponseData> {
}

/** Backend response type: models::SampleVariablesMapResponse. */
export interface UserSampleVariablesMapBySlugGetResponseData extends JsonObject {
  "sample_id": string;
  "sample_slug": string;
  "variables": Record<string, string>;
}
export interface UserSampleVariablesMapBySlugGetResponse extends ApiEnvelope<UserSampleVariablesMapBySlugGetResponseData> {
}

/** Backend query type: models::SampleVariableListQuery. */
export interface UserSampleListAllVariablesGetQuery extends QueryParams {
  "sample_id"?: string | null;
  "page_number"?: number | null;
  "page_size"?: number | null;
}
/** Backend response type: models::SampleVariableListResponse. */
export interface UserSampleListAllVariablesGetResponseDataVariables extends JsonObject {
  "id": string;
  "sample_id": string;
  "sample_slug": string | null;
  "sample_name": string | null;
  "key": string;
  "label": string;
  "value": string | null;
  "group_name": string | null;
  "variable_type": string;
  "description": string | null;
  "sort_order": number;
  "created_at": string;
  "updated_at": string;
}
export interface UserSampleListAllVariablesGetResponseData extends JsonObject {
  "variables": UserSampleListAllVariablesGetResponseDataVariables[];
  "page_number": number;
  "page_size": number;
  "total_items": number;
}
export interface UserSampleListAllVariablesGetResponse extends ApiEnvelope<UserSampleListAllVariablesGetResponseData> {
}

/** Backend response type: EmptyAPIResponse. */
export interface UserSampleDeleteVariableDeleteResponseData extends JsonObject {
  "status": string;
  "message": string;
}
export type UserSampleDeleteVariableDeleteResponse = UserSampleDeleteVariableDeleteResponseData;

/** Backend response type: models::SampleVariableResponseDTO. */
export interface UserSampleShowVariableGetResponseData extends JsonObject {
  "id": string;
  "sample_id": string;
  "sample_slug": string | null;
  "sample_name": string | null;
  "key": string;
  "label": string;
  "value": string | null;
  "group_name": string | null;
  "variable_type": string;
  "description": string | null;
  "sort_order": number;
  "created_at": string;
  "updated_at": string;
}
export interface UserSampleShowVariableGetResponse extends ApiEnvelope<UserSampleShowVariableGetResponseData> {
}

/** Backend request type: models::SampleVariableUpdateRequest. */
export interface UserSampleUpdateVariablePatchInput extends JsonObject {
  "key"?: string | null;
  "label"?: string | null;
  "value"?: string | null;
  "group_name"?: string | null;
  "variable_type"?: string | null;
  "description"?: string | null;
  "sort_order"?: number | null;
}
/** Backend response type: models::SampleVariableResponseDTO. */
export interface UserSampleUpdateVariablePatchResponseData extends JsonObject {
  "id": string;
  "sample_id": string;
  "sample_slug": string | null;
  "sample_name": string | null;
  "key": string;
  "label": string;
  "value": string | null;
  "group_name": string | null;
  "variable_type": string;
  "description": string | null;
  "sort_order": number;
  "created_at": string;
  "updated_at": string;
}
export interface UserSampleUpdateVariablePatchResponse extends ApiEnvelope<UserSampleUpdateVariablePatchResponseData> {
}

/** Backend request type: models::SampleVariableUpdateRequest. */
export interface UserSampleUpdateVariablePutInput extends JsonObject {
  "key"?: string | null;
  "label"?: string | null;
  "value"?: string | null;
  "group_name"?: string | null;
  "variable_type"?: string | null;
  "description"?: string | null;
  "sort_order"?: number | null;
}
/** Backend response type: models::SampleVariableResponseDTO. */
export interface UserSampleUpdateVariablePutResponseData extends JsonObject {
  "id": string;
  "sample_id": string;
  "sample_slug": string | null;
  "sample_name": string | null;
  "key": string;
  "label": string;
  "value": string | null;
  "group_name": string | null;
  "variable_type": string;
  "description": string | null;
  "sort_order": number;
  "created_at": string;
  "updated_at": string;
}
export interface UserSampleUpdateVariablePutResponse extends ApiEnvelope<UserSampleUpdateVariablePutResponseData> {
}

/** Backend query type: HostedListQuery. */
export interface SeoContentListSeoContentsGetQuery extends QueryParams {
  "page_number"?: number | null;
  "page_size"?: number | null;
  "search"?: string;
}
/** Backend response type: models::SeoContentListResponse. */
export interface SeoContentListSeoContentsGetResponseDataSeoContents extends JsonObject {
  "id": string;
  "meta_url": string | null;
  "meta_title": string | null;
  "meta_description": string | null;
  "meta_keyword": string | null;
  "meta_ld": JsonValue | null;
  "created_at": string;
  "updated_at": string;
}
export interface SeoContentListSeoContentsGetResponseData extends JsonObject {
  "search": string | null;
  "seo_contents": SeoContentListSeoContentsGetResponseDataSeoContents[];
  "page_number": number;
  "page_size": number;
  "total_items": number;
}
export interface SeoContentListSeoContentsGetResponse extends ApiEnvelope<SeoContentListSeoContentsGetResponseData> {
}

/** Backend request type: models::SeoContentCreateRequest. */
export interface SeoContentCreateSeoContentPostInput extends JsonObject {
  "meta_url"?: string | null;
  "meta_title"?: string | null;
  "meta_description"?: string | null;
  "meta_keyword"?: string | null;
  "meta_ld"?: JsonValue | null;
}
/** Backend response type: models::SeoContentResponseDTO. */
export interface SeoContentCreateSeoContentPostResponseData extends JsonObject {
  "id": string;
  "meta_url": string | null;
  "meta_title": string | null;
  "meta_description": string | null;
  "meta_keyword": string | null;
  "meta_ld": JsonValue | null;
  "created_at": string;
  "updated_at": string;
}
export interface SeoContentCreateSeoContentPostResponse extends ApiEnvelope<SeoContentCreateSeoContentPostResponseData> {
}

/** Backend query type: models::SeoContentDetachQuery. */
export interface SeoContentDetachFromTargetDeleteQuery extends QueryParams {
  "junction_id": string;
}
/** Backend response type: EmptyAPIResponse. */
export interface SeoContentDetachFromTargetDeleteResponseData extends JsonObject {
  "status": string;
  "message": string;
}
export type SeoContentDetachFromTargetDeleteResponse = SeoContentDetachFromTargetDeleteResponseData;

/** Backend response type: Vec<models::SeoContentAttachmentDTO>. */
export interface SeoContentListOnTargetGetResponseItem extends JsonObject {
  "id": string;
  "seo_content_id": string;
  "target_id": string;
  "created_at": string;
}
export interface SeoContentListOnTargetGetResponse extends ApiEnvelope<SeoContentListOnTargetGetResponseItem[]> {
}

/** Backend request type: models::SeoContentAttachRequest. */
export interface SeoContentAttachToTargetPostInput extends JsonObject {
  "seo_content_id": string;
}
/** Backend response type: models::SeoContentAttachmentDTO. */
export interface SeoContentAttachToTargetPostResponseData extends JsonObject {
  "id": string;
  "seo_content_id": string;
  "target_id": string;
  "created_at": string;
}
export interface SeoContentAttachToTargetPostResponse extends ApiEnvelope<SeoContentAttachToTargetPostResponseData> {
}

/** Backend response type: EmptyAPIResponse. */
export interface SeoContentDeleteSeoContentDeleteResponseData extends JsonObject {
  "status": string;
  "message": string;
}
export type SeoContentDeleteSeoContentDeleteResponse = SeoContentDeleteSeoContentDeleteResponseData;

/** Backend response type: models::SeoContentResponseDTO. */
export interface SeoContentShowSeoContentGetResponseData extends JsonObject {
  "id": string;
  "meta_url": string | null;
  "meta_title": string | null;
  "meta_description": string | null;
  "meta_keyword": string | null;
  "meta_ld": JsonValue | null;
  "created_at": string;
  "updated_at": string;
}
export interface SeoContentShowSeoContentGetResponse extends ApiEnvelope<SeoContentShowSeoContentGetResponseData> {
}

/** Backend request type: models::SeoContentUpdateRequest. */
export interface SeoContentUpdateSeoContentPatchInput extends JsonObject {
  "meta_url"?: string | null;
  "meta_title"?: string | null;
  "meta_description"?: string | null;
  "meta_keyword"?: string | null;
  "meta_ld"?: JsonValue | null;
}
/** Backend response type: models::SeoContentResponseDTO. */
export interface SeoContentUpdateSeoContentPatchResponseData extends JsonObject {
  "id": string;
  "meta_url": string | null;
  "meta_title": string | null;
  "meta_description": string | null;
  "meta_keyword": string | null;
  "meta_ld": JsonValue | null;
  "created_at": string;
  "updated_at": string;
}
export interface SeoContentUpdateSeoContentPatchResponse extends ApiEnvelope<SeoContentUpdateSeoContentPatchResponseData> {
}

/** Backend request type: models::SeoContentUpdateRequest. */
export interface SeoContentUpdateSeoContentPutInput extends JsonObject {
  "meta_url"?: string | null;
  "meta_title"?: string | null;
  "meta_description"?: string | null;
  "meta_keyword"?: string | null;
  "meta_ld"?: JsonValue | null;
}
/** Backend response type: models::SeoContentResponseDTO. */
export interface SeoContentUpdateSeoContentPutResponseData extends JsonObject {
  "id": string;
  "meta_url": string | null;
  "meta_title": string | null;
  "meta_description": string | null;
  "meta_keyword": string | null;
  "meta_ld": JsonValue | null;
  "created_at": string;
  "updated_at": string;
}
export interface SeoContentUpdateSeoContentPutResponse extends ApiEnvelope<SeoContentUpdateSeoContentPutResponseData> {
}

/** Backend response type: CartResponse. */
export interface CartShowGetResponseData extends JsonObject {
  "id": string | null;
  "user_id": string;
  "items": JsonValue[];
}
export interface CartShowGetResponse extends ApiEnvelope<CartShowGetResponseData> {
}

/** Backend request type: CartUpdate. */
export interface CartReplacePutInput extends JsonObject {
  "items": JsonValue[];
}
/** Backend response type: CartResponse. */
export interface CartReplacePutResponseData extends JsonObject {
  "id": string | null;
  "user_id": string;
  "items": JsonValue[];
}
export interface CartReplacePutResponse extends ApiEnvelope<CartReplacePutResponseData> {
}

/** Backend response type: Checkout. */
export type OrderReadGetResponse = import("./contracts.types.js").ShopCheckout;

/** Backend response type: Checkout. */
export type OrderCancelPostResponse = import("./contracts.types.js").ShopCheckout;

/** Backend request type: Accept. */
export interface OrderPayPostInput extends JsonObject {
  "max_total": number;
}
/** Backend response type: Checkout. */
export type OrderPayPostResponse = import("./contracts.types.js").ShopCheckout;

/** Backend request type: QuoteRequest. */
export type OrderQuotePostInput = import("./contracts.types.js").ShopCheckoutQuoteInput;
/** Backend response type: Checkout. */
export type OrderQuotePostResponse = import("./contracts.types.js").ShopCheckout;

/** Backend query type: PaginationQuery. */
export interface OrderListOrdersGetQuery extends QueryParams {
  "page_number"?: number | null;
  "page_size"?: number | null;
}
/** Backend response type: models::OrderListResponse. */
export type OrderListOrdersGetResponse = import("./contracts.types.js").ModulesOrderListResponse;

/** Backend request type: models::OrderCreateRequest. */
export type OrderCreateOrderPostInput = import("./contracts.types.js").ModulesOrderCreateInput;
/** Backend response type: models::OrderResponseDTO. */
export type OrderCreateOrderPostResponseData = import("./contracts.types.js").ModulesOrderRecord;
export type OrderCreateOrderPostResponse = import("./contracts.types.js").ModulesOrderResponse;

/** Backend response type: EmptyAPIResponse. */
export interface OrderDeleteOrderDeleteResponseData extends JsonObject {
  "status": string;
  "message": string;
}
export type OrderDeleteOrderDeleteResponse = OrderDeleteOrderDeleteResponseData;

/** Backend response type: models::OrderResponseDTO. */
export type OrderShowOrderGetResponseData = import("./contracts.types.js").ModulesOrderRecord;
export type OrderShowOrderGetResponse = import("./contracts.types.js").ModulesOrderResponse;

/** Backend request type: models::OrderUpdateRequest. */
export interface OrderUpdateOrderPatchInput extends JsonObject {
  "status"?: number | null;
}
/** Backend response type: models::OrderResponseDTO. */
export type OrderUpdateOrderPatchResponseData = import("./contracts.types.js").ModulesOrderRecord;
export type OrderUpdateOrderPatchResponse = import("./contracts.types.js").ModulesOrderResponse;

/** Backend request type: models::OrderUpdateRequest. */
export interface OrderUpdateOrderPutInput extends JsonObject {
  "status"?: number | null;
}
/** Backend response type: models::OrderResponseDTO. */
export type OrderUpdateOrderPutResponseData = import("./contracts.types.js").ModulesOrderRecord;
export type OrderUpdateOrderPutResponse = import("./contracts.types.js").ModulesOrderResponse;

/** Backend request type: Advance. */
export interface OrderAdvancePostInput extends JsonObject {
  "request_id": string;
  "stage": string;
  "carrier"?: string | null;
  "tracking"?: string | null;
}
/** Backend response type: OrderResponseDTO. */
export type OrderAdvancePostResponse = Awaited<ReturnType<import("./index.js").ModulesApi["fulfillOrder"]>>["data"];

/** Backend response type: Vec<models::OrderItemResponseDTO>. */
export interface OrderListOrderItemsGetResponseItem extends JsonObject {
  "id": string;
  "order_id": string;
  "variant_id": string;
  "quantity": number;
  "unit_price": string;
  "total_price": string;
  "created_at": string;
}
export interface OrderListOrderItemsGetResponse extends ApiEnvelope<OrderListOrderItemsGetResponseItem[]> {
}

/** Backend request type: models::OrderItemCreateRequest. */
export type OrderAddOrderItemPostInput = import("./contracts.types.js").ModulesOrderItemInput;
/** Backend response type: models::OrderResponseDTO. */
export type OrderAddOrderItemPostResponseData = import("./contracts.types.js").ModulesOrderRecord;
export type OrderAddOrderItemPostResponse = import("./contracts.types.js").ModulesOrderResponse;

/** Backend query type: models::ProductListQuery. */
export interface ProductListProductsGetQuery extends QueryParams {
  "page_number"?: number | null;
  "page_size"?: number | null;
  "category"?: string | null;
  "scope"?: string | null;
  "search"?: string | null;
  "country"?: string | null;
  "province"?: string | null;
  "city"?: string | null;
}
/** Backend response type: models::ProductListResponse. */
export interface ProductListProductsGetResponseDataProducts extends JsonObject {
  "revision": string;
  "id": string;
  "name": string;
  "description": string | null;
  "image_url": string | null;
  "sku": JsonValue;
  "status": number;
  "sort_order": number;
  "country_ids": string[] | null;
  "province_ids": string[] | null;
  "city_ids": string[] | null;
  "created_at": string;
  "updated_at": string;
}
export interface ProductListProductsGetResponseData extends JsonObject {
  "products": ProductListProductsGetResponseDataProducts[];
  "page_number": number;
  "page_size": number;
  "total_items": number;
}
export interface ProductListProductsGetResponse extends ApiEnvelope<ProductListProductsGetResponseData> {
}

/** Backend request type: models::ProductCreateRequest. */
export interface ProductCreateProductPostInput extends JsonObject {
  "name": string;
  "description"?: string | null;
  "image_url"?: string | null;
  "sku"?: JsonValue | null;
  "status"?: number | null;
  "sort_order"?: number | null;
  "country_ids"?: string[] | null;
  "province_ids"?: string[] | null;
  "city_ids"?: string[] | null;
}
/** Backend response type: models::ProductResponseDTO. */
export interface ProductCreateProductPostResponseData extends JsonObject {
  "revision": string;
  "id": string;
  "name": string;
  "description": string | null;
  "image_url": string | null;
  "sku": JsonValue;
  "status": number;
  "sort_order": number;
  "country_ids": string[] | null;
  "province_ids": string[] | null;
  "city_ids": string[] | null;
  "created_at": string;
  "updated_at": string;
}
export interface ProductCreateProductPostResponse extends ApiEnvelope<ProductCreateProductPostResponseData> {
}

/** Backend response type: EmptyAPIResponse. */
export interface ProductDeleteProductDeleteResponseData extends JsonObject {
  "status": string;
  "message": string;
}
export type ProductDeleteProductDeleteResponse = ProductDeleteProductDeleteResponseData;

/** Backend response type: models::ProductResponseDTO. */
export interface ProductShowProductGetResponseData extends JsonObject {
  "revision": string;
  "id": string;
  "name": string;
  "description": string | null;
  "image_url": string | null;
  "sku": JsonValue;
  "status": number;
  "sort_order": number;
  "country_ids": string[] | null;
  "province_ids": string[] | null;
  "city_ids": string[] | null;
  "created_at": string;
  "updated_at": string;
}
export interface ProductShowProductGetResponse extends ApiEnvelope<ProductShowProductGetResponseData> {
}

/** Backend request type: models::ProductUpdateRequest. */
export interface ProductUpdateProductPatchInput extends JsonObject {
  "name"?: string | null;
  "description"?: string | null;
  "image_url"?: string | null;
  "sku"?: JsonValue | null;
  "status"?: number | null;
  "sort_order"?: number | null;
  "country_ids"?: string[] | null;
  "province_ids"?: string[] | null;
  "city_ids"?: string[] | null;
}
/** Backend response type: models::ProductResponseDTO. */
export interface ProductUpdateProductPatchResponseData extends JsonObject {
  "revision": string;
  "id": string;
  "name": string;
  "description": string | null;
  "image_url": string | null;
  "sku": JsonValue;
  "status": number;
  "sort_order": number;
  "country_ids": string[] | null;
  "province_ids": string[] | null;
  "city_ids": string[] | null;
  "created_at": string;
  "updated_at": string;
}
export interface ProductUpdateProductPatchResponse extends ApiEnvelope<ProductUpdateProductPatchResponseData> {
}

/** Backend request type: models::ProductUpdateRequest. */
export interface ProductUpdateProductPutInput extends JsonObject {
  "name"?: string | null;
  "description"?: string | null;
  "image_url"?: string | null;
  "sku"?: JsonValue | null;
  "status"?: number | null;
  "sort_order"?: number | null;
  "country_ids"?: string[] | null;
  "province_ids"?: string[] | null;
  "city_ids"?: string[] | null;
}
/** Backend response type: models::ProductResponseDTO. */
export interface ProductUpdateProductPutResponseData extends JsonObject {
  "revision": string;
  "id": string;
  "name": string;
  "description": string | null;
  "image_url": string | null;
  "sku": JsonValue;
  "status": number;
  "sort_order": number;
  "country_ids": string[] | null;
  "province_ids": string[] | null;
  "city_ids": string[] | null;
  "created_at": string;
  "updated_at": string;
}
export interface ProductUpdateProductPutResponse extends ApiEnvelope<ProductUpdateProductPutResponseData> {
}

/** Backend query type: PaginationQuery. */
export interface ProductListProductVariantsGetQuery extends QueryParams {
  "page_number"?: number | null;
  "page_size"?: number | null;
}
/** Backend response type: models::VariantListResponse. */
export interface ProductListProductVariantsGetResponseDataVariants extends JsonObject {
  "revision"?: string | null;
  "id": string;
  "product_id": string;
  "name": string;
  "sku": JsonValue;
  "price": string;
  "cost"?: string | null;
  "weight": string;
  "stock_priority": number;
  "status": number;
  "sort_order": number;
  "created_at": string;
  "updated_at": string;
}
export interface ProductListProductVariantsGetResponseData extends JsonObject {
  "variants": ProductListProductVariantsGetResponseDataVariants[];
  "page_number": number;
  "page_size": number;
  "total_items": number;
}
export interface ProductListProductVariantsGetResponse extends ApiEnvelope<ProductListProductVariantsGetResponseData> {
}

/** Backend request type: models::VariantCreateRequest. */
export interface ProductCreateVariantPostInput extends JsonObject {
  "name": string;
  "sku"?: JsonValue | null;
  "price": string | number;
  "cost"?: string | number | null;
  "weight"?: string | number | null;
  "stock_priority"?: number | null;
  "status"?: number | null;
  "sort_order"?: number | null;
}
/** Backend response type: models::VariantResponseDTO. */
export interface ProductCreateVariantPostResponseData extends JsonObject {
  "revision"?: string | null;
  "id": string;
  "product_id": string;
  "name": string;
  "sku": JsonValue;
  "price": string;
  "cost"?: string | null;
  "weight": string;
  "stock_priority": number;
  "status": number;
  "sort_order": number;
  "created_at": string;
  "updated_at": string;
}
export interface ProductCreateVariantPostResponse extends ApiEnvelope<ProductCreateVariantPostResponseData> {
}

/** Backend query type: models::VariantListQuery. */
export interface ProductListVariantsGetQuery extends QueryParams {
  "product_id"?: string | null;
  "page_number"?: number | null;
  "page_size"?: number | null;
}
/** Backend response type: models::VariantListResponse. */
export interface ProductListVariantsGetResponseDataVariants extends JsonObject {
  "revision"?: string | null;
  "id": string;
  "product_id": string;
  "name": string;
  "sku": JsonValue;
  "price": string;
  "cost"?: string | null;
  "weight": string;
  "stock_priority": number;
  "status": number;
  "sort_order": number;
  "created_at": string;
  "updated_at": string;
}
export interface ProductListVariantsGetResponseData extends JsonObject {
  "variants": ProductListVariantsGetResponseDataVariants[];
  "page_number": number;
  "page_size": number;
  "total_items": number;
}
export interface ProductListVariantsGetResponse extends ApiEnvelope<ProductListVariantsGetResponseData> {
}

/** Backend response type: EmptyAPIResponse. */
export interface ProductDeleteVariantDeleteResponseData extends JsonObject {
  "status": string;
  "message": string;
}
export type ProductDeleteVariantDeleteResponse = ProductDeleteVariantDeleteResponseData;

/** Backend response type: models::VariantResponseDTO. */
export interface ProductShowVariantGetResponseData extends JsonObject {
  "revision"?: string | null;
  "id": string;
  "product_id": string;
  "name": string;
  "sku": JsonValue;
  "price": string;
  "cost"?: string | null;
  "weight": string;
  "stock_priority": number;
  "status": number;
  "sort_order": number;
  "created_at": string;
  "updated_at": string;
}
export interface ProductShowVariantGetResponse extends ApiEnvelope<ProductShowVariantGetResponseData> {
}

/** Backend request type: models::VariantUpdateRequest. */
export interface ProductUpdateVariantPatchInput extends JsonObject {
  "name"?: string | null;
  "sku"?: JsonValue | null;
  "price"?: string | number | null;
  "cost"?: string | number | null;
  "weight"?: string | number | null;
  "stock_priority"?: number | null;
  "status"?: number | null;
  "sort_order"?: number | null;
}
/** Backend response type: models::VariantResponseDTO. */
export interface ProductUpdateVariantPatchResponseData extends JsonObject {
  "revision"?: string | null;
  "id": string;
  "product_id": string;
  "name": string;
  "sku": JsonValue;
  "price": string;
  "cost"?: string | null;
  "weight": string;
  "stock_priority": number;
  "status": number;
  "sort_order": number;
  "created_at": string;
  "updated_at": string;
}
export interface ProductUpdateVariantPatchResponse extends ApiEnvelope<ProductUpdateVariantPatchResponseData> {
}

/** Backend request type: models::VariantUpdateRequest. */
export interface ProductUpdateVariantPutInput extends JsonObject {
  "name"?: string | null;
  "sku"?: JsonValue | null;
  "price"?: string | number | null;
  "cost"?: string | number | null;
  "weight"?: string | number | null;
  "stock_priority"?: number | null;
  "status"?: number | null;
  "sort_order"?: number | null;
}
/** Backend response type: models::VariantResponseDTO. */
export interface ProductUpdateVariantPutResponseData extends JsonObject {
  "revision"?: string | null;
  "id": string;
  "product_id": string;
  "name": string;
  "sku": JsonValue;
  "price": string;
  "cost"?: string | null;
  "weight": string;
  "stock_priority": number;
  "status": number;
  "sort_order": number;
  "created_at": string;
  "updated_at": string;
}
export interface ProductUpdateVariantPutResponse extends ApiEnvelope<ProductUpdateVariantPutResponseData> {
}

/** Backend response type: no-content. */
export type ProductWriteCapabilitiesGetResponse = void;

/** Backend query type: HostedListQuery. */
export interface TagListTagsGetQuery extends QueryParams {
  "page_number"?: number | null;
  "page_size"?: number | null;
  "search"?: string;
}
/** Backend response type: models::TagListResponse. */
export interface TagListTagsGetResponseDataTags extends JsonObject {
  "id": string;
  "name": string;
  "status": number;
  "created_at": string;
  "updated_at": string;
}
export interface TagListTagsGetResponseData extends JsonObject {
  "search": string | null;
  "tags": TagListTagsGetResponseDataTags[];
  "page_number": number;
  "page_size": number;
  "total_items": number;
}
export interface TagListTagsGetResponse extends ApiEnvelope<TagListTagsGetResponseData> {
}

/** Backend request type: models::TagCreateRequest. */
export interface TagCreateTagPostInput extends JsonObject {
  "name": string;
  "status"?: number | null;
}
/** Backend response type: models::TagResponseDTO. */
export interface TagCreateTagPostResponseData extends JsonObject {
  "id": string;
  "name": string;
  "status": number;
  "created_at": string;
  "updated_at": string;
}
export interface TagCreateTagPostResponse extends ApiEnvelope<TagCreateTagPostResponseData> {
}

/** Backend query type: models::TagDetachQuery. */
export interface TagDetachFromTargetDeleteQuery extends QueryParams {
  "junction_id": string;
}
/** Backend response type: EmptyAPIResponse. */
export interface TagDetachFromTargetDeleteResponseData extends JsonObject {
  "status": string;
  "message": string;
}
export type TagDetachFromTargetDeleteResponse = TagDetachFromTargetDeleteResponseData;

/** Backend response type: Vec<models::TagAttachmentDTO>. */
export interface TagListOnTargetGetResponseItem extends JsonObject {
  "id": string;
  "tag_id": string;
  "target_id": string;
  "sort_order": number;
  "created_at": string;
}
export interface TagListOnTargetGetResponse extends ApiEnvelope<TagListOnTargetGetResponseItem[]> {
}

/** Backend request type: models::TagAttachRequest. */
export interface TagAttachToTargetPostInput extends JsonObject {
  "tag_id": string;
  "sort_order"?: number | null;
}
/** Backend response type: models::TagAttachmentDTO. */
export interface TagAttachToTargetPostResponseData extends JsonObject {
  "id": string;
  "tag_id": string;
  "target_id": string;
  "sort_order": number;
  "created_at": string;
}
export interface TagAttachToTargetPostResponse extends ApiEnvelope<TagAttachToTargetPostResponseData> {
}

/** Backend response type: EmptyAPIResponse. */
export interface TagDeleteTagDeleteResponseData extends JsonObject {
  "status": string;
  "message": string;
}
export type TagDeleteTagDeleteResponse = TagDeleteTagDeleteResponseData;

/** Backend response type: models::TagResponseDTO. */
export interface TagShowTagGetResponseData extends JsonObject {
  "id": string;
  "name": string;
  "status": number;
  "created_at": string;
  "updated_at": string;
}
export interface TagShowTagGetResponse extends ApiEnvelope<TagShowTagGetResponseData> {
}

/** Backend request type: models::TagUpdateRequest. */
export interface TagUpdateTagPatchInput extends JsonObject {
  "name"?: string | null;
  "status"?: number | null;
}
/** Backend response type: models::TagResponseDTO. */
export interface TagUpdateTagPatchResponseData extends JsonObject {
  "id": string;
  "name": string;
  "status": number;
  "created_at": string;
  "updated_at": string;
}
export interface TagUpdateTagPatchResponse extends ApiEnvelope<TagUpdateTagPatchResponseData> {
}

/** Backend request type: models::TagUpdateRequest. */
export interface TagUpdateTagPutInput extends JsonObject {
  "name"?: string | null;
  "status"?: number | null;
}
/** Backend response type: models::TagResponseDTO. */
export interface TagUpdateTagPutResponseData extends JsonObject {
  "id": string;
  "name": string;
  "status": number;
  "created_at": string;
  "updated_at": string;
}
export interface TagUpdateTagPutResponse extends ApiEnvelope<TagUpdateTagPutResponseData> {
}

/** Backend response type: HealthResponse. */
export type RouterHealthGetResponse = import("@faiber/sdk-core").ServiceHealthResponse;

/** Backend response type: infera_flow_sdk::FlowIntegrationResponse. */
export type IntegrationFlowIntegrationShowGetResponse = import("./contracts.types.js").ModulesFlowIntegrationResponse;
