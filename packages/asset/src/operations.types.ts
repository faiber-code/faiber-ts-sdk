import type { ApiEnvelope, BackendJson, JsonObject, JsonValue, QueryParams, QueryValue } from "@faiber/sdk-core";

/** Generated route contracts. Dynamic payload members remain JSON-safe and are documented with their Rust source type. */
/** Backend response type: HealthResponse. */
export type RouterStatusRouteGetResponse = import("@faiber/sdk-core").ServiceHealthResponse;

/** Backend response type: utoipa::openapi::OpenApi. */
export type RouterOpenapiJsonGetResponse = import("@faiber/sdk-core").ServiceOpenApiDocument;

/** Backend query type: ActionListQuery. */
export interface ActionActionsIndexGetQuery extends QueryParams {
  "page[number]"?: number | null | string;
  "page[size]"?: number | null | string;
  "search"?: string | null;
}
/** Backend response type: PagedResult<ActionResponse>. */
export type ActionActionsIndexGetResponse = import("./contracts.types.js").AssetActionPageResponse;

/** Backend request type: CreateActionRequest. */
export type ActionActionsCreatePostInput = import("./contracts.types.js").AssetActionCreateInput;
/** Backend response type: ActionResponse. */
export type ActionActionsCreatePostResponse = import("./contracts.types.js").AssetActionRecordResponse;

/** Backend response type: (). */
export type ActionActionsDeleteDeleteResponse = import("./contracts.types.js").AssetEmptyDataResponse;

/** Backend response type: ActionResponse. */
export type ActionActionsShowGetResponse = import("./contracts.types.js").AssetActionRecordResponse;

/** Backend request type: UpdateActionRequest. */
export type ActionActionsUpdatePatchInput = import("./contracts.types.js").AssetActionUpdateInput;
/** Backend response type: ActionResponse. */
export type ActionActionsUpdatePatchResponse = import("./contracts.types.js").AssetActionRecordResponse;

/** Backend request type: CompleteActionRequest. */
export interface ActionActionsCompletePostInput extends JsonObject {
  "action_name": string;
  "profile_id": string;
  "event_id"?: string | null;
  "subject_type"?: string | null;
  "subject_id"?: string | null;
  "value"?: string | number | null;
  "metadata"?: JsonValue | null;
  "occurred_at"?: string | null;
}
/** Backend response type: crate::reward::engine::CompleteActionResult. */
export type ActionActionsCompletePostResponseDataGrantsAssetType = "coin" | "badge" | "xp" | "charge" | "gem";
export interface ActionActionsCompletePostResponseDataGrants extends JsonObject {
  "asset_id": string;
  "asset_name": string;
  "asset_type": ActionActionsCompletePostResponseDataGrantsAssetType;
  "subject_type": string;
  "subject_id": string | null;
  "quantity": string;
}
export interface ActionActionsCompletePostResponseDataBadgeUpgrades extends JsonObject {
  "asset_id": string;
  "asset_name": string;
  "from_level": number;
  "to_level": number;
  "quantity": string;
}
export interface ActionActionsCompletePostResponseData extends JsonObject {
  "action_log_id": string;
  "action_count": number;
  "consecutive_days": number;
  "duplicate": boolean;
  "daily_cap_applied": boolean;
  "grants": ActionActionsCompletePostResponseDataGrants[];
  "badge_upgrades": ActionActionsCompletePostResponseDataBadgeUpgrades[];
}
export interface ActionActionsCompletePostResponse extends ApiEnvelope<ActionActionsCompletePostResponseData> {
}

/** Backend response type: Vec<methods::PlanProduct>. */
export interface WalletBillingAdminPlanProductsIndexGetResponseItem extends JsonObject {
  "tier": string;
  "name": string;
  "description": string | null;
  "price": string;
  "currency": string;
  "duration_days": number;
  "points": string;
  "storage_gb": number;
  "product_id": string | null;
  "metadata": JsonValue;
  "status": number;
}
export interface WalletBillingAdminPlanProductsIndexGetResponse extends ApiEnvelope<WalletBillingAdminPlanProductsIndexGetResponseItem[]> {
}

/** Backend request type: AdminPlanProductBody. */
export interface WalletBillingAdminPlanProductsUpdatePutInput extends JsonObject {
  "tier": string;
  "name": string;
  "description"?: string | null;
  "price": string | number;
  "currency"?: string;
  "duration_days": number;
  "points": string | number;
  "storage_gb": number;
  "product_id"?: string | null;
  "metadata"?: JsonValue;
  "status"?: number;
}
/** Backend response type: methods::PlanProduct. */
export interface WalletBillingAdminPlanProductsUpdatePutResponseData extends JsonObject {
  "tier": string;
  "name": string;
  "description": string | null;
  "price": string;
  "currency": string;
  "duration_days": number;
  "points": string;
  "storage_gb": number;
  "product_id": string | null;
  "metadata": JsonValue;
  "status": number;
}
export interface WalletBillingAdminPlanProductsUpdatePutResponse extends ApiEnvelope<WalletBillingAdminPlanProductsUpdatePutResponseData> {
}

/** Backend response type: APIEmptyResponse. */
export interface WalletBillingAdminPlanProductsDeleteDeleteResponseData extends JsonObject {
  "status": string;
  "message": string;
}
export type WalletBillingAdminPlanProductsDeleteDeleteResponse = WalletBillingAdminPlanProductsDeleteDeleteResponseData;

/** Backend response type: UnitPrices. */
export interface SandboxBillingAdminPricesGetResponseData extends JsonObject {
  "cpu_millicore_hour": string;
  "ram_mb_hour": string;
  "disk_mb_hour": string;
  "currency": string;
}
export interface SandboxBillingAdminPricesGetResponse extends ApiEnvelope<SandboxBillingAdminPricesGetResponseData> {
}

/** Backend request type: UnitPrices. */
export interface SandboxBillingAdminPricesUpdatePutInput extends JsonObject {
  "cpu_millicore_hour": string | number;
  "ram_mb_hour": string | number;
  "disk_mb_hour": string | number;
  "currency": string;
}
/** Backend response type: UnitPrices. */
export interface SandboxBillingAdminPricesUpdatePutResponseData extends JsonObject {
  "cpu_millicore_hour": string;
  "ram_mb_hour": string;
  "disk_mb_hour": string;
  "currency": string;
}
export interface SandboxBillingAdminPricesUpdatePutResponse extends ApiEnvelope<SandboxBillingAdminPricesUpdatePutResponseData> {
}

/** Backend request type: AdminProjectPricingInput. */
export interface SandboxBillingAdminProjectPricingOverridePutInput extends JsonObject {
  "monthly_price_override"?: string | number | null;
}
/** Backend response type: AllocationView. */
export type SandboxBillingAdminProjectPricingOverridePutResponseData = import("./contracts.types.js").AssetSandboxAllocation;
export type SandboxBillingAdminProjectPricingOverridePutResponse = import("./contracts.types.js").AssetSandboxAllocationResponse;

/** Backend request type: AdminFinancialOwnerInput. */
export interface SandboxBillingAdminProjectFinancialOwnerPutInput extends JsonObject {
  "current_profile_id": string;
  "financial_owner_user_id": string;
}
/** Backend response type: APIEmptyResponse. */
export interface SandboxBillingAdminProjectFinancialOwnerPutResponseData extends JsonObject {
  "status": string;
  "message": string;
}
export type SandboxBillingAdminProjectFinancialOwnerPutResponse = SandboxBillingAdminProjectFinancialOwnerPutResponseData;

/** Backend query type: AdminSubscriptionListQuery. */
export interface WalletBillingAdminSubscriptionsIndexGetQuery extends QueryParams {
  "page[number]"?: number | null | string;
  "page[size]"?: number | null | string;
  "project"?: string | null;
  "profile_id"?: string | null;
  "search"?: string | null;
}
/** Backend response type: PagedResult<SubscriptionDTO>. */
export interface WalletBillingAdminSubscriptionsIndexGetResponseItem extends JsonObject {
  "id": string;
  "profile_id": string;
  "project": string;
  "service_name": string;
  "period": string;
  "unit_price": string;
  "currency": string;
  "status": string;
  "purchase_id": string | null;
  "current_period_start": string | null;
  "current_period_end": string | null;
  "next_charge_at": string | null;
  "created_at": string;
  "updated_at": string;
}
export interface WalletBillingAdminSubscriptionsIndexGetResponsePageMeta extends JsonObject {
  "page": number;
  "page_size": number;
  "total_items": number;
  "total_pages": number;
}
export interface WalletBillingAdminSubscriptionsIndexGetResponseData extends JsonObject {
  "data": WalletBillingAdminSubscriptionsIndexGetResponseItem[];
  "meta": WalletBillingAdminSubscriptionsIndexGetResponsePageMeta;
}
export interface WalletBillingAdminSubscriptionsIndexGetResponse extends ApiEnvelope<WalletBillingAdminSubscriptionsIndexGetResponseData> {
}

/** Backend query type: GiftQuery. */
export interface TrialGiftsListGetQuery extends QueryParams {
  "page"?: number | null;
  "per_page"?: number | null;
  "search"?: string | null;
}
/** Backend response type: raw-response. */
export type TrialGiftsListGetResponse = import("./contracts.types.js").ProductTrialGiftPageResponse;

/** Backend request type: GiftWrite. */
export type TrialGiftsCreatePostInput = import("./contracts.types.js").ProductTrialGiftCreateInput;
/** Backend response type: raw-response. */
export type TrialGiftsCreatePostResponse = import("./contracts.types.js").ProductTrialGiftResponse;

/** Backend response type: raw-response. */
export type TrialGiftsShowGetResponse = import("./contracts.types.js").ProductTrialGiftResponse;

/** Backend request type: GiftWrite. */
export type TrialGiftsUpdatePutInput = import("./contracts.types.js").ProductTrialGiftWriteInput;
/** Backend response type: raw-response. */
export type TrialGiftsUpdatePutResponse = import("./contracts.types.js").ProductTrialGiftResponse;

/** Backend response type: raw-response. */
export type TrialGiftsCopyTokenGetResponse = import("./contracts.types.js").ProductGiftTokenResponse;

/** Backend response type: raw-response. */
export type TrialGiftsProductsGetResponse = import("./contracts.types.js").ProductGiftAdaptersResponse;

/** Backend response type: Vec<methods::AdminUserPlan>. */
export interface WalletBillingAdminUserPlansIndexGetResponseItem extends JsonObject {
  "profileId": string;
  "tier": string;
  "expiresAt": string | null;
  "daysRemaining": number;
  "enabled": boolean;
}
export interface WalletBillingAdminUserPlansIndexGetResponse extends ApiEnvelope<WalletBillingAdminUserPlansIndexGetResponseItem[]> {
}

/** Backend response type: APIEmptyResponse. */
export interface WalletBillingAdminUserPlanDeleteDeleteResponseData extends JsonObject {
  "status": string;
  "message": string;
}
export type WalletBillingAdminUserPlanDeleteDeleteResponse = WalletBillingAdminUserPlanDeleteDeleteResponseData;

/** Backend request type: AdminUserPlanBody. */
export interface WalletBillingAdminUserPlanUpdatePutInput extends JsonObject {
  "tier": string;
  "days"?: number;
}
/** Backend response type: methods::AdminUserPlan. */
export interface WalletBillingAdminUserPlanUpdatePutResponseData extends JsonObject {
  "profileId": string;
  "tier": string;
  "expiresAt": string | null;
  "daysRemaining": number;
  "enabled": boolean;
}
export interface WalletBillingAdminUserPlanUpdatePutResponse extends ApiEnvelope<WalletBillingAdminUserPlanUpdatePutResponseData> {
}

/** Backend response type: methods::AdminUserPlan. */
export interface WalletBillingAdminUserPlanDisablePutResponseData extends JsonObject {
  "profileId": string;
  "tier": string;
  "expiresAt": string | null;
  "daysRemaining": number;
  "enabled": boolean;
}
export interface WalletBillingAdminUserPlanDisablePutResponse extends ApiEnvelope<WalletBillingAdminUserPlanDisablePutResponseData> {
}

/** Backend query type: AdminWalletQuery. */
export interface WalletBillingAdminUserWalletShowGetQuery extends QueryParams {
  "limit"?: number | null;
}
/** Backend response type: AdminWalletSnapshot. */
export interface WalletBillingAdminUserWalletShowGetResponseDataWallet extends JsonObject {
  "profile_id": string;
  "balance": string;
  "currency": string;
}
export interface WalletBillingAdminUserWalletShowGetResponseDataTransactions extends JsonObject {
  "id": string;
  "profile_id": string;
  "direction": string;
  "amount": string;
  "reason": string;
  "ref_type": string | null;
  "ref_id": string | null;
  "balance_after": string;
  "created_at": string;
}
export interface WalletBillingAdminUserWalletShowGetResponseData extends JsonObject {
  "wallet": WalletBillingAdminUserWalletShowGetResponseDataWallet;
  "transactions": WalletBillingAdminUserWalletShowGetResponseDataTransactions[];
}
export interface WalletBillingAdminUserWalletShowGetResponse extends ApiEnvelope<WalletBillingAdminUserWalletShowGetResponseData> {
}

/** Backend request type: AdminWalletAdjustmentRequest. */
export interface WalletBillingAdminUserWalletAdjustPostInput extends JsonObject {
  "direction"?: string;
  "amount": string | number;
  "reason": string;
}
/** Backend response type: AdminWalletSnapshot. */
export interface WalletBillingAdminUserWalletAdjustPostResponseDataWallet extends JsonObject {
  "profile_id": string;
  "balance": string;
  "currency": string;
}
export interface WalletBillingAdminUserWalletAdjustPostResponseDataTransactions extends JsonObject {
  "id": string;
  "profile_id": string;
  "direction": string;
  "amount": string;
  "reason": string;
  "ref_type": string | null;
  "ref_id": string | null;
  "balance_after": string;
  "created_at": string;
}
export interface WalletBillingAdminUserWalletAdjustPostResponseData extends JsonObject {
  "wallet": WalletBillingAdminUserWalletAdjustPostResponseDataWallet;
  "transactions": WalletBillingAdminUserWalletAdjustPostResponseDataTransactions[];
}
export interface WalletBillingAdminUserWalletAdjustPostResponse extends ApiEnvelope<WalletBillingAdminUserWalletAdjustPostResponseData> {
}

/** Backend request type: ReserveAiUsageRequest. */
export interface AiBillingReservePostInput extends JsonObject {
  "external_id": string;
  "kind": string;
  "model": string;
  "amount": string | number;
  "currency": string;
  "metadata"?: JsonValue;
}
/** Backend response type: AiReservationResponse. */
export interface AiBillingReservePostResponseData extends JsonObject {
  "id": string;
  "external_id": string;
  "kind": string;
  "model": string;
  "reserved_amount": string;
  "settled_amount": string | null;
  "currency": string;
  "status": string;
  "metadata": JsonValue;
}
export interface AiBillingReservePostResponse extends ApiEnvelope<AiBillingReservePostResponseData> {
}

/** Backend response type: AiReservationResponse. */
export interface AiBillingReleasePostResponseData extends JsonObject {
  "id": string;
  "external_id": string;
  "kind": string;
  "model": string;
  "reserved_amount": string;
  "settled_amount": string | null;
  "currency": string;
  "status": string;
  "metadata": JsonValue;
}
export interface AiBillingReleasePostResponse extends ApiEnvelope<AiBillingReleasePostResponseData> {
}

/** Backend request type: SettleAiUsageRequest. */
export interface AiBillingSettlePostInput extends JsonObject {
  "actual_amount": string | number;
  "currency": string;
  "metadata"?: JsonValue;
}
/** Backend response type: AiReservationResponse. */
export interface AiBillingSettlePostResponseData extends JsonObject {
  "id": string;
  "external_id": string;
  "kind": string;
  "model": string;
  "reserved_amount": string;
  "settled_amount": string | null;
  "currency": string;
  "status": string;
  "metadata": JsonValue;
}
export interface AiBillingSettlePostResponse extends ApiEnvelope<AiBillingSettlePostResponseData> {
}

/** Backend query type: AssetListQuery. */
export interface CatalogAssetsIndexGetQuery extends QueryParams {
  "page[number]"?: number | null | string;
  "page[size]"?: number | null | string;
  "asset_type"?: string | null;
  "search"?: string | null;
}
/** Backend response type: PagedResult<AssetResponse>. */
export type CatalogAssetsIndexGetResponseItemAssetType = "coin" | "badge" | "xp" | "charge" | "gem";
export interface CatalogAssetsIndexGetResponseItem extends JsonObject {
  "revision": string;
  "id": string;
  "name": string;
  "title": string | null;
  "description": string | null;
  "subject_type": string;
  "metadata": JsonValue;
  "asset_type": CatalogAssetsIndexGetResponseItemAssetType;
  "max_quantity": string;
  "status": number;
}
export interface CatalogAssetsIndexGetResponsePageMeta extends JsonObject {
  "page": number;
  "page_size": number;
  "total_items": number;
  "total_pages": number;
}
export interface CatalogAssetsIndexGetResponseData extends JsonObject {
  "data": CatalogAssetsIndexGetResponseItem[];
  "meta": CatalogAssetsIndexGetResponsePageMeta;
}
export interface CatalogAssetsIndexGetResponse extends ApiEnvelope<CatalogAssetsIndexGetResponseData> {
}

/** Backend request type: CreateAssetRequest. */
export type CatalogAssetsCreatePostInputAssetType = "coin" | "badge" | "xp" | "charge" | "gem";
export interface CatalogAssetsCreatePostInput extends JsonObject {
  "name": string;
  "title"?: string | null;
  "description"?: string | null;
  "subject_type"?: string | null;
  "metadata"?: JsonValue | null;
  "asset_type": CatalogAssetsCreatePostInputAssetType;
  "max_quantity"?: string | number | null;
  "status"?: number | null;
}
/** Backend response type: AssetResponse. */
export type CatalogAssetsCreatePostResponseDataAssetType = "coin" | "badge" | "xp" | "charge" | "gem";
export interface CatalogAssetsCreatePostResponseData extends JsonObject {
  "revision": string;
  "id": string;
  "name": string;
  "title": string | null;
  "description": string | null;
  "subject_type": string;
  "metadata": JsonValue;
  "asset_type": CatalogAssetsCreatePostResponseDataAssetType;
  "max_quantity": string;
  "status": number;
}
export interface CatalogAssetsCreatePostResponse extends ApiEnvelope<CatalogAssetsCreatePostResponseData> {
}

/** Backend response type: (). */
export type CatalogAssetsDeleteDeleteResponse = import("./contracts.types.js").AssetEmptyDataResponse;

/** Backend response type: AssetResponse. */
export type CatalogAssetsShowGetResponseDataAssetType = "coin" | "badge" | "xp" | "charge" | "gem";
export interface CatalogAssetsShowGetResponseData extends JsonObject {
  "revision": string;
  "id": string;
  "name": string;
  "title": string | null;
  "description": string | null;
  "subject_type": string;
  "metadata": JsonValue;
  "asset_type": CatalogAssetsShowGetResponseDataAssetType;
  "max_quantity": string;
  "status": number;
}
export interface CatalogAssetsShowGetResponse extends ApiEnvelope<CatalogAssetsShowGetResponseData> {
}

/** Backend request type: UpdateAssetRequest. */
export interface CatalogAssetsUpdatePatchInput extends JsonObject {
  "name"?: string | null;
  "title"?: string | null;
  "description"?: string | null;
  "subject_type"?: string | null;
  "metadata"?: JsonValue | null;
  "max_quantity"?: string | number | null;
  "status"?: number | null;
}
/** Backend response type: AssetResponse. */
export type CatalogAssetsUpdatePatchResponseDataAssetType = "coin" | "badge" | "xp" | "charge" | "gem";
export interface CatalogAssetsUpdatePatchResponseData extends JsonObject {
  "revision": string;
  "id": string;
  "name": string;
  "title": string | null;
  "description": string | null;
  "subject_type": string;
  "metadata": JsonValue;
  "asset_type": CatalogAssetsUpdatePatchResponseDataAssetType;
  "max_quantity": string;
  "status": number;
}
export interface CatalogAssetsUpdatePatchResponse extends ApiEnvelope<CatalogAssetsUpdatePatchResponseData> {
}

/** Backend response type: BankSummaryResponse. */
export interface BankBankSummaryShowGetResponseData extends JsonObject {
  "bank_value_sum": string;
}
export interface BankBankSummaryShowGetResponse extends ApiEnvelope<BankBankSummaryShowGetResponseData> {
}

/** Backend query type: BankTransactionListQuery. */
export interface BankBankTransactionsIndexGetQuery extends QueryParams {
  "page[number]"?: number | null | string;
  "page[size]"?: number | null | string;
  "profile_id"?: string | null;
  "bank_transaction_type"?: QueryValue | null;
  "search"?: string | null;
}
/** Backend response type: PagedResult<BankTransactionResponse>. */
export type BankBankTransactionsIndexGetResponseItemBankTransactionType = "Deposit" | "Withdraw" | "Refund";
export interface BankBankTransactionsIndexGetResponseItem extends JsonObject {
  "id": string;
  "profile_id": string;
  "profile_name": string | null;
  "bank_id": string;
  "bank_transaction_type": BankBankTransactionsIndexGetResponseItemBankTransactionType;
  "amount": string;
  "metadata": JsonValue;
  "status": number;
  "created_at": string;
  "profile_deposit_total": string;
}
export interface BankBankTransactionsIndexGetResponsePageMeta extends JsonObject {
  "page": number;
  "page_size": number;
  "total_items": number;
  "total_pages": number;
}
export interface BankBankTransactionsIndexGetResponseData extends JsonObject {
  "data": BankBankTransactionsIndexGetResponseItem[];
  "meta": BankBankTransactionsIndexGetResponsePageMeta;
}
export interface BankBankTransactionsIndexGetResponse extends ApiEnvelope<BankBankTransactionsIndexGetResponseData> {
}

/** Backend request type: CreateBankTransactionRequest. */
export interface BankBankTransactionsCreatePostInput extends JsonObject {
  "amount": string | number;
  "profile_id": string;
  "bank_id"?: string | null;
  "metadata"?: JsonValue | null;
}
/** Backend response type: entity::bank_transaction::Model. */
export type BankBankTransactionsCreatePostResponseDataBankTransactionType = "Deposit" | "Withdraw" | "Refund";
export interface BankBankTransactionsCreatePostResponseData extends JsonObject {
  "id": string;
  "bank_id": string;
  "bank_transaction_type": BankBankTransactionsCreatePostResponseDataBankTransactionType;
  "amount": string;
  "metadata": JsonValue;
  "profile_id": string;
  "status": number;
  "created_at": string;
  "deleted_at": string | null;
}
export interface BankBankTransactionsCreatePostResponse extends ApiEnvelope<BankBankTransactionsCreatePostResponseData> {
}

/** Backend response type: api. */
export type BankShowGetResponse = Awaited<ReturnType<import("./statement.js").AssetStatementApi["show"]>>["data"];

/** Backend request type: Filters. */
export type BankListPostInputKind = "Deposit" | "Withdraw" | "Refund";
export interface BankListPostInput extends JsonObject {
  "page"?: number | null;
  "size"?: number | null;
  "from"?: string | null;
  "before"?: string | null;
  "kind"?: BankListPostInputKind | null;
  "profile_id"?: string | null;
  "bank_id"?: string | null;
  "posted"?: boolean | null;
  "q"?: string | null;
}
/** Backend response type: api. */
export type BankListPostResponse = Awaited<ReturnType<import("./statement.js").AssetStatementApi["list"]>>["data"];

/** Backend request type: Filters. */
export type BankSearchPostInputKind = "Deposit" | "Withdraw" | "Refund";
export interface BankSearchPostInput extends JsonObject {
  "page"?: number | null;
  "size"?: number | null;
  "from"?: string | null;
  "before"?: string | null;
  "kind"?: BankSearchPostInputKind | null;
  "profile_id"?: string | null;
  "bank_id"?: string | null;
  "posted"?: boolean | null;
  "q"?: string | null;
}
/** Backend response type: api. */
export type BankSearchPostResponse = Awaited<ReturnType<import("./statement.js").AssetStatementApi["search"]>>["data"];

/** Backend response type: crate::charge::models::ChargeSettingsResponse. */
export type ChargeChargeSettingsShowGetResponse = import("./contracts.types.js").AssetChargeSettingsResponse;

/** Backend request type: UpdateChargeSettingsRequest. */
export type ChargeChargeSettingsUpdatePatchInput = import("./contracts.types.js").AssetChargeSettingsInput;
/** Backend response type: crate::charge::models::ChargeSettingsResponse. */
export type ChargeChargeSettingsUpdatePatchResponse = import("./contracts.types.js").AssetChargeSettingsResponse;

/** Backend response type: api. */
export type ClubOptionsGetResponse = Awaited<ReturnType<import("./club.js").AssetClubApi["giftOptions"]>>["data"];

/** Backend query type: Filters. */
export interface ClubListGetQuery extends QueryParams {
  "page_number"?: number | null;
  "limit"?: number | null;
  "q"?: string | null;
}
/** Backend response type: api. */
export type ClubListGetResponse = Awaited<ReturnType<import("./club.js").AssetClubApi["gifts"]>>["data"];

/** Backend request type: New. */
export interface ClubCreatePostInput extends JsonObject {
  "request_id": string;
  "action_id": string;
  "fingerprint": string;
  "label": string;
  "capacity": number;
  "expires_at": string;
}
/** Backend response type: api. */
export type ClubCreatePostResponse = Awaited<ReturnType<import("./club.js").AssetClubApi["createGift"]>>["data"];

/** Backend response type: api. */
export type ClubDetailGetResponse = Awaited<ReturnType<import("./club.js").AssetClubApi["gift"]>>["data"];

/** Backend request type: Edit. */
export interface ClubUpdatePatchInput extends JsonObject {
  "expected_revision": number;
  "label": string;
  "active": boolean;
  "capacity": number;
  "expires_at": string;
}
/** Backend response type: api. */
export type ClubUpdatePatchResponse = Awaited<ReturnType<import("./club.js").AssetClubApi["editGift"]>>["data"];

/** Backend request type: Rotate. */
export interface ClubRotatePostInput extends JsonObject {
  "expected_revision": number;
}
/** Backend response type: api. */
export type ClubRotatePostResponse = Awaited<ReturnType<import("./club.js").AssetClubApi["rotateGift"]>>["data"];

/** Backend query type: Members. */
export interface ClubMembersGetQuery extends QueryParams {
  "page_number"?: number | null;
  "limit"?: number | null;
  "min_xp"?: string | number | null;
  "max_xp"?: string | number | null;
  "asset_id"?: string | null;
  "profile_id"?: string | null;
}
/** Backend response type: api. */
export type ClubMembersGetResponse = Awaited<ReturnType<import("./club.js").AssetClubApi["members"]>>["data"];

/** Backend response type: api. */
export type ClubMemberGetResponse = Awaited<ReturnType<import("./club.js").AssetClubApi["member"]>>["data"];

/** Backend request type: Example. */
export type ClubPreviewPostInput = import("./types.js").EconomyPreviewInput;
/** Backend response type: api. */
export type ClubPreviewPostResponse = Awaited<ReturnType<import("./club.js").AssetClubApi["preview"]>>["data"];

/** Backend query type: Range. */
export interface ClubStatisticsGetQuery extends QueryParams {
  "edges": string;
}
/** Backend response type: api. */
export type ClubStatisticsGetResponse = Awaited<ReturnType<import("./club.js").AssetClubApi["statistics"]>>["data"];

/** Backend response type: CoinSettingsResponse. */
export interface BankCoinSettingsShowGetResponseData extends JsonObject {
  "configured": boolean;
  "id": string;
  "total_coins": string;
  "coins_remaining": string;
  "allocation_percent": string;
  "bank_value_sum": string;
  "coin_unit_value": string;
  "allocated_coins": string;
}
export interface BankCoinSettingsShowGetResponse extends ApiEnvelope<BankCoinSettingsShowGetResponseData> {
}

/** Backend request type: UpdateCoinSettingsRequest. */
export interface BankCoinSettingsUpdatePatchInput extends JsonObject {
  "total_coins"?: string | number | null;
  "allocation_percent"?: string | number | null;
}
/** Backend response type: CoinSettingsResponse. */
export interface BankCoinSettingsUpdatePatchResponseData extends JsonObject {
  "configured": boolean;
  "id": string;
  "total_coins": string;
  "coins_remaining": string;
  "allocation_percent": string;
  "bank_value_sum": string;
  "coin_unit_value": string;
  "allocated_coins": string;
}
export interface BankCoinSettingsUpdatePatchResponse extends ApiEnvelope<BankCoinSettingsUpdatePatchResponseData> {
}

/** Backend query type: DashboardQuery. */
export interface DashboardDashboardShowGetQuery extends QueryParams {
  "month"?: string | null;
}
/** Backend response type: DashboardResponse. */
export interface DashboardDashboardShowGetResponseData extends JsonObject {
  "configured": boolean;
  "month": string;
  "coins_available": string;
  "coins_owned_by_users": string;
  "total_coins": string;
  "bank_value_sum": string;
  "coin_unit_price": string;
  "month_budget_balance": string;
  "month_bank_transactions_count": number;
  "month_actions_count": number;
}
export interface DashboardDashboardShowGetResponse extends ApiEnvelope<DashboardDashboardShowGetResponseData> {
}

/** Backend query type: super::models::LedgerRange. */
export interface DashboardLedgerGetQuery extends QueryParams {
  "edges": string;
}
/** Backend response type: serde_json::Value. */
export type DashboardLedgerGetResponse = Awaited<ReturnType<import("./index.js").AssetApi["ledgerReport"]>>["data"];

/** Backend response type: Value. */
export type DoDoxAuditGetResponse = Awaited<ReturnType<import("./do-dox.js").DoEconomyApi["audit"]>>["data"];

/** Backend request type: MarketingFund. */
export type DoDoxMarketingFundPostInput = Parameters<import("./do-dox.js").DoEconomyApi["fundCampaign"]>[0];
/** Backend response type: Value. */
export type DoDoxMarketingFundPostResponse = Awaited<ReturnType<import("./do-dox.js").DoEconomyApi["fundCampaign"]>>["data"];

/** Backend response type: Value. */
export type DoDoxGetPolicyGetResponse = Awaited<ReturnType<import("./do-dox.js").DoEconomyApi["policy"]>>["data"];

/** Backend request type: PolicyEdit. */
export type DoDoxSavePolicyPutInput = Parameters<import("./do-dox.js").DoEconomyApi["savePolicy"]>[0];
/** Backend response type: Value. */
export type DoDoxSavePolicyPutResponse = Awaited<ReturnType<import("./do-dox.js").DoEconomyApi["savePolicy"]>>["data"];

/** Backend request type: RiskEdit. */
export type DoDoxRiskPostInput = Parameters<import("./do-dox.js").DoEconomyApi["setRisk"]>[0];
/** Backend response type: Value. */
export type DoDoxRiskPostResponse = Awaited<ReturnType<import("./do-dox.js").DoEconomyApi["setRisk"]>>["data"];

/** Backend response type: Capabilities. */
export type EconomyCapabilitiesGetResponse = import("./types.js").EconomyCapabilitiesResponse;

/** Backend request type: CommandEnvelope. */
export type EconomyCommandPostInput = import("./types.js").EconomyOperatorCommand;
/** Backend response type: CommandResult. */
export type EconomyCommandPostResponse = import("./types.js").EconomyCommandResponse;

/** Backend query type: JournalQuery. */
export interface EconomyJournalGetQuery extends QueryParams {
  "after"?: number | null;
  "before"?: number | null;
  "descending"?: boolean | null;
  "limit"?: number | null;
}
/** Backend response type: Vec<Value>. */
export type EconomyJournalGetResponse = import("./types.js").EconomyJournalResponse;

/** Backend query type: LeaderboardQuery. */
export interface EconomyLeaderboardsGetQuery extends QueryParams {
  "role": string;
  "period_id": string;
  "limit"?: number | null;
}
/** Backend response type: Vec<LeaderboardEntry>. */
export type EconomyLeaderboardsGetResponse = import("./types.js").EconomyLeaderboardResponse;

/** Backend response type: Vec<ObjectRecord>. */
export type EconomyMeGetResponse = import("./types.js").EconomyObjectsResponse;

/** Backend query type: JournalQuery. */
export interface EconomyMyHistoryGetQuery extends QueryParams {
  "after"?: number | null;
  "before"?: number | null;
  "descending"?: boolean | null;
  "limit"?: number | null;
}
/** Backend response type: Vec<Value>. */
export type EconomyMyHistoryGetResponse = import("./types.js").EconomyHistoryResponse;

/** Backend request type: PurchaseInput. */
export type EconomyPurchasePostInput = import("./types.js").EconomyPurchaseInput;
/** Backend response type: CommandResult. */
export type EconomyPurchasePostResponse = import("./types.js").EconomyCommandResponse;

/** Backend request type: PreviewInput. */
export type EconomyPreviewPostInput = import("./types.js").EconomyPreviewInput;
/** Backend response type: CommandResult. */
export type EconomyPreviewPostResponse = import("./types.js").EconomyCommandResponse;

/** Backend request type: CreditInput. */
export type EconomyCreditPostInput = import("./types.js").EconomyCreditInput;
/** Backend response type: CommandResult. */
export type EconomyCreditPostResponse = import("./types.js").EconomyCreditResponse;

/** Backend query type: ObjectQuery. */
export interface EconomyObjectsGetQuery extends QueryParams {
  "object_key"?: string | null;
  "profile_id"?: string | null;
  "scope_id"?: string | null;
  "limit"?: number | null;
  "offset"?: number | null;
}
/** Backend response type: Vec<ObjectRecord>. */
export type EconomyObjectsGetResponse = import("./types.js").EconomyObjectsResponse;

/** Backend response type: Value. */
export type EconomyPolicyGetGetResponse = import("./types.js").EconomyPolicyResponse;

/** Backend request type: EconomyPolicy. */
export type EconomyPolicyPutPutInput = import("./types.js").EconomyPolicy;
/** Backend response type: EconomyPolicy. */
export type EconomyPolicyPutPutResponse = import("./economy.types.js").EconomyPolicyUpdateResponse;

/** Backend response type: ValuationResponse. */
export type EconomyValuationGetResponse = import("./types.js").EconomyValuationResponse;

/** Backend response type: Value. */
export type GameEscrowShowGetResponse = import("./contracts.types.js").AssetEscrowResponse;

/** Backend response type: Value. */
export type GameEscrowRefundPostResponse = import("./contracts.types.js").AssetEscrowResponse;

/** Backend request type: SettleRequest. */
export interface GameEscrowSettlePostInput extends JsonObject {
  "winnerIds": string[];
  "burnBasisPoints"?: number;
}
/** Backend response type: Value. */
export type GameEscrowSettlePostResponse = import("./contracts.types.js").AssetEscrowResponse;

/** Backend request type: FundRequest. */
export interface GameEscrowFundPostInputPlayers extends JsonObject {
  "profileId": string;
  "amount": string | number;
}
export interface GameEscrowFundPostInput extends JsonObject {
  "matchId": string;
  "players": GameEscrowFundPostInputPlayers[];
}
/** Backend response type: Value. */
export type GameEscrowFundPostResponse = import("./contracts.types.js").AssetEscrowResponse;

/** Backend response type: crate::integration::models::IntegrationDocsResponse. */
export interface IntegrationIntegrationDocsShowGetResponseDataDirectEventsPayloadFields extends JsonObject {
  "name": string;
  "field_type": string;
  "required": boolean;
  "description": string;
}
export interface IntegrationIntegrationDocsShowGetResponseDataDirectEvents extends JsonObject {
  "event_name": string;
  "payload_fields": IntegrationIntegrationDocsShowGetResponseDataDirectEventsPayloadFields[];
}
export interface IntegrationIntegrationDocsShowGetResponseDataDirect extends JsonObject {
  "transport": string;
  "queue"?: string | null;
  "base_url"?: string | null;
  "broker_url_hint"?: string | null;
  "sample_profile_id"?: string | null;
  "events": IntegrationIntegrationDocsShowGetResponseDataDirectEvents[];
}
export interface IntegrationIntegrationDocsShowGetResponseDataSdk extends JsonObject {
  "event_name": string;
  "method": string;
  "language": string;
  "cargo_dep": string;
  "code": string;
}
export interface IntegrationIntegrationDocsShowGetResponseData extends JsonObject {
  "direct": IntegrationIntegrationDocsShowGetResponseDataDirect;
  "sdk": IntegrationIntegrationDocsShowGetResponseDataSdk[];
}
export interface IntegrationIntegrationDocsShowGetResponse extends ApiEnvelope<IntegrationIntegrationDocsShowGetResponseData> {
}

/** Backend response type: infera_flow_sdk::FlowIntegrationResponse. */
export type IntegrationFlowIntegrationShowGetResponse = import("./contracts.types.js").AssetFlowIntegrationResponse;

/** Backend response type: crate::integration::models::RabbitMqIntegrationResponse. */
export interface IntegrationRabbitmqIntegrationShowGetResponseDataEventsPayloadFields extends JsonObject {
  "name": string;
  "field_type": string;
  "required": boolean;
  "description": string;
}
export interface IntegrationRabbitmqIntegrationShowGetResponseDataEvents extends JsonObject {
  "event_name": string;
  "payload_fields": IntegrationRabbitmqIntegrationShowGetResponseDataEventsPayloadFields[];
}
export interface IntegrationRabbitmqIntegrationShowGetResponseData extends JsonObject {
  "queue": string;
  "broker_url_hint": string;
  "sample_profile_id": string;
  "events": IntegrationRabbitmqIntegrationShowGetResponseDataEvents[];
}
export interface IntegrationRabbitmqIntegrationShowGetResponse extends ApiEnvelope<IntegrationRabbitmqIntegrationShowGetResponseData> {
}

/** Backend request type: Account. */
export type ProfileAiCreditsBalanceRoutePostInput = import("./ledger-contracts.js").AssetAiCreditAccount;
/** Backend response type: Value. */
export type ProfileAiCreditsBalanceRoutePostResponse = import("./ledger-contracts.js").AssetCreditResponse<import("./ledger-contracts.js").AssetAiCreditBalance>;

/** Backend request type: Grant. */
export type ProfileAiCreditsGrantRoutePostInput = import("./ledger-contracts.js").AssetAiCreditGrant;
/** Backend response type: Value. */
export type ProfileAiCreditsGrantRoutePostResponse = import("./ledger-contracts.js").AssetCreditResponse<import("./ledger-contracts.js").AssetAiCreditBalance>;

/** Backend request type: Reconcile. */
export interface ProfileAiCreditsReconcileRoutePostInput extends JsonObject {
  "source": string;
  "revision": number;
  "profile_id": string;
  "target_rial": string | number;
}
/** Backend response type: Value. */
export type ProfileAiCreditsReconcileRoutePostResponse = {data:{plan_rial:string;topup_rial:string;reserved_rial:string;debt_rial:string;next_expiry:string|null;used_rial:string}};

/** Backend request type: Reserve. */
export type ProfileAiCreditsReserveRoutePostInput = import("./ledger-contracts.js").AssetAiCreditReserve;
/** Backend response type: Value. */
export type ProfileAiCreditsReserveRoutePostResponse = import("./ledger-contracts.js").AssetCreditResponse<import("./ledger-contracts.js").AssetAiCreditReservation>;

/** Backend request type: Settle. */
export type ProfileAiCreditsSettleRoutePostInput = import("./ledger-contracts.js").AssetAiCreditSettle;
/** Backend response type: Value. */
export type ProfileAiCreditsSettleRoutePostResponse = import("./ledger-contracts.js").AssetCreditResponse<import("./ledger-contracts.js").AssetAiCreditReservation>;

/** Backend response type: serde_json::Value. */
export type RouterBalanceGetResponse = import("./ledger-contracts.js").AssetBackupBalance;

/** Backend request type: Envelope. */
export type DoDoxCommandPostInput = import("./ledger-contracts.js").AssetRewardCommand;
/** Backend response type: Value. */
export type DoDoxCommandPostResponse = import("./do-dox.js").DoResponse<import("./ledger-contracts.js").AssetRewardReceipt>;

/** Backend request type: Read. */
export type DoDoxReadPostInput = import("./ledger-contracts.js").AssetRewardRead;
/** Backend response type: Value. */
export type DoDoxReadPostResponse = import("./do-dox.js").DoResponse<import("./ledger-contracts.js").AssetRewardReadResult>;

/** Backend response type: FinancialConfiguration. */
export type DoDoxFinancialConfigurationGetResponse = import("./do-dox.js").DoResponse<import("./ledger-contracts.js").AssetRewardReadiness>;

/** Backend request type: RefundRequest. */
export type DoDoxCreatePostInput = Parameters<import("./do-dox.js").DoRefundIntegrationApi["reserve"]>[0];
/** Backend response type: RefundReceipt. */
export type DoDoxCreatePostResponse = Awaited<ReturnType<import("./do-dox.js").DoRefundIntegrationApi["reserve"]>>["data"];

/** Backend response type: RefundReceipt. */
export type DoDoxReadGetResponse = Awaited<ReturnType<import("./do-dox.js").DoRefundIntegrationApi["receipt"]>>["data"];

/** Backend request type: PlanProduct. */
export type FitnessPublishPutInput = import("./contracts.types.js").FitnessAssetProductInput;
/** Backend response type: PlanProduct. */
export type FitnessPublishPutResponse = import("./contracts.types.js").FitnessAssetProductResponse;

/** Backend response type: Value. */
export type WalletBillingEntitlementGetResponse = ApiEnvelope<{tier:string;duration_days:number;amount_rial:number;receipt:import("./marketplace.js").MarketplaceReceipt}>;

/** Backend query type: LeaderboardQuery. */
export interface LeaderboardLeaderboardIndexGetQuery extends QueryParams {
  "profile_ids"?: string | null;
  "top"?: number | null;
  "neighbors"?: number | null;
}
/** Backend response type: LeaderboardResponse. */
export interface LeaderboardLeaderboardIndexGetResponseDataUser extends JsonObject {
  "id": string;
  "profile_id": string;
  "name": string | null;
  "level": number;
  "coin": string;
  "blue": string;
  "red": string;
  "green": string;
  "rank": number;
}
export interface LeaderboardLeaderboardIndexGetResponseDataTop extends JsonObject {
  "id": string;
  "profile_id": string;
  "name": string | null;
  "level": number;
  "coin": string;
  "blue": string;
  "red": string;
  "green": string;
  "rank": number;
}
export interface LeaderboardLeaderboardIndexGetResponseDataNeighbors extends JsonObject {
  "id": string;
  "profile_id": string;
  "name": string | null;
  "level": number;
  "coin": string;
  "blue": string;
  "red": string;
  "green": string;
  "rank": number;
}
export interface LeaderboardLeaderboardIndexGetResponseData extends JsonObject {
  "user": LeaderboardLeaderboardIndexGetResponseDataUser | null;
  "top": LeaderboardLeaderboardIndexGetResponseDataTop[];
  "neighbors": LeaderboardLeaderboardIndexGetResponseDataNeighbors[];
  "message": string | null;
}
export interface LeaderboardLeaderboardIndexGetResponse extends ApiEnvelope<LeaderboardLeaderboardIndexGetResponseData> {
}

/** Backend query type: PlanListQuery. */
export interface LlmUsagePlansIndexGetQuery extends QueryParams {
  "page[number]"?: number | null | string;
  "page[size]"?: number | null | string;
  "search"?: string | null;
}
/** Backend response type: PagedResult<PlanResponse>. */
export interface LlmUsagePlansIndexGetResponseItem extends JsonObject {
  "profile_id": string;
  "tier": string;
  "expires_at": string | null;
  "plan_points": string;
  "created_at": string;
  "updated_at": string;
}
export interface LlmUsagePlansIndexGetResponsePageMeta extends JsonObject {
  "page": number;
  "page_size": number;
  "total_items": number;
  "total_pages": number;
}
export interface LlmUsagePlansIndexGetResponseData extends JsonObject {
  "data": LlmUsagePlansIndexGetResponseItem[];
  "meta": LlmUsagePlansIndexGetResponsePageMeta;
}
export interface LlmUsagePlansIndexGetResponse extends ApiEnvelope<LlmUsagePlansIndexGetResponseData> {
}

/** Backend response type: (). */
export type LlmUsagePlanDeleteDeleteResponse = import("./contracts.types.js").AssetEmptyDataResponse;

/** Backend response type: PlanResponse. */
export interface LlmUsagePlanShowGetResponseData extends JsonObject {
  "profile_id": string;
  "tier": string;
  "expires_at": string | null;
  "plan_points": string;
  "created_at": string;
  "updated_at": string;
}
export interface LlmUsagePlanShowGetResponse extends ApiEnvelope<LlmUsagePlanShowGetResponseData> {
}

/** Backend request type: SetPlanRequest. */
export interface LlmUsagePlanSetPutInput extends JsonObject {
  "tier": string;
}
/** Backend response type: PlanResponse. */
export interface LlmUsagePlanSetPutResponseData extends JsonObject {
  "profile_id": string;
  "tier": string;
  "expires_at": string | null;
  "plan_points": string;
  "created_at": string;
  "updated_at": string;
}
export interface LlmUsagePlanSetPutResponse extends ApiEnvelope<LlmUsagePlanSetPutResponseData> {
}

/** Backend query type: AssetHistoryQuery. */
export interface WalletMeAssetHistoryGetQuery extends QueryParams {
  "page[number]"?: number | null | string;
  "page[size]"?: number | null | string;
  "asset"?: QueryValue | null;
  "asset_name"?: string | null;
  "earned_only"?: boolean | null;
}
/** Backend response type: crate::models::PagedResult<crate::logs::models::UserAssetLogResponse>. */
export type WalletMeAssetHistoryGetResponseItemAssetType = "coin" | "badge" | "xp" | "charge" | "gem";
export interface WalletMeAssetHistoryGetResponseItem extends JsonObject {
  "id": string;
  "profile_id": string;
  "action_id": string;
  "asset_id": string;
  "action_name": string | null;
  "action_title": string | null;
  "action_description": string | null;
  "asset_name": string | null;
  "asset_title": string | null;
  "asset_type": WalletMeAssetHistoryGetResponseItemAssetType | null;
  "subject_type": string;
  "subject_id": string | null;
  "quantity": string;
  "transaction_type": string;
  "created_at": string;
}
export interface WalletMeAssetHistoryGetResponsePageMeta extends JsonObject {
  "page": number;
  "page_size": number;
  "total_items": number;
  "total_pages": number;
}
export interface WalletMeAssetHistoryGetResponseData extends JsonObject {
  "data": WalletMeAssetHistoryGetResponseItem[];
  "meta": WalletMeAssetHistoryGetResponsePageMeta;
}
export interface WalletMeAssetHistoryGetResponse extends ApiEnvelope<WalletMeAssetHistoryGetResponseData> {
}

/** Backend response type: crate::wallet::models::UserWalletResponse. */
export interface WalletMeAssetsShowGetResponseDataCoin extends JsonObject {
  "asset_id": string;
  "asset_name": string;
  "title": string | null;
  "balance": string;
}
export interface WalletMeAssetsShowGetResponseDataXp extends JsonObject {
  "asset_id": string;
  "asset_name": string;
  "title": string | null;
  "balance": string;
}
export interface WalletMeAssetsShowGetResponseDataCharge extends JsonObject {
  "asset_id": string;
  "asset_name": string;
  "title": string | null;
  "balance": string;
}
export interface WalletMeAssetsShowGetResponseDataGems extends JsonObject {
  "asset_id": string;
  "asset_name": string;
  "title": string | null;
  "balance": string;
}
export interface WalletMeAssetsShowGetResponseDataBadges extends JsonObject {
  "asset_id": string;
  "asset_name": string;
  "title": string | null;
  "description": string | null;
  "subject_type": string;
  "metadata": JsonValue;
  "balance": string;
  "earned_at": string | null;
}
export interface WalletMeAssetsShowGetResponseData extends JsonObject {
  "profile_id": string;
  "coin": WalletMeAssetsShowGetResponseDataCoin;
  "xp": WalletMeAssetsShowGetResponseDataXp;
  "charge": WalletMeAssetsShowGetResponseDataCharge;
  "gems": WalletMeAssetsShowGetResponseDataGems[];
  "badges": WalletMeAssetsShowGetResponseDataBadges[];
  "max_charge"?: string | null;
  "recharge_period"?: string | null;
  "xp_to_next_rank"?: string | null;
}
export interface WalletMeAssetsShowGetResponse extends ApiEnvelope<WalletMeAssetsShowGetResponseData> {
}

/** Backend query type: SubjectBadgeQuery. */
export interface WalletMeBadgesShowGetQuery extends QueryParams {
  "subject_type"?: string | null;
  "subject_id"?: string | null;
}
/** Backend response type: crate::wallet::models::SubjectBadgesResponse. */
export interface WalletMeBadgesShowGetResponseDataBadges extends JsonObject {
  "asset_id": string;
  "asset_name": string;
  "title": string | null;
  "description": string | null;
  "subject_type": string;
  "metadata": JsonValue;
  "balance": string;
  "earned_at": string | null;
}
export interface WalletMeBadgesShowGetResponseData extends JsonObject {
  "profile_id": string;
  "subject_type": string;
  "subject_id": string | null;
  "badges": WalletMeBadgesShowGetResponseDataBadges[];
}
export interface WalletMeBadgesShowGetResponse extends ApiEnvelope<WalletMeBadgesShowGetResponseData> {
}

/** Backend query type: SubjectBadgeQuery. */
export interface WalletMeBadgeTodosShowGetQuery extends QueryParams {
  "subject_type"?: string | null;
  "subject_id"?: string | null;
}
/** Backend response type: crate::badge::models::BadgeTodoResponse. */
export interface WalletMeBadgeTodosShowGetResponseDataBadgesNextLevelRequirements extends JsonObject {
  "action_names": string[];
  "label": JsonValue | null;
  "current": number;
  "required": number;
  "complete": boolean;
}
export interface WalletMeBadgeTodosShowGetResponseDataBadgesNextLevel extends JsonObject {
  "level": number;
  "title": JsonValue | null;
  "description": JsonValue | null;
  "requirements": WalletMeBadgeTodosShowGetResponseDataBadgesNextLevelRequirements[];
  "complete": boolean;
}
export interface WalletMeBadgeTodosShowGetResponseDataBadges extends JsonObject {
  "asset_id": string;
  "asset_name": string;
  "title": string | null;
  "description": string | null;
  "subject_type": string;
  "current_level": number;
  "next_level": WalletMeBadgeTodosShowGetResponseDataBadgesNextLevel | null;
  "completed": boolean;
  "metadata": JsonValue;
}
export interface WalletMeBadgeTodosShowGetResponseData extends JsonObject {
  "profile_id": string;
  "subject_type": string;
  "subject_id": string | null;
  "badges": WalletMeBadgeTodosShowGetResponseDataBadges[];
}
export interface WalletMeBadgeTodosShowGetResponse extends ApiEnvelope<WalletMeBadgeTodosShowGetResponseData> {
}

/** Backend request type: Claim. */
export interface ClubRedeemPostInput extends JsonObject {
  "code": string;
}
/** Backend response type: api. */
export type ClubRedeemPostResponse = Awaited<ReturnType<import("./club.js").AssetClubApi["redeem"]>>["data"];

/** Backend query type: UsageQuery. */
export interface WalletMeLlmUsageGetQuery extends QueryParams {
  "range"?: string | null;
}
/** Backend response type: crate::llm_usage::models::UsageSummary. */
export interface WalletMeLlmUsageGetResponseDataChart extends JsonObject {
  "start": string;
  "inputTokens": number;
  "outputTokens": number;
  "pointsCost": string;
}
export interface WalletMeLlmUsageGetResponseDataBuckets extends JsonObject {
  "start": string;
  "inputTokens": number;
  "outputTokens": number;
  "pointsCost": string;
}
export interface WalletMeLlmUsageGetResponseDataLast24Hours extends JsonObject {
  "inputTokens": number;
  "outputTokens": number;
  "pointsCost": string;
}
export interface WalletMeLlmUsageGetResponseDataRangeTotals extends JsonObject {
  "inputTokens": number;
  "outputTokens": number;
  "pointsCost": string;
}
export interface WalletMeLlmUsageGetResponseData extends JsonObject {
  "currency": string;
  "range": string;
  "chart": WalletMeLlmUsageGetResponseDataChart[];
  "buckets": WalletMeLlmUsageGetResponseDataBuckets[];
  "last_24Hours": WalletMeLlmUsageGetResponseDataLast24Hours;
  "rangeTotals": WalletMeLlmUsageGetResponseDataRangeTotals;
}
export interface WalletMeLlmUsageGetResponse extends ApiEnvelope<WalletMeLlmUsageGetResponseData> {
}

/** Backend query type: TxQuery. */
export interface WalletMeTransactionsGetQuery extends QueryParams {
  "ref_type"?: string | null;
  "exclude_ref_type"?: string | null;
  "page"?: number | null;
  "page_size"?: number | null;
  "from"?: string | null;
  "to"?: string | null;
  "rollup_usage_daily"?: boolean | null;
  "tz_offset_minutes"?: number | null;
}
/** Backend response type: TxPage. */
export interface WalletMeTransactionsGetResponseDataItems extends JsonObject {
  "id": string;
  "profile_id": string;
  "direction": string;
  "amount": string;
  "reason": string;
  "ref_type": string | null;
  "ref_id": string | null;
  "balance_after": string;
  "created_at": string;
}
export interface WalletMeTransactionsGetResponseData extends JsonObject {
  "items": WalletMeTransactionsGetResponseDataItems[];
  "total": number;
  "page": number;
  "page_size": number;
}
export interface WalletMeTransactionsGetResponse extends ApiEnvelope<WalletMeTransactionsGetResponseData> {
}

/** Backend response type: entity::wallet_transaction::Model. */
export interface WalletMeTransactionShowGetResponseData extends JsonObject {
  "id": string;
  "profile_id": string;
  "direction": string;
  "amount": string;
  "reason": string;
  "ref_type": string | null;
  "ref_id": string | null;
  "balance_after": string;
  "created_at": string;
}
export interface WalletMeTransactionShowGetResponse extends ApiEnvelope<WalletMeTransactionShowGetResponseData> {
}

/** Backend query type: UsageDaysQuery. */
export interface WalletMeTransactionDaysGetQuery extends QueryParams {
  "page"?: number | null;
  "page_size"?: number | null;
  "from"?: string | null;
  "to"?: string | null;
  "tz_offset_minutes"?: number | null;
}
/** Backend response type: UsageDaysPage. */
export interface WalletMeTransactionDaysGetResponseDataItems extends JsonObject {
  "date": string;
  "resourceCost": string;
  "llmCost": string;
  "totalCost": string;
  "transactionCount": number;
  "currency": string;
}
export interface WalletMeTransactionDaysGetResponseData extends JsonObject {
  "items": WalletMeTransactionDaysGetResponseDataItems[];
  "total": number;
  "page": number;
  "pageSize": number;
}
export interface WalletMeTransactionDaysGetResponse extends ApiEnvelope<WalletMeTransactionDaysGetResponseData> {
}

/** Backend query type: UsageDayQuery. */
export interface WalletMeTransactionDayGetQuery extends QueryParams {
  "tz_offset_minutes"?: number | null;
}
/** Backend response type: UsageDayDetail. */
export interface WalletMeTransactionDayGetResponseDataResources extends JsonObject {
  "project": string;
  "amount": string;
  "transactionCount": number;
}
export interface WalletMeTransactionDayGetResponseDataLlm extends JsonObject {
  "id": string;
  "project": string | null;
  "provider": string | null;
  "cachedInputTokens": number;
  "cacheWriteTokens": number;
  "model": string;
  "inputTokens": number;
  "outputTokens": number;
  "amount": string;
  "currency": string;
  "requestId": string | null;
  "createdAt": string;
}
export interface WalletMeTransactionDayGetResponseData extends JsonObject {
  "date": string;
  "currency": string;
  "resourceCost": string;
  "llmCost": string;
  "totalCost": string;
  "resources": WalletMeTransactionDayGetResponseDataResources[];
  "llm": WalletMeTransactionDayGetResponseDataLlm[];
}
export interface WalletMeTransactionDayGetResponse extends ApiEnvelope<WalletMeTransactionDayGetResponseData> {
}

/** Backend response type: Vec<methods::PlanProduct>. */
export interface WalletBillingPlansIndexGetResponseItem extends JsonObject {
  "tier": string;
  "name": string;
  "description": string | null;
  "price": string;
  "currency": string;
  "duration_days": number;
  "points": string;
  "storage_gb": number;
  "product_id": string | null;
  "metadata": JsonValue;
  "status": number;
}
export interface WalletBillingPlansIndexGetResponse extends ApiEnvelope<WalletBillingPlansIndexGetResponseItem[]> {
}

/** Backend response type: methods::CurrentPlan. */
export interface WalletBillingCurrentPlanGetResponseData extends JsonObject {
  "tier": string;
  "expiresAt": string | null;
  "daysRemaining": number;
  "renewalAllowed": boolean;
}
export interface WalletBillingCurrentPlanGetResponse extends ApiEnvelope<WalletBillingCurrentPlanGetResponseData> {
}

/** Backend response type: Value. */
export type WalletBillingOffersGetResponse = Awaited<ReturnType<import("./marketplace.js").MarketplaceAssetOperations["offers"]>>["data"];

/** Backend request type: Start. */
export interface WalletBillingStartPostInputStore extends JsonObject {
  "db": BackendJson<"&'a DatabaseTransaction">;
  "changes": BackendJson<"BTreeMap<(String, String), Value>">;
}
export interface WalletBillingStartPostInput extends JsonObject {
  "request_id": string;
  "tier": string;
  "store": WalletBillingStartPostInputStore;
}
/** Backend response type: Value. */
export type WalletBillingStartPostResponse = Awaited<ReturnType<import("./marketplace.js").MarketplaceAssetOperations["createOrder"]>>["data"];

/** Backend response type: Value. */
export type WalletBillingStatusGetResponse = Awaited<ReturnType<import("./marketplace.js").MarketplaceAssetOperations["order"]>>["data"];

/** Backend request type: Proof. */
export interface WalletBillingVerifyPostInput extends JsonObject {
  "purchase_token": string;
  "signed_data"?: string | null;
  "signature"?: string | null;
}
/** Backend response type: Value. */
export type WalletBillingVerifyPostResponse = Awaited<ReturnType<import("./marketplace.js").MarketplaceAssetOperations["verify"]>>["data"];

/** Backend request type: PlanPurchaseBody. */
export interface WalletBillingPlansPurchasePostInput extends JsonObject {
  "tier": string;
}
/** Backend response type: PurchaseInitResponse. */
export interface WalletBillingPlansPurchasePostResponseData extends JsonObject {
  "purchase_id": string;
  "payment_url": string;
}
export interface WalletBillingPlansPurchasePostResponse extends ApiEnvelope<WalletBillingPlansPurchasePostResponseData> {
}

/** Backend response type: Vec<methods::PointsPack>. */
export interface WalletBillingPointsPacksIndexGetResponseItem extends JsonObject {
  "id": string;
  "price": string;
  "points": string;
}
export interface WalletBillingPointsPacksIndexGetResponse extends ApiEnvelope<WalletBillingPointsPacksIndexGetResponseItem[]> {
}

/** Backend request type: PackPurchaseBody. */
export interface WalletBillingPointsPacksPurchasePostInput extends JsonObject {
  "pack_id"?: string | null;
  "points"?: string | number | null;
}
/** Backend response type: PurchaseInitResponse. */
export interface WalletBillingPointsPacksPurchasePostResponseData extends JsonObject {
  "purchase_id": string;
  "payment_url": string;
}
export interface WalletBillingPointsPacksPurchasePostResponse extends ApiEnvelope<WalletBillingPointsPacksPurchasePostResponseData> {
}

/** Backend query type: RankListQuery. */
export interface RankRanksIndexGetQuery extends QueryParams {
  "page[number]"?: number | null | string;
  "page[size]"?: number | null | string;
  "search"?: string | null;
}
/** Backend response type: PagedResult<RankResponse>. */
export interface RankRanksIndexGetResponseItem extends JsonObject {
  "revision": string;
  "id": string;
  "name": string;
  "title": string | null;
  "description": string | null;
  "min_xp": string;
  "status": number;
}
export interface RankRanksIndexGetResponsePageMeta extends JsonObject {
  "page": number;
  "page_size": number;
  "total_items": number;
  "total_pages": number;
}
export interface RankRanksIndexGetResponseData extends JsonObject {
  "data": RankRanksIndexGetResponseItem[];
  "meta": RankRanksIndexGetResponsePageMeta;
}
export interface RankRanksIndexGetResponse extends ApiEnvelope<RankRanksIndexGetResponseData> {
}

/** Backend request type: CreateRankRequest. */
export interface RankRanksCreatePostInput extends JsonObject {
  "name": string;
  "title"?: string | null;
  "description"?: string | null;
  "min_xp": string | number;
  "status"?: number | null;
}
/** Backend response type: RankResponse. */
export interface RankRanksCreatePostResponseData extends JsonObject {
  "revision": string;
  "id": string;
  "name": string;
  "title": string | null;
  "description": string | null;
  "min_xp": string;
  "status": number;
}
export interface RankRanksCreatePostResponse extends ApiEnvelope<RankRanksCreatePostResponseData> {
}

/** Backend response type: (). */
export type RankRanksDeleteDeleteResponse = import("./contracts.types.js").AssetEmptyDataResponse;

/** Backend response type: RankResponse. */
export interface RankRanksShowGetResponseData extends JsonObject {
  "revision": string;
  "id": string;
  "name": string;
  "title": string | null;
  "description": string | null;
  "min_xp": string;
  "status": number;
}
export interface RankRanksShowGetResponse extends ApiEnvelope<RankRanksShowGetResponseData> {
}

/** Backend request type: UpdateRankRequest. */
export interface RankRanksUpdatePatchInput extends JsonObject {
  "name"?: string | null;
  "title"?: string | null;
  "description"?: string | null;
  "min_xp"?: string | number | null;
  "status"?: number | null;
}
/** Backend response type: RankResponse. */
export interface RankRanksUpdatePatchResponseData extends JsonObject {
  "revision": string;
  "id": string;
  "name": string;
  "title": string | null;
  "description": string | null;
  "min_xp": string;
  "status": number;
}
export interface RankRanksUpdatePatchResponse extends ApiEnvelope<RankRanksUpdatePatchResponseData> {
}

/** Backend response type: APIEmptyResponse. */
export interface SandboxBillingPurgeDeleteResponseData extends JsonObject {
  "status": string;
  "message": string;
}
export type SandboxBillingPurgeDeleteResponse = SandboxBillingPurgeDeleteResponseData;

/** Backend response type: AllocationView. */
export type SandboxBillingShowGetResponseData = import("./contracts.types.js").AssetSandboxAllocation;
export type SandboxBillingShowGetResponse = import("./contracts.types.js").AssetSandboxAllocationResponse;

/** Backend request type: AllocationInput. */
export interface SandboxBillingUpdatePutInput extends JsonObject {
  "max_hourly_amount"?: string | number | null;
  "accepted_currency"?: string | null;
  "bundle_id"?: string | null;
  "cpu_millicores": number;
  "ram_mb": number;
  "database_storage_mb": number;
  "minio_storage_mb"?: number;
  "app_storage_mb"?: number;
  "volume_storage_mb"?: Record<string, number>;
}
/** Backend response type: AllocationView. */
export type SandboxBillingUpdatePutResponseData = import("./contracts.types.js").AssetSandboxAllocation;
export type SandboxBillingUpdatePutResponse = import("./contracts.types.js").AssetSandboxAllocationResponse;

/** Backend response type: AllocationView. */
export type SandboxBillingPausePostResponseData = import("./contracts.types.js").AssetSandboxAllocation;
export type SandboxBillingPausePostResponse = import("./contracts.types.js").AssetSandboxAllocationResponse;

/** Backend response type: ProjectPricingView. */
export interface SandboxBillingShowPricingGetResponseData extends JsonObject {
  "project": string;
  "currency": string;
  "fixed_monthly_price": string | null;
  "hourly_price": string;
  "daily_estimate": string;
  "monthly_estimate": string;
}
export interface SandboxBillingShowPricingGetResponse extends ApiEnvelope<SandboxBillingShowPricingGetResponseData> {
}

/** Backend response type: AllocationView. */
export type SandboxBillingResumePostResponseData = import("./contracts.types.js").AssetSandboxAllocation;
export type SandboxBillingResumePostResponse = import("./contracts.types.js").AssetSandboxAllocationResponse;

/** Backend request type: AllocationInput. */
export interface SandboxBillingQuoteResourcesPostInput extends JsonObject {
  "max_hourly_amount"?: string | number | null;
  "accepted_currency"?: string | null;
  "bundle_id"?: string | null;
  "cpu_millicores": number;
  "ram_mb": number;
  "database_storage_mb": number;
  "minio_storage_mb"?: number;
  "app_storage_mb"?: number;
  "volume_storage_mb"?: Record<string, number>;
}
/** Backend response type: serde_json::Value. */
export type SandboxBillingQuoteResourcesPostResponse = import("./contracts.types.js").ResourceQuoteResponse;

/** Backend query type: SubscriptionListQuery. */
export interface WalletBillingSubscriptionsIndexGetQuery extends QueryParams {
  "project"?: string | null;
}
/** Backend response type: SubscriptionListResponse. */
export interface WalletBillingSubscriptionsIndexGetResponseDataSubscriptions extends JsonObject {
  "id": string;
  "profile_id": string;
  "project": string;
  "service_name": string;
  "period": string;
  "unit_price": string;
  "currency": string;
  "status": string;
  "purchase_id": string | null;
  "current_period_start": string | null;
  "current_period_end": string | null;
  "next_charge_at": string | null;
  "created_at": string;
  "updated_at": string;
}
export interface WalletBillingSubscriptionsIndexGetResponseData extends JsonObject {
  "subscriptions": WalletBillingSubscriptionsIndexGetResponseDataSubscriptions[];
}
export interface WalletBillingSubscriptionsIndexGetResponse extends ApiEnvelope<WalletBillingSubscriptionsIndexGetResponseData> {
}

/** Backend response type: APIEmptyResponse. */
export interface WalletBillingSubscriptionsCancelPostResponseData extends JsonObject {
  "status": string;
  "message": string;
}
export type WalletBillingSubscriptionsCancelPostResponse = WalletBillingSubscriptionsCancelPostResponseData;

/** Backend response type: APIEmptyResponse. */
export interface ServiceLifecycleDeletePermanentlyDeleteResponseData extends JsonObject {
  "status": string;
  "message": string;
}
export type ServiceLifecycleDeletePermanentlyDeleteResponse = ServiceLifecycleDeletePermanentlyDeleteResponseData;

/** Backend response type: ServiceLifecycleView. */
export interface ServiceLifecyclePausePostResponseData extends JsonObject {
  "service_name": string;
  "status": string;
  "paused_at": string | null;
  "purge_at": string | null;
}
export type ServiceLifecyclePausePostResponse = ServiceLifecyclePausePostResponseData;

/** Backend response type: ServiceLifecycleView. */
export interface ServiceLifecycleRemovePostResponseData extends JsonObject {
  "service_name": string;
  "status": string;
  "paused_at": string | null;
  "purge_at": string | null;
}
export type ServiceLifecycleRemovePostResponse = ServiceLifecycleRemovePostResponseData;

/** Backend response type: ServiceLifecycleView. */
export interface ServiceLifecycleResumePostResponseData extends JsonObject {
  "service_name": string;
  "status": string;
  "paused_at": string | null;
  "purge_at": string | null;
}
export type ServiceLifecycleResumePostResponse = ServiceLifecycleResumePostResponseData;

/** Backend request type: SubscriptionPurchaseRequest. */
export interface WalletBillingSubscriptionsPurchasePostInputItems extends JsonObject {
  "service_name": string;
  "period": string;
}
export interface WalletBillingSubscriptionsPurchasePostInput extends JsonObject {
  "project": string;
  "items": WalletBillingSubscriptionsPurchasePostInputItems[];
  "currency"?: string | null;
}
/** Backend response type: PurchaseInitResponse. */
export interface WalletBillingSubscriptionsPurchasePostResponseData extends JsonObject {
  "purchase_id": string;
  "payment_url": string;
}
export interface WalletBillingSubscriptionsPurchasePostResponse extends ApiEnvelope<WalletBillingSubscriptionsPurchasePostResponseData> {
}

/** Backend query type: LogListQuery. */
export interface LogsUserActionLogsIndexGetQuery extends QueryParams {
  "page[number]"?: number | null | string;
  "page[size]"?: number | null | string;
  "profile_id"?: string | null;
  "action_id"?: string | null;
  "asset_id"?: string | null;
  "asset_ids"?: string[] | null;
  "from"?: string | null;
  "to"?: string | null;
  "search"?: string | null;
  "earned_only"?: boolean | null;
}
/** Backend response type: crate::models::PagedResult<crate::logs::models::UserActionLogResponse>. */
export interface LogsUserActionLogsIndexGetResponseItem extends JsonObject {
  "id": string;
  "profile_id": string;
  "action_id": string;
  "action_name": string | null;
  "event_id": string | null;
  "subject_type": string;
  "subject_id": string | null;
  "value": string | null;
  "metadata": JsonValue;
  "occurred_at": string;
  "status": number;
  "created_at": string;
}
export interface LogsUserActionLogsIndexGetResponsePageMeta extends JsonObject {
  "page": number;
  "page_size": number;
  "total_items": number;
  "total_pages": number;
}
export interface LogsUserActionLogsIndexGetResponseData extends JsonObject {
  "data": LogsUserActionLogsIndexGetResponseItem[];
  "meta": LogsUserActionLogsIndexGetResponsePageMeta;
}
export interface LogsUserActionLogsIndexGetResponse extends ApiEnvelope<LogsUserActionLogsIndexGetResponseData> {
}

/** Backend query type: LogListQuery. */
export interface LogsUserAssetLogsIndexGetQuery extends QueryParams {
  "page[number]"?: number | null | string;
  "page[size]"?: number | null | string;
  "profile_id"?: string | null;
  "action_id"?: string | null;
  "asset_id"?: string | null;
  "asset_ids"?: string[] | null;
  "from"?: string | null;
  "to"?: string | null;
  "search"?: string | null;
  "earned_only"?: boolean | null;
}
/** Backend response type: crate::models::PagedResult<crate::logs::models::UserAssetLogResponse>. */
export type LogsUserAssetLogsIndexGetResponseItemAssetType = "coin" | "badge" | "xp" | "charge" | "gem";
export interface LogsUserAssetLogsIndexGetResponseItem extends JsonObject {
  "id": string;
  "profile_id": string;
  "action_id": string;
  "asset_id": string;
  "action_name": string | null;
  "action_title": string | null;
  "action_description": string | null;
  "asset_name": string | null;
  "asset_title": string | null;
  "asset_type": LogsUserAssetLogsIndexGetResponseItemAssetType | null;
  "subject_type": string;
  "subject_id": string | null;
  "quantity": string;
  "transaction_type": string;
  "created_at": string;
}
export interface LogsUserAssetLogsIndexGetResponsePageMeta extends JsonObject {
  "page": number;
  "page_size": number;
  "total_items": number;
  "total_pages": number;
}
export interface LogsUserAssetLogsIndexGetResponseData extends JsonObject {
  "data": LogsUserAssetLogsIndexGetResponseItem[];
  "meta": LogsUserAssetLogsIndexGetResponsePageMeta;
}
export interface LogsUserAssetLogsIndexGetResponse extends ApiEnvelope<LogsUserAssetLogsIndexGetResponseData> {
}

/** Backend response type: WalletResponse. */
export interface WalletBillingWalletShowGetResponseData extends JsonObject {
  "profile_id": string;
  "balance": string;
  "currency": string;
}
export interface WalletBillingWalletShowGetResponse extends ApiEnvelope<WalletBillingWalletShowGetResponseData> {
}

/** Backend response type: serde_json::Value. */
export type WalletBillingWalletPurchaseShowGetResponse = import("./contracts.types.js").WalletPurchaseReceiptResponse;

/** Backend request type: WalletSubscriptionPurchaseRequest. */
export interface WalletBillingWalletSubscriptionsPostInputItems extends JsonObject {
  "service_name": string;
  "period": string;
}
export interface WalletBillingWalletSubscriptionsPostInput extends JsonObject {
  "request_id": string;
  "project": string;
  "items": WalletBillingWalletSubscriptionsPostInputItems[];
  "currency": string;
  "max_amount": string | number;
}
/** Backend response type: serde_json::Value. */
export type WalletBillingWalletSubscriptionsPostResponse = import("./contracts.types.js").WalletSubscriptionReceiptResponse;

/** Backend request type: TopupRequest. */
export interface WalletBillingWalletTopupPostInput extends JsonObject {
  "request_id"?: string | null;
  "amount": string | number;
  "currency"?: string | null;
}
/** Backend response type: PurchaseInitResponse. */
export interface WalletBillingWalletTopupPostResponseData extends JsonObject {
  "purchase_id": string;
  "payment_url": string;
}
export interface WalletBillingWalletTopupPostResponse extends ApiEnvelope<WalletBillingWalletTopupPostResponseData> {
}

/** Backend response type: HealthResponse. */
export type RouterHealthGetResponse = import("@faiber/sdk-core").ServiceHealthResponse;
