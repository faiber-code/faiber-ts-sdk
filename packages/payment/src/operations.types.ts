import type { ApiEnvelope, BackendJson, JsonObject, JsonValue, QueryParams, QueryValue } from "@faiber/sdk-core";

/** Generated route contracts. Dynamic payload members remain JSON-safe and are documented with their Rust source type. */
/** Backend response type: HealthResponse. */
export type RouterRootStatusGetResponse = import("./types.js").PaymentHealthResponse;

/** Backend response type: utoipa::openapi::OpenApi. */
export type RouterOpenapiJsonGetResponse = import("@faiber/sdk-core").ServiceOpenApiDocument;

/** Backend response type: SessionResponse. */
export type SessionGetSelfGetResponse = import("./types.js").PaymentSessionResponse;

/** Backend query type: GatewayListQuery. */
export type GatewayIndexGetQuery = import("./types.js").GatewayListQuery;
/** Backend response type: crate::models::PagedResult<models::GatewayResponse>. */
export type GatewayIndexGetResponse = import("./types.js").GatewayListResponse;

/** Backend request type: models::CreateGatewayRequest. */
export type GatewayStorePostInput = import("./types.js").CreateGatewayInput;
/** Backend response type: models::GatewayResponse. */
export type GatewayStorePostResponse = import("./types.js").GatewayResponse;

/** Backend response type: models::GatewayResponse. */
export type GatewayDestroyDeleteResponse = import("./types.js").GatewayResponse;

/** Backend response type: models::GatewayResponse. */
export type GatewayShowGetResponse = import("./types.js").GatewayResponse;

/** Backend request type: models::UpdateGatewayRequest. */
export type GatewayUpdatePatchInput = import("./types.js").UpdateGatewayInput;
/** Backend response type: models::GatewayResponse. */
export type GatewayUpdatePatchResponse = import("./types.js").GatewayResponse;

/** Backend response type: models::GatewayOptionsResponse. */
export type GatewayOptionsGetResponse = import("./types.js").GatewayOptionsResponse;

/** Backend query type: ProviderFilter. */
export interface GatewaySetupCheckPostQuery extends QueryParams {
  "id"?: number | null;
}
/** Backend response type: serde_json::Value. */
export type GatewaySetupCheckPostResponse = import("./contracts.types.js").PaymentSetupResponse;

/** Backend response type: crate::integration::models::IntegrationDocsResponse. */
export type IntegrationIntegrationDocsShowGetResponse = import("./types.js").PaymentIntegrationDocsResponse;

/** Backend response type: infera_flow_sdk::FlowIntegrationResponse. */
export type IntegrationFlowIntegrationShowGetResponse = import("./types.js").PaymentFlowIntegrationResponse;

/** Backend response type: Value. */
export type ProductPlansAvailabilityGetResponse = import("./contracts.types.js").ProductPaymentAvailabilityResponse;

/** Backend request type: crate::payment::models::CreatePaymentRequest. */
export type ProductPlansCreatePostInput = import("./types.js").CreatePaymentInput;
/** Backend response type: crate::payment::models::CreatePaymentResponse. */
export type ProductPlansCreatePostResponse = import("./types.js").CreatePaymentResponse;

/** Backend response type: Value. */
export type ProductPlansReceiptGetResponse = import("./contracts.types.js").ProductPaymentReceiptResponse;

/** Backend response type: Value. */
export type AssetCheckoutReceiptGetResponse = import("./contracts.types.js").VerifiedAssetPurchaseResponse;

/** Backend request type: Purchase. */
export type StoreBillingVerifyPostInputStore = "myket" | "bazaar";
export type StoreBillingVerifyPostInputKind = "consumable" | "subscription";
export interface StoreBillingVerifyPostInput extends JsonObject {
  "store": StoreBillingVerifyPostInputStore;
  "package_name": string;
  "sku": string;
  "kind": StoreBillingVerifyPostInputKind;
  "amount_rial": number;
  "purchase_token": string;
  "signed_data"?: string | null;
  "signature"?: string | null;
}
/** Backend response type: Receipt. */
export interface StoreBillingVerifyPostResponseData extends JsonObject {
  "purchaseId": string;
  "store": string;
  "packageName": string;
  "sku": string;
  "kind": string;
  "amountRial": number;
  "purchasedAtMs": number;
  "validUntilMs": number | null;
  "autoRenewing": boolean | null;
}
export type StoreBillingVerifyPostResponse = StoreBillingVerifyPostResponseData;

/** Backend request type: crate::payment::models::CreatePaymentRequest. */
export type FitnessCreatePostInput = import("./types.js").CreatePaymentInput;
/** Backend response type: crate::payment::models::CreatePaymentResponse. */
export type FitnessCreatePostResponse = import("./types.js").CreatePaymentResponse;

/** Backend response type: Value. */
export type FitnessReceiptGetResponse = import("./contracts.types.js").ProductPaymentReceiptResponse;

/** Backend response type: crate::payment::models::CreatePaymentResponse. */
export type FitnessRetryPostResponse = import("./types.js").CreatePaymentResponse;

/** Backend response type: Value. */
export type ProfileCreditCheckoutAvailabilityGetResponse = {data:{available:boolean;min_rial:number;max_rial:number;presets_rial:number[]}};

/** Backend request type: Start. */
export interface ProfileCreditCheckoutCreatePostInput extends JsonObject {
  "order_id": string;
  "amount_rial": number;
}
/** Backend response type: Value. */
export type ProfileCreditCheckoutCreatePostResponse = {data:{transaction:string;redirect_url:string;next_action:{type:"redirect";url:string}}};

/** Backend response type: Value. */
export type ProfileCreditCheckoutReceiptGetResponse = {data:{order_id:string;transaction:string;amount_rial:number;verified:boolean;status:string|null}};

/** Backend request type: crate::payment::models::CreatePaymentRequest. */
export type RewardCheckoutCreatePostInput = Parameters<import("./reward-checkout.js").RewardCheckoutApi["create"]>[1];
/** Backend response type: crate::payment::models::CreatePaymentResponse. */
export type RewardCheckoutCreatePostResponse = Awaited<ReturnType<import("./reward-checkout.js").RewardCheckoutApi["create"]>>["data"];

/** Backend response type: CheckoutReadiness. */
export type RewardCheckoutReadinessGetResponse = Awaited<ReturnType<import("./reward-checkout.js").RewardCheckoutApi["readiness"]>>["data"];

/** Backend request type: RefundReceipt. */
export type RewardRefundsCreatePostInput = Parameters<import("./reward-checkout.js").RewardCheckoutApi["refund"]>[1];
/** Backend response type: RefundReceipt. */
export type RewardRefundsCreatePostResponse = Awaited<ReturnType<import("./reward-checkout.js").RewardCheckoutApi["refund"]>>["data"];

/** Backend response type: Value. */
export type RewardCheckoutReceiptGetResponse = Awaited<ReturnType<import("./reward-checkout.js").RewardCheckoutApi["receipt"]>>["data"];

/** Backend request type: crate::payment::models::CreatePaymentRequest. */
export type ShopCheckoutCreatePostInput = import("./types.js").CreatePaymentInput;
/** Backend response type: crate::payment::models::CreatePaymentResponse. */
export type ShopCheckoutCreatePostResponse = import("./types.js").CreatePaymentResponse;

/** Backend response type: Value. */
export type ShopCheckoutReadinessGetResponse = import("./contracts.types.js").ShopPaymentReadiness;

/** Backend response type: Value. */
export type ShopCheckoutReceiptGetResponse = import("./contracts.types.js").ShopPaymentReceiptResponse;

/** Backend response type: Value. */
export type VirtualPropertyCheckoutReceiptGetResponse = ApiEnvelope<{uuid:string;amount:number;status:string|null;service_name:string;service_model_type:string;service_model_id:string;live_payment:true}>;

/** Backend request type: CreatePaymentRequest. */
export interface VirtualPropertyCheckoutCreatePostInput extends JsonObject {
  "amount": number;
  "amount_unit"?: string | null;
  "gateway_id"?: number | null;
  "service_name": string;
  "description"?: string | null;
  "callback_url"?: string | null;
  "service_model": string;
  "service_id": string;
  "queue_name": string;
  "idempotency_key"?: string | null;
}
/** Backend response type: CreatePaymentResponse. */
export interface VirtualPropertyCheckoutCreatePostResponseDataNextActionRedirectPayload extends JsonObject {
  "url": string;
}
export type VirtualPropertyCheckoutCreatePostResponseDataNextAction = ({ "type": "redirect" } & VirtualPropertyCheckoutCreatePostResponseDataNextActionRedirectPayload);
export interface VirtualPropertyCheckoutCreatePostResponseData extends JsonObject {
  "transaction": string;
  "redirect_url": string;
  "next_action": VirtualPropertyCheckoutCreatePostResponseDataNextAction;
}
export interface VirtualPropertyCheckoutCreatePostResponse extends ApiEnvelope<VirtualPropertyCheckoutCreatePostResponseData> {
}

/** Backend response type: Value. */
export type VirtualPropertyCheckoutReadinessGetResponse = ApiEnvelope<{live_gateway_ready:true}>;

/** Backend request type: Topup. */
export interface WalletCheckoutCreatePostInput extends JsonObject {
  "order_id": string;
  "amount_rial": number;
}
/** Backend response type: crate::payment::models::CreatePaymentResponse. */
export interface WalletCheckoutCreatePostResponseDataNextActionRedirectPayload extends JsonObject {
  "url": string;
}
export type WalletCheckoutCreatePostResponseDataNextAction = ({ "type": "redirect" } & WalletCheckoutCreatePostResponseDataNextActionRedirectPayload);
export interface WalletCheckoutCreatePostResponseData extends JsonObject {
  "transaction": string;
  "redirect_url": string;
  "next_action": WalletCheckoutCreatePostResponseDataNextAction;
}
export interface WalletCheckoutCreatePostResponse extends ApiEnvelope<WalletCheckoutCreatePostResponseData> {
}

/** Backend response type: Value. */
export type WalletCheckoutReceiptGetResponse = ApiEnvelope<{uuid:string;amount:number;status:string|null;service_name:string;service_model_type:string;service_model_id:string;live_payment:true}>;

/** Backend request type: models::CreatePaymentRequest. */
export type PaymentCreatePaymentPostInput = import("./types.js").CreatePaymentInput;
/** Backend response type: models::CreatePaymentResponse. */
export type PaymentCreatePaymentPostResponse = import("./types.js").CreatePaymentResponse;

/** Backend query type: models::GatewayDiscoveryQuery. */
export interface PaymentDiscoverGatewaysGetQuery extends QueryParams {
  "service_name": string;
  "callback_origin": string;
}
/** Backend response type: Vec<models::CheckoutGateway>. */
export type PaymentDiscoverGatewaysGetResponse = Awaited<ReturnType<import("./index.js").PaymentApi["checkoutGateways"]>>["data"];

/** Backend response type: Value. */
export type RewardRefundsIndexGetResponse = Awaited<ReturnType<import("./reward-refunds.js").RewardRefundsApi["list"]>>["data"];

/** Backend response type: Value. */
export type RewardRefundsDetailGetResponse = Awaited<ReturnType<import("./reward-refunds.js").RewardRefundsApi["show"]>>["data"];

/** Backend request type: OperatorReview. */
export type RewardRefundsConfirmPostInput = Parameters<import("./reward-refunds.js").RewardRefundsApi["confirm"]>[1];
/** Backend response type: Value. */
export type RewardRefundsConfirmPostResponse = Awaited<ReturnType<import("./reward-refunds.js").RewardRefundsApi["confirm"]>>["data"];

/** Backend request type: OperatorReview. */
export type RewardRefundsReopenPostInput = Parameters<import("./reward-refunds.js").RewardRefundsApi["reopen"]>[1];
/** Backend response type: Value. */
export type RewardRefundsReopenPostResponse = Awaited<ReturnType<import("./reward-refunds.js").RewardRefundsApi["reopen"]>>["data"];

/** Backend request type: OperatorReview. */
export type RewardRefundsStartPostInput = Parameters<import("./reward-refunds.js").RewardRefundsApi["start"]>[1];
/** Backend response type: Value. */
export type RewardRefundsStartPostResponse = Awaited<ReturnType<import("./reward-refunds.js").RewardRefundsApi["start"]>>["data"];

/** Backend response type: models::PaymentSettingsResponse. */
export type SettingsShowGetResponse = import("./types.js").PaymentSettingsResponse;

/** Backend request type: models::UpdatePaymentSettingsRequest. */
export type SettingsUpdatePatchInput = import("./types.js").UpdatePaymentSettingsInput;
/** Backend response type: models::PaymentSettingsResponse. */
export type SettingsUpdatePatchResponse = import("./types.js").PaymentSettingsResponse;

/** Backend query type: models::TransactionListQuery. */
export type TransactionIndexGetQuery = import("./types.js").TransactionListQuery;
/** Backend response type: models::TransactionListData. */
export type TransactionIndexGetResponse = import("./types.js").TransactionListResponse;

/** Backend response type: models::TransactionStatusResponse. */
export type RouterShowStatusGetResponse = import("./types.js").TransactionResponse;

/** Backend response type: api. */
export type TransactionDetailGetResponse = Awaited<ReturnType<import("./management.js").PaymentManagementApi["detail"]>>["data"];

/** Backend response type: models::PaymentInquiry. */
export type TransactionInquirePaymentGetResponse = Awaited<ReturnType<import("./index.js").PaymentTransactionsApi["inquire"]>>["data"];

/** Backend response type: models::VerifyPaymentResponse. */
export type TransactionRejectPaymentPostResponse = import("./types.js").VerifyPaymentResponse;

/** Backend response type: Vec<models::PaymentVerificationResponse>. */
export type TransactionVerificationLogsGetResponse = import("./types.js").PaymentVerificationLogsResponse;

/** Backend response type: models::VerifyPaymentResponse. */
export type TransactionVerifyPaymentPostResponse = import("./types.js").VerifyPaymentResponse;

/** Backend query type: models::DailyIncomeQuery. */
export type TransactionDailyIncomeGetQuery = import("./types.js").DailyIncomeQuery;
/** Backend response type: Vec<models::DailyIncomePoint>. */
export type TransactionDailyIncomeGetResponse = import("./types.js").DailyIncomeResponse;

/** Backend request type: Search. */
export interface TransactionSearchPostInput extends JsonObject {
  "page"?: number | null;
  "size"?: number | null;
  "status"?: string | null;
  "service"?: string | null;
  "gateway_id"?: number | null;
  "created_from"?: string | null;
  "created_before"?: string | null;
  "q"?: string | null;
  "order_id"?: string | null;
  "unit"?: string | null;
  "minimum"?: number | null;
  "maximum"?: number | null;
  "summary"?: boolean;
}
/** Backend response type: api. */
export type TransactionSearchPostResponse = Awaited<ReturnType<import("./management.js").PaymentManagementApi["queue"]>>["data"];

/** Backend query type: Statistics. */
export interface TransactionStatisticsGetQuery extends QueryParams {
  "edges": string;
  "service"?: string | null;
  "gateway_id"?: number | null;
}
/** Backend response type: api. */
export type TransactionStatisticsGetResponse = Awaited<ReturnType<import("./management.js").PaymentManagementApi["statistics"]>>["data"];

/** Backend response type: HealthResponse. */
export type RouterStatusRouteGetResponse = import("./types.js").PaymentHealthResponse;

/** Backend response type: api. */
export type PaymentWebRedirectGetResponse = import("./types.js").PaymentHtmlResponse;

/** Backend query type: CallbackQuery. */
export type PaymentWebCallbackGetQuery = import("./types.js").PaymentCallbackQuery;
/** Backend response type: raw-response. */
export type PaymentWebCallbackGetResponse = import("./types.js").PaymentHtmlResponse;

/** Backend query type: CallbackQuery. */
export type PaymentWebCallbackPostQuery = import("./types.js").PaymentCallbackQuery;
/** Backend response type: raw-response. */
export type PaymentWebCallbackPostResponse = import("./types.js").PaymentHtmlResponse;

/** Backend response type: HealthResponse. */
export type RouterUpGetResponse = import("./types.js").PaymentHealthResponse;
