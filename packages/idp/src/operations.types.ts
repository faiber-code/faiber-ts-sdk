import type { ApiEnvelope, BackendJson, JsonObject, JsonValue, QueryParams, QueryValue } from "@faiber/sdk-core";

/** Generated route contracts. Dynamic payload members remain JSON-safe and are documented with their Rust source type. */
/** Backend response type: Value. */
export type OidcDiscoveryGetResponse = import("./contracts.types.js").OidcDiscoveryDocument;

/** Backend response type: utoipa::openapi::OpenApi. */
export type RouterOpenapiJsonGetResponse = import("@faiber/sdk-core").ServiceOpenApiDocument;

/** Backend response type: PermissionTemplateListResponse. */
export type AclPermissionTemplatesIndexGetResponseDataTemplatesCategory = "quick" | "service";
export interface AclPermissionTemplatesIndexGetResponseDataTemplatesPermissions extends JsonObject {
  "id": string;
  "name": string;
}
export interface AclPermissionTemplatesIndexGetResponseDataTemplates extends JsonObject {
  "key": string;
  "name": string;
  "description": string;
  "category": AclPermissionTemplatesIndexGetResponseDataTemplatesCategory;
  "service": string | null;
  "permissions": AclPermissionTemplatesIndexGetResponseDataTemplatesPermissions[];
}
export interface AclPermissionTemplatesIndexGetResponseData extends JsonObject {
  "templates": AclPermissionTemplatesIndexGetResponseDataTemplates[];
}
export interface AclPermissionTemplatesIndexGetResponse extends ApiEnvelope<AclPermissionTemplatesIndexGetResponseData> {
}

/** Backend response type: PermissionListResponse. */
export interface AclPermissionsIndexGetResponseDataPermissions extends JsonObject {
  "id": string;
  "name": string;
}
export interface AclPermissionsIndexGetResponseData extends JsonObject {
  "permissions": AclPermissionsIndexGetResponseDataPermissions[];
  "services": string[];
}
export interface AclPermissionsIndexGetResponse extends ApiEnvelope<AclPermissionsIndexGetResponseData> {
}

/** Backend response type: RoleListResponse. */
export interface AclRolesIndexGetResponseDataRoles extends JsonObject {
  "id": string;
  "name": string;
}
export interface AclRolesIndexGetResponseData extends JsonObject {
  "roles": AclRolesIndexGetResponseDataRoles[];
}
export interface AclRolesIndexGetResponse extends ApiEnvelope<AclRolesIndexGetResponseData> {
}

/** Backend request type: CreateRole. */
export interface AclRolesCreatePostInput extends JsonObject {
  "name": string;
  "permissions"?: string[];
}
/** Backend response type: RoleSingleResponse. */
export interface AclRolesCreatePostResponseDataRolePermissions extends JsonObject {
  "id": string;
  "name": string;
}
export interface AclRolesCreatePostResponseDataRole extends JsonObject {
  "id": string;
  "name": string;
  "permissions": AclRolesCreatePostResponseDataRolePermissions[];
}
export interface AclRolesCreatePostResponseData extends JsonObject {
  "role": AclRolesCreatePostResponseDataRole;
}
export interface AclRolesCreatePostResponse extends ApiEnvelope<AclRolesCreatePostResponseData> {
}

/** Backend response type: RoleResponse. */
export interface AclRolesDeleteDeleteResponseData extends JsonObject {
  "id": string;
  "name": string;
}
export interface AclRolesDeleteDeleteResponse extends ApiEnvelope<AclRolesDeleteDeleteResponseData> {
}

/** Backend response type: RoleSingleResponse. */
export interface AclRolesShowGetResponseDataRolePermissions extends JsonObject {
  "id": string;
  "name": string;
}
export interface AclRolesShowGetResponseDataRole extends JsonObject {
  "id": string;
  "name": string;
  "permissions": AclRolesShowGetResponseDataRolePermissions[];
}
export interface AclRolesShowGetResponseData extends JsonObject {
  "role": AclRolesShowGetResponseDataRole;
}
export interface AclRolesShowGetResponse extends ApiEnvelope<AclRolesShowGetResponseData> {
}

/** Backend request type: UpdateRole. */
export interface AclRolesUpdatePatchInput extends JsonObject {
  "permissions": string[];
}
/** Backend response type: RoleSingleResponse. */
export interface AclRolesUpdatePatchResponseDataRolePermissions extends JsonObject {
  "id": string;
  "name": string;
}
export interface AclRolesUpdatePatchResponseDataRole extends JsonObject {
  "id": string;
  "name": string;
  "permissions": AclRolesUpdatePatchResponseDataRolePermissions[];
}
export interface AclRolesUpdatePatchResponseData extends JsonObject {
  "role": AclRolesUpdatePatchResponseDataRole;
}
export interface AclRolesUpdatePatchResponse extends ApiEnvelope<AclRolesUpdatePatchResponseData> {
}

/** Backend request type: UpdateRole. */
export interface AclRolesUpdatePutInput extends JsonObject {
  "permissions": string[];
}
/** Backend response type: RoleSingleResponse. */
export interface AclRolesUpdatePutResponseDataRolePermissions extends JsonObject {
  "id": string;
  "name": string;
}
export interface AclRolesUpdatePutResponseDataRole extends JsonObject {
  "id": string;
  "name": string;
  "permissions": AclRolesUpdatePutResponseDataRolePermissions[];
}
export interface AclRolesUpdatePutResponseData extends JsonObject {
  "role": AclRolesUpdatePutResponseDataRole;
}
export interface AclRolesUpdatePutResponse extends ApiEnvelope<AclRolesUpdatePutResponseData> {
}

/** Backend response type: RoleGrantSnapshot. */
export type AclReadGetResponse = import("./authority.js").RoleGrantResponse;

/** Backend request type: RoleGrantDelta. */
export type AclChangePatchInput = import("./authority.js").RoleGrantDelta;
/** Backend response type: RoleGrantSnapshot. */
export type AclChangePatchResponse = import("./authority.js").RoleGrantResponse;

/** Backend query type: EffectivePermissionQuery. */
export type EffectivePermissionsReadGetQuery = import("./authority.js").EffectivePermissionQuery;
/** Backend response type: EffectivePermissionSnapshot. */
export type EffectivePermissionsReadGetResponse = import("./authority.js").EffectivePermissionResponse;

/** Backend request type: AccountTokenRequest. */
export interface AuthLoginAccountPostInput extends JsonObject {
  "account": string;
  "device_id"?: string | null;
}
/** Backend response type: api. */
export type AuthLoginAccountPostResponse = import("./types.js").AuthTokensResponse;

/** Backend response type: AuthorityView. */
export interface IdentityAuthorityPublicShowGetResponseData extends JsonObject {
  "mode": string;
  "canonical_provider_id": string | null;
  "canonical_provider_key": string | null;
  "canonical_display_name": string | null;
  "canonical_issuer": string | null;
  "subject_policy": string;
  "jit_provisioning": boolean;
  "activated_at": string | null;
  "last_discovery_at": string | null;
  "last_login_at": string | null;
  "last_logout_at": string | null;
  "last_error": string | null;
  "federated_session_count": number;
  "rollout_enabled": boolean;
}
export interface IdentityAuthorityPublicShowGetResponse extends ApiEnvelope<IdentityAuthorityPublicShowGetResponseData> {
}

/** Backend request type: BrowserLoginRequest. */
export type AuthBrowserLoginPostInput = import("./types.js").BrowserLoginInput;
/** Backend response type: APIEmptyResponse. */
export interface AuthBrowserLoginPostResponseData extends JsonObject {
  "status": string;
  "message": string;
}
export type AuthBrowserLoginPostResponse = AuthBrowserLoginPostResponseData;

/** Backend query type: StartQuery. */
export interface CustomOauthStartGetQuery extends QueryParams {
  "redirect"?: string | null;
  "intent"?: string | null;
}
/** Backend response type: redirect. */
export type CustomOauthStartGetResponse = void;

/** Backend query type: CallbackQuery. */
export interface CustomOauthCallbackGetQuery extends QueryParams {
  "code"?: string | null;
  "state"?: string | null;
  "error"?: string | null;
}
/** Backend response type: redirect. */
export type CustomOauthCallbackGetResponse = void;

/** Backend response type: APIEmptyResponse. */
export interface CustomOauthUnlinkDeleteResponseData extends JsonObject {
  "status": string;
  "message": string;
}
export type CustomOauthUnlinkDeleteResponse = CustomOauthUnlinkDeleteResponseData;

/** Backend response type: Vec<PublicProviderView>. */
export interface CustomOauthPublicProvidersGetResponseItem extends JsonObject {
  "id": string;
  "provider_key": string;
  "display_name": string;
  "icon_url": string | null;
}
export interface CustomOauthPublicProvidersGetResponse extends ApiEnvelope<CustomOauthPublicProvidersGetResponseItem[]> {
}

/** Backend response type: api. */
export type AuthGenerateOneTimeTokenRoutePostResponse = import("./contracts.types.js").OneTimeTokenResponse;

/** Backend query type: BrowserHandoffQuery. */
export interface AuthBrowserHandoffGetQuery extends QueryParams {
  "target": string;
  "redirect": string;
}
/** Backend response type: api. */
export type AuthBrowserHandoffGetResponse = void;

/** Backend request type: HandoffExchangeRequest. */
export interface AuthExchangeHandoffTokenPostInput extends JsonObject {
  "token": string;
  "client_id": string;
}
/** Backend response type: api. */
export type AuthExchangeHandoffTokenPostResponse = import("./contracts.types.js").HandoffAccessTokenResponse;

/** Backend response type: LinkedIdentitiesResponse. */
export interface AuthListLinkedIdentitiesGetResponseDataIdentities extends JsonObject {
  "provider": string;
  "provider_id": string;
  "linked_at": string;
}
export interface AuthListLinkedIdentitiesGetResponseData extends JsonObject {
  "identities": AuthListLinkedIdentitiesGetResponseDataIdentities[];
}
export interface AuthListLinkedIdentitiesGetResponse extends ApiEnvelope<AuthListLinkedIdentitiesGetResponseData> {
}

/** Backend query type: LinkedFaiberBillingQuery. */
export interface AuthLinkedFaiberBillingGetQuery extends QueryParams {
  "project"?: string | null;
  "page"?: number | null;
  "page_size"?: number | null;
  "from"?: string | null;
  "to"?: string | null;
  "tz_offset_minutes"?: number | null;
}
/** Backend response type: LinkedFaiberBillingResponse. */
export interface AuthLinkedFaiberBillingGetResponseDataWallet extends JsonObject {
  "profile_id": string;
  "balance": string;
  "currency": string;
}
export interface AuthLinkedFaiberBillingGetResponseDataDailyCostsItems extends JsonObject {
  "date": string;
  "resourceCost": string;
  "llmCost": string;
  "totalCost": string;
  "transactionCount": number;
  "currency": string;
}
export interface AuthLinkedFaiberBillingGetResponseDataDailyCosts extends JsonObject {
  "items": AuthLinkedFaiberBillingGetResponseDataDailyCostsItems[];
  "total": number;
  "page": number;
  "pageSize": number;
}
export interface AuthLinkedFaiberBillingGetResponseDataProjectPricing extends JsonObject {
  "project": string;
  "currency": string;
  "fixed_monthly_price": string | null;
  "hourly_price": string;
  "daily_estimate": string;
  "monthly_estimate": string;
}
export interface AuthLinkedFaiberBillingGetResponseData extends JsonObject {
  "provider_id": string;
  "wallet": AuthLinkedFaiberBillingGetResponseDataWallet;
  "daily_costs": AuthLinkedFaiberBillingGetResponseDataDailyCosts;
  "project_pricing": AuthLinkedFaiberBillingGetResponseDataProjectPricing | null;
}
export interface AuthLinkedFaiberBillingGetResponse extends ApiEnvelope<AuthLinkedFaiberBillingGetResponseData> {
}

/** Backend request type: LinkedFaiberTopupRequest. */
export interface AuthLinkedFaiberWalletTopupPostInput extends JsonObject {
  "amount": string | number;
  "currency"?: string | null;
}
/** Backend response type: LinkedFaiberTopupResponse. */
export interface AuthLinkedFaiberWalletTopupPostResponseData extends JsonObject {
  "purchase_id": string;
  "payment_url": string;
}
export interface AuthLinkedFaiberWalletTopupPostResponse extends ApiEnvelope<AuthLinkedFaiberWalletTopupPostResponseData> {
}

/** Backend request type: PasswordTokenRequest. */
export interface AuthLoginPostInput extends JsonObject {
  "session_target"?: string | null;
  "grant_type": string;
  "username": string;
  "password": string;
  "client_id": string;
  "client_secret": string;
  "device_id"?: string | null;
}
/** Backend response type: api. */
export type AuthLoginPostResponse = import("./types.js").AuthTokensResponse;

/** Backend response type: raw-response. */
export type AuthLogoutGetResponse = import("./contracts.types.js").IdpEmptyResponse;

/** Backend query type: AuthorizeQuery. */
export interface AuthAuthorizeGetQuery extends QueryParams {
  "response_type": string;
  "client_id": string;
  "redirect_uri": string;
  "state": string;
  "code_challenge": string;
  "code_challenge_method": string;
}
/** Backend response type: redirect. */
export type AuthAuthorizeGetResponse = void;

/** Backend request type: TokenRequest. */
export interface AuthTokenPostInput extends JsonObject {
  "grant_type": string;
  "code": string;
  "client_id": string;
  "redirect_uri": string;
  "code_verifier": string;
  "device_id"?: string | null;
}
/** Backend response type: NativeTokenResponse. */
export interface AuthTokenPostResponseData extends JsonObject {
  "access_token": string;
  "refresh_token": string;
  "token_type": string;
  "expires_in": number;
  "scope": string;
}
export type AuthTokenPostResponse = AuthTokenPostResponseData;

/** Backend response type: APIEmptyResponse. */
export interface AuthOauthUnlinkDeleteResponseData extends JsonObject {
  "status": string;
  "message": string;
}
export type AuthOauthUnlinkDeleteResponse = AuthOauthUnlinkDeleteResponseData;

/** Backend query type: OAuthStartQuery. */
export interface AuthOauthStartGetQuery extends QueryParams {
  "redirect"?: string | null;
  "intent"?: string | null;
}
/** Backend response type: redirect. */
export type AuthOauthStartGetResponse = void;

/** Backend query type: OAuthCallbackQuery. */
export interface AuthOauthCallbackGetQuery extends QueryParams {
  "code"?: string | null;
  "state"?: string | null;
  "error"?: string | null;
}
/** Backend response type: redirect. */
export type AuthOauthCallbackGetResponse = void;

/** Backend response type: OAuthProvidersPublicResponse. */
export interface AuthOauthProvidersGetResponseData extends JsonObject {
  "providers": string[];
}
export interface AuthOauthProvidersGetResponse extends ApiEnvelope<AuthOauthProvidersGetResponseData> {
}

/** Backend request type: OTPTokenRequest. */
export interface AuthOtpLoginPostInput extends JsonObject {
  "session_target"?: string | null;
  "grant_type": string;
  "username": string;
  "otp_code": string;
  "client_id": string;
  "client_secret": string;
  "device_id"?: string | null;
}
/** Backend response type: api. */
export type AuthOtpLoginPostResponse = import("./contracts.types.js").HandoffAccessTokenResponse;

/** Backend response type: api. */
export type AuthRefreshTokenGetResponse = import("./types.js").AuthTokensResponse;

/** Backend request type: OneTimeExchangeRequest. */
export interface AuthExchangeOneTimeTokenPostInput extends JsonObject {
  "token": string;
}
/** Backend response type: api. */
export type AuthExchangeOneTimeTokenPostResponse = import("./types.js").AuthTokensResponse;

/** Backend response type: api. */
export type AuthGenerateSecureOneTimeTokenRoutePostResponse = import("./contracts.types.js").OneTimeTokenResponse;

/** Backend request type: HandoffIssueRequest. */
export interface AuthIssueHandoffTokenPostInput extends JsonObject {
  "client_id": string;
}
/** Backend response type: api. */
export type AuthIssueHandoffTokenPostResponse = import("./contracts.types.js").HandoffTokenResponse;

/** Backend request type: super::manage_identity::MemberProfile. */
export type IdpManageIdentityInput = import("./phone-link.js").ManageMemberProfile;
/** Backend response type: ManageIdentityToken. */
export type IdpManageIdentityResponse = import("./phone-link.js").ManageIdentityGrantResponse;

/** Backend response type: Vec<SessionResponse>. */
export interface AuthListSessionsGetResponseItemClient extends JsonObject {
  "id": string;
  "name": string;
}
export interface AuthListSessionsGetResponseItem extends JsonObject {
  "id": string;
  "client": AuthListSessionsGetResponseItemClient;
  "browser": string;
  "operating_system": string;
  "device_id": string | null;
  "user_agent": string | null;
  "ip_address": string | null;
  "ip_address_v6": string | null;
  "created_at": string;
  "last_accessed": string | null;
  "is_current": boolean;
}
export interface AuthListSessionsGetResponse extends ApiEnvelope<AuthListSessionsGetResponseItem[]> {
}

/** Backend response type: APIEmptyResponse. */
export interface AuthDeleteSessionDeleteResponseData extends JsonObject {
  "status": string;
  "message": string;
}
export type AuthDeleteSessionDeleteResponse = AuthDeleteSessionDeleteResponseData;

/** Backend response type: serde_json::Value. */
export type IdpSupportSessionResponse = import("./phone-link.js").SupportSessionResponse;

/** Backend query type: TokenQuery. */
export interface AuthLoginTokenGetQuery extends QueryParams {
  "token": string;
  "redirect": string;
}
/** Backend response type: api. */
export type AuthLoginTokenGetResponse = void;

/** Backend response type: raw-response. */
export type AuthValidateGetResponse = import("./types.js").ValidateSessionResponse;

/** Backend response type: raw-response. */
export type AuthValidateOptionsResponse = void;

/** Backend request type: PasswordTokenRequest. */
export interface AuthLoginWebPostInput extends JsonObject {
  "session_target"?: string | null;
  "grant_type": string;
  "username": string;
  "password": string;
  "client_id": string;
  "client_secret": string;
  "device_id"?: string | null;
}
/** Backend response type: api. */
export type AuthLoginWebPostResponse = import("./contracts.types.js").IdpEmptyResponse;

/** Backend request type: EnrollmentInput. */
export interface IdentityAuthorityEnrollPostInput extends JsonObject {
  "code": string;
  "linked_issuer": string;
  "redirect_uri": string;
  "post_logout_redirect_uri": string;
}
/** Backend response type: EnrollmentView. */
export interface IdentityAuthorityEnrollPostResponseData extends JsonObject {
  "client_id": string;
  "client_secret": string;
}
export interface IdentityAuthorityEnrollPostResponse extends ApiEnvelope<IdentityAuthorityEnrollPostResponseData> {
}

/** Backend response type: Value. */
export type ContactVerificationFactsGetResponse = import("./verification.js").VerifiedContactResponse;

/** Backend response type: Vec<ProviderView>. */
export type CustomOauthListGetResponse = import("./contracts.types.js").CustomProviderListResponse;

/** Backend request type: ProviderInput. */
export type CustomOauthCreatePostInput = import("./contracts.types.js").CustomProviderInput;
/** Backend response type: ProviderView. */
export type CustomOauthCreatePostResponse = import("./contracts.types.js").CustomProviderResponse;

/** Backend response type: APIEmptyResponse. */
export interface CustomOauthRemoveDeleteResponseData extends JsonObject {
  "status": string;
  "message": string;
}
export type CustomOauthRemoveDeleteResponse = CustomOauthRemoveDeleteResponseData;

/** Backend request type: ProviderInput. */
export type CustomOauthUpdatePutInput = import("./contracts.types.js").CustomProviderInput;
/** Backend response type: ProviderView. */
export type CustomOauthUpdatePutResponse = import("./contracts.types.js").CustomProviderResponse;

/** Backend response type: AuthorityView. */
export interface IdentityAuthorityAdminShowGetResponseData extends JsonObject {
  "mode": string;
  "canonical_provider_id": string | null;
  "canonical_provider_key": string | null;
  "canonical_display_name": string | null;
  "canonical_issuer": string | null;
  "subject_policy": string;
  "jit_provisioning": boolean;
  "activated_at": string | null;
  "last_discovery_at": string | null;
  "last_login_at": string | null;
  "last_logout_at": string | null;
  "last_error": string | null;
  "federated_session_count": number;
  "rollout_enabled": boolean;
}
export interface IdentityAuthorityAdminShowGetResponse extends ApiEnvelope<IdentityAuthorityAdminShowGetResponseData> {
}

/** Backend request type: UpdateAuthority. */
export interface IdentityAuthorityUpdatePutInput extends JsonObject {
  "mode": string;
  "canonical_provider_id"?: string | null;
  "jit_provisioning"?: boolean;
}
/** Backend response type: AuthorityView. */
export interface IdentityAuthorityUpdatePutResponseData extends JsonObject {
  "mode": string;
  "canonical_provider_id": string | null;
  "canonical_provider_key": string | null;
  "canonical_display_name": string | null;
  "canonical_issuer": string | null;
  "subject_policy": string;
  "jit_provisioning": boolean;
  "activated_at": string | null;
  "last_discovery_at": string | null;
  "last_login_at": string | null;
  "last_logout_at": string | null;
  "last_error": string | null;
  "federated_session_count": number;
  "rollout_enabled": boolean;
}
export interface IdentityAuthorityUpdatePutResponse extends ApiEnvelope<IdentityAuthorityUpdatePutResponseData> {
}

/** Backend response type: AuthorityView. */
export interface IdentityAuthorityActivateCanonicalPostResponseData extends JsonObject {
  "mode": string;
  "canonical_provider_id": string | null;
  "canonical_provider_key": string | null;
  "canonical_display_name": string | null;
  "canonical_issuer": string | null;
  "subject_policy": string;
  "jit_provisioning": boolean;
  "activated_at": string | null;
  "last_discovery_at": string | null;
  "last_login_at": string | null;
  "last_logout_at": string | null;
  "last_error": string | null;
  "federated_session_count": number;
  "rollout_enabled": boolean;
}
export interface IdentityAuthorityActivateCanonicalPostResponse extends ApiEnvelope<IdentityAuthorityActivateCanonicalPostResponseData> {
}

/** Backend request type: DiscoverInput. */
export interface IdentityAuthorityDiscoverPostInput extends JsonObject {
  "issuer_url": string;
}
/** Backend response type: DiscoveryView. */
export interface IdentityAuthorityDiscoverPostResponseData extends JsonObject {
  "issuer": string;
  "authorization_endpoint": string;
  "token_endpoint": string;
  "userinfo_endpoint": string;
  "jwks_uri": string;
  "end_session_endpoint": string | null;
  "backchannel_logout_supported": boolean;
}
export interface IdentityAuthorityDiscoverPostResponse extends ApiEnvelope<IdentityAuthorityDiscoverPostResponseData> {
}

/** Backend request type: PairCanonicalInput. */
export interface IdentityAuthorityPairCanonicalPostInput extends JsonObject {
  "canonical_issuer": string;
  "pairing_code": string;
}
/** Backend response type: AuthorityView. */
export interface IdentityAuthorityPairCanonicalPostResponseData extends JsonObject {
  "mode": string;
  "canonical_provider_id": string | null;
  "canonical_provider_key": string | null;
  "canonical_display_name": string | null;
  "canonical_issuer": string | null;
  "subject_policy": string;
  "jit_provisioning": boolean;
  "activated_at": string | null;
  "last_discovery_at": string | null;
  "last_login_at": string | null;
  "last_logout_at": string | null;
  "last_error": string | null;
  "federated_session_count": number;
  "rollout_enabled": boolean;
}
export interface IdentityAuthorityPairCanonicalPostResponse extends ApiEnvelope<IdentityAuthorityPairCanonicalPostResponseData> {
}

/** Backend request type: PairFaiberInput. */
export interface IdentityAuthorityPairFaiberPostInput extends JsonObject {
  "faiber_issuer": string;
  "pairing_code": string;
}
/** Backend response type: AuthorityView. */
export interface IdentityAuthorityPairFaiberPostResponseData extends JsonObject {
  "mode": string;
  "canonical_provider_id": string | null;
  "canonical_provider_key": string | null;
  "canonical_display_name": string | null;
  "canonical_issuer": string | null;
  "subject_policy": string;
  "jit_provisioning": boolean;
  "activated_at": string | null;
  "last_discovery_at": string | null;
  "last_login_at": string | null;
  "last_logout_at": string | null;
  "last_error": string | null;
  "federated_session_count": number;
  "rollout_enabled": boolean;
}
export interface IdentityAuthorityPairFaiberPostResponse extends ApiEnvelope<IdentityAuthorityPairFaiberPostResponseData> {
}

/** Backend request type: PairingInvitationInput. */
export interface IdentityAuthorityCreatePairingInvitationPostInput extends JsonObject {
  "linked_issuer": string;
}
/** Backend response type: PairingInvitationView. */
export interface IdentityAuthorityCreatePairingInvitationPostResponseData extends JsonObject {
  "code": string;
  "expires_at": string;
}
export interface IdentityAuthorityCreatePairingInvitationPostResponse extends ApiEnvelope<IdentityAuthorityCreatePairingInvitationPostResponseData> {
}

/** Backend response type: AuthorityView. */
export interface IdentityAuthorityRecoverCanonicalModePostResponseData extends JsonObject {
  "mode": string;
  "canonical_provider_id": string | null;
  "canonical_provider_key": string | null;
  "canonical_display_name": string | null;
  "canonical_issuer": string | null;
  "subject_policy": string;
  "jit_provisioning": boolean;
  "activated_at": string | null;
  "last_discovery_at": string | null;
  "last_login_at": string | null;
  "last_logout_at": string | null;
  "last_error": string | null;
  "federated_session_count": number;
  "rollout_enabled": boolean;
}
export interface IdentityAuthorityRecoverCanonicalModePostResponse extends ApiEnvelope<IdentityAuthorityRecoverCanonicalModePostResponseData> {
}

/** Backend response type: LoginPageSettingsResponse. */
export type SettingsLoginPageSettingsShowGetResponse = import("./contracts.types.js").LoginPageSettingsResponse;

/** Backend request type: UpdateLoginPageSettings. */
export type SettingsLoginPageSettingsUpdatePutInput = import("./contracts.types.js").LoginPageSettingsInput;
/** Backend response type: LoginPageSettingsResponse. */
export type SettingsLoginPageSettingsUpdatePutResponse = import("./contracts.types.js").LoginPageSettingsResponse;

/** Backend request type: multipart/form-data. */
export type SettingsLoginPageAssetUploadPostInput = FormData;
/** Backend response type: LoginPageAssetUploadResponse. */
export interface SettingsLoginPageAssetUploadPostResponseData extends JsonObject {
  "asset_key": string;
  "url": string;
}
export interface SettingsLoginPageAssetUploadPostResponse extends ApiEnvelope<SettingsLoginPageAssetUploadPostResponseData> {
}

/** Backend response type: raw-response. */
export type SettingsLoginPageAssetGetResponse = import("./contracts.types.js").LoginPageAssetBytes;

/** Backend response type: LoginPageSettingsResponse. */
export type SettingsLoginPageSettingsPublicGetResponse = import("./contracts.types.js").LoginPageSettingsResponse;

/** Backend response type: OAuthSettingsResponse. */
export interface SettingsOauthSettingsShowGetResponseDataGoogle extends JsonObject {
  "client_id": string;
  "has_secret": boolean;
  "scope": string | null;
}
export interface SettingsOauthSettingsShowGetResponseDataGithub extends JsonObject {
  "client_id": string;
  "has_secret": boolean;
  "scope": string | null;
}
export interface SettingsOauthSettingsShowGetResponseData extends JsonObject {
  "google": SettingsOauthSettingsShowGetResponseDataGoogle;
  "github": SettingsOauthSettingsShowGetResponseDataGithub;
}
export interface SettingsOauthSettingsShowGetResponse extends ApiEnvelope<SettingsOauthSettingsShowGetResponseData> {
}

/** Backend request type: UpdateOAuthSettings. */
export interface SettingsOauthSettingsUpdatePutInputGoogle extends JsonObject {
  "client_id": string;
  "client_secret"?: string | null;
  "scope"?: string | null;
}
export interface SettingsOauthSettingsUpdatePutInputGithub extends JsonObject {
  "client_id": string;
  "client_secret"?: string | null;
  "scope"?: string | null;
}
export interface SettingsOauthSettingsUpdatePutInput extends JsonObject {
  "google": SettingsOauthSettingsUpdatePutInputGoogle;
  "github": SettingsOauthSettingsUpdatePutInputGithub;
}
/** Backend response type: OAuthSettingsResponse. */
export interface SettingsOauthSettingsUpdatePutResponseDataGoogle extends JsonObject {
  "client_id": string;
  "has_secret": boolean;
  "scope": string | null;
}
export interface SettingsOauthSettingsUpdatePutResponseDataGithub extends JsonObject {
  "client_id": string;
  "has_secret": boolean;
  "scope": string | null;
}
export interface SettingsOauthSettingsUpdatePutResponseData extends JsonObject {
  "google": SettingsOauthSettingsUpdatePutResponseDataGoogle;
  "github": SettingsOauthSettingsUpdatePutResponseDataGithub;
}
export interface SettingsOauthSettingsUpdatePutResponse extends ApiEnvelope<SettingsOauthSettingsUpdatePutResponseData> {
}

/** Backend response type: Vec<ClientView>. */
export interface OauthClientsListGetResponseItem extends JsonObject {
  "id": string;
  "name": string;
  "client_id": string;
  "redirect_uris": string[];
  "post_logout_redirect_uris": string[];
  "grant_types": string[];
  "scopes": string[];
  "client_type": string;
  "token_endpoint_auth_method": string;
  "trusted": boolean;
  "service_user_id": string | null;
  "status": number;
}
export interface OauthClientsListGetResponse extends ApiEnvelope<OauthClientsListGetResponseItem[]> {
}

/** Backend request type: ClientInput. */
export interface OauthClientsCreatePostInput extends JsonObject {
  "name": string;
  "client_id": string;
  "redirect_uris"?: string[];
  "post_logout_redirect_uris"?: string[];
  "grant_types"?: string[];
  "scopes"?: string[];
  "client_type": string;
  "token_endpoint_auth_method": string;
  "trusted"?: boolean;
  "service_user_id"?: string | null;
  "status"?: number;
}
/** Backend response type: ClientCreated. */
export interface OauthClientsCreatePostResponseDataClient extends JsonObject {
  "id": string;
  "name": string;
  "client_id": string;
  "redirect_uris": string[];
  "post_logout_redirect_uris": string[];
  "grant_types": string[];
  "scopes": string[];
  "client_type": string;
  "token_endpoint_auth_method": string;
  "trusted": boolean;
  "service_user_id": string | null;
  "status": number;
}
export interface OauthClientsCreatePostResponseData extends JsonObject {
  "client": OauthClientsCreatePostResponseDataClient;
  "client_secret": string | null;
}
export interface OauthClientsCreatePostResponse extends ApiEnvelope<OauthClientsCreatePostResponseData> {
}

/** Backend response type: APIEmptyResponse. */
export interface OauthClientsRemoveDeleteResponseData extends JsonObject {
  "status": string;
  "message": string;
}
export type OauthClientsRemoveDeleteResponse = OauthClientsRemoveDeleteResponseData;

/** Backend request type: ClientInput. */
export interface OauthClientsUpdatePutInput extends JsonObject {
  "name": string;
  "client_id": string;
  "redirect_uris"?: string[];
  "post_logout_redirect_uris"?: string[];
  "grant_types"?: string[];
  "scopes"?: string[];
  "client_type": string;
  "token_endpoint_auth_method": string;
  "trusted"?: boolean;
  "service_user_id"?: string | null;
  "status"?: number;
}
/** Backend response type: ClientView. */
export interface OauthClientsUpdatePutResponseData extends JsonObject {
  "id": string;
  "name": string;
  "client_id": string;
  "redirect_uris": string[];
  "post_logout_redirect_uris": string[];
  "grant_types": string[];
  "scopes": string[];
  "client_type": string;
  "token_endpoint_auth_method": string;
  "trusted": boolean;
  "service_user_id": string | null;
  "status": number;
}
export interface OauthClientsUpdatePutResponse extends ApiEnvelope<OauthClientsUpdatePutResponseData> {
}

/** Backend response type: ClientCreated. */
export interface OauthClientsRotatePostResponseDataClient extends JsonObject {
  "id": string;
  "name": string;
  "client_id": string;
  "redirect_uris": string[];
  "post_logout_redirect_uris": string[];
  "grant_types": string[];
  "scopes": string[];
  "client_type": string;
  "token_endpoint_auth_method": string;
  "trusted": boolean;
  "service_user_id": string | null;
  "status": number;
}
export interface OauthClientsRotatePostResponseData extends JsonObject {
  "client": OauthClientsRotatePostResponseDataClient;
  "client_secret": string | null;
}
export interface OauthClientsRotatePostResponse extends ApiEnvelope<OauthClientsRotatePostResponseData> {
}

/** Backend request type: WebsiteBootstrap. */
export interface OauthClientsBootstrapWebsitePostInput extends JsonObject {
  "origin": string;
}
/** Backend response type: ClientView. */
export interface OauthClientsBootstrapWebsitePostResponseData extends JsonObject {
  "id": string;
  "name": string;
  "client_id": string;
  "redirect_uris": string[];
  "post_logout_redirect_uris": string[];
  "grant_types": string[];
  "scopes": string[];
  "client_type": string;
  "token_endpoint_auth_method": string;
  "trusted": boolean;
  "service_user_id": string | null;
  "status": number;
}
export interface OauthClientsBootstrapWebsitePostResponse extends ApiEnvelope<OauthClientsBootstrapWebsitePostResponseData> {
}

/** Backend query type: UsersQuery. */
export interface UserUsersIndexGetQuery extends QueryParams {
  "created_from"?: string | null;
  "created_before"?: string | null;
  "has_session"?: boolean | null;
  "search"?: string | null;
  "status"?: string | null;
  "role_id"?: string | null;
  "role_name"?: string | null;
  "page"?: number | null;
  "per_page"?: number | null;
}
/** Backend response type: UserListResponse. */
export interface UserUsersIndexGetResponseDataUsersRoles extends JsonObject {
  "id": string;
  "name": string;
}
export interface UserUsersIndexGetResponseDataUsersManageProfile extends JsonObject {
  "user_id": string;
  "display_name": string | null;
  "email": string | null;
}
export interface UserUsersIndexGetResponseDataUsers extends JsonObject {
  "contact_revision"?: string | null;
  "delete_revision"?: string | null;
  "profile_pending"?: boolean | null;
  "id": string;
  "created_at": string;
  "display_name": string | null;
  "phone": string | null;
  "email": string | null;
  "national_code": string | null;
  "status": number;
  "active_sessions": number;
  "roles": UserUsersIndexGetResponseDataUsersRoles[];
  "linked_providers": string[];
  "manage_profile"?: UserUsersIndexGetResponseDataUsersManageProfile | null;
}
export interface UserUsersIndexGetResponseDataRoleFilter extends JsonObject {
  "version": number;
  "role_id": string | null;
  "role_name": string | null;
  "active_membership": boolean;
  "user_status": string | null;
}
export interface UserUsersIndexGetResponseData extends JsonObject {
  "users": UserUsersIndexGetResponseDataUsers[];
  "total": number;
  "page": number;
  "per_page": number;
  "role_filter"?: UserUsersIndexGetResponseDataRoleFilter | null;
  "directory_filters": number;
}
export interface UserUsersIndexGetResponse extends ApiEnvelope<UserUsersIndexGetResponseData> {
}

/** Backend request type: CreateUser. */
export interface UserUserCreatePostInput extends JsonObject {
  "display_name"?: string | null;
  "phone"?: string | null;
  "email"?: string | null;
  "national_code"?: string | null;
  "password"?: string | null;
  "roles"?: string[];
}
/** Backend response type: UserResponse. */
export interface UserUserCreatePostResponseDataUserRoles extends JsonObject {
  "id": string;
  "name": string;
}
export interface UserUserCreatePostResponseDataUserManageProfile extends JsonObject {
  "user_id": string;
  "display_name": string | null;
  "email": string | null;
}
export interface UserUserCreatePostResponseDataUser extends JsonObject {
  "contact_revision"?: string | null;
  "delete_revision"?: string | null;
  "profile_pending"?: boolean | null;
  "id": string;
  "created_at": string;
  "display_name": string | null;
  "phone": string | null;
  "email": string | null;
  "national_code": string | null;
  "status": number;
  "active_sessions": number;
  "roles": UserUserCreatePostResponseDataUserRoles[];
  "linked_providers": string[];
  "manage_profile"?: UserUserCreatePostResponseDataUserManageProfile | null;
}
export interface UserUserCreatePostResponseData extends JsonObject {
  "user": UserUserCreatePostResponseDataUser;
}
export interface UserUserCreatePostResponse extends ApiEnvelope<UserUserCreatePostResponseData> {
}

/** Backend response type: UserResponse. */
export interface UserUserDeleteDeleteResponseDataUserRoles extends JsonObject {
  "id": string;
  "name": string;
}
export interface UserUserDeleteDeleteResponseDataUserManageProfile extends JsonObject {
  "user_id": string;
  "display_name": string | null;
  "email": string | null;
}
export interface UserUserDeleteDeleteResponseDataUser extends JsonObject {
  "contact_revision"?: string | null;
  "delete_revision"?: string | null;
  "profile_pending"?: boolean | null;
  "id": string;
  "created_at": string;
  "display_name": string | null;
  "phone": string | null;
  "email": string | null;
  "national_code": string | null;
  "status": number;
  "active_sessions": number;
  "roles": UserUserDeleteDeleteResponseDataUserRoles[];
  "linked_providers": string[];
  "manage_profile"?: UserUserDeleteDeleteResponseDataUserManageProfile | null;
}
export interface UserUserDeleteDeleteResponseData extends JsonObject {
  "user": UserUserDeleteDeleteResponseDataUser;
}
export interface UserUserDeleteDeleteResponse extends ApiEnvelope<UserUserDeleteDeleteResponseData> {
}

/** Backend response type: UserResponse. */
export interface UserUserFindGetResponseDataUserRoles extends JsonObject {
  "id": string;
  "name": string;
}
export interface UserUserFindGetResponseDataUserManageProfile extends JsonObject {
  "user_id": string;
  "display_name": string | null;
  "email": string | null;
}
export interface UserUserFindGetResponseDataUser extends JsonObject {
  "contact_revision"?: string | null;
  "delete_revision"?: string | null;
  "profile_pending"?: boolean | null;
  "id": string;
  "created_at": string;
  "display_name": string | null;
  "phone": string | null;
  "email": string | null;
  "national_code": string | null;
  "status": number;
  "active_sessions": number;
  "roles": UserUserFindGetResponseDataUserRoles[];
  "linked_providers": string[];
  "manage_profile"?: UserUserFindGetResponseDataUserManageProfile | null;
}
export interface UserUserFindGetResponseData extends JsonObject {
  "user": UserUserFindGetResponseDataUser;
}
export interface UserUserFindGetResponse extends ApiEnvelope<UserUserFindGetResponseData> {
}

/** Backend request type: serde_json::Value. */
export type UserUserUpdatePatchInput = JsonValue;
/** Backend response type: UserResponse. */
export interface UserUserUpdatePatchResponseDataUserRoles extends JsonObject {
  "id": string;
  "name": string;
}
export interface UserUserUpdatePatchResponseDataUserManageProfile extends JsonObject {
  "user_id": string;
  "display_name": string | null;
  "email": string | null;
}
export interface UserUserUpdatePatchResponseDataUser extends JsonObject {
  "contact_revision"?: string | null;
  "delete_revision"?: string | null;
  "profile_pending"?: boolean | null;
  "id": string;
  "created_at": string;
  "display_name": string | null;
  "phone": string | null;
  "email": string | null;
  "national_code": string | null;
  "status": number;
  "active_sessions": number;
  "roles": UserUserUpdatePatchResponseDataUserRoles[];
  "linked_providers": string[];
  "manage_profile"?: UserUserUpdatePatchResponseDataUserManageProfile | null;
}
export interface UserUserUpdatePatchResponseData extends JsonObject {
  "user": UserUserUpdatePatchResponseDataUser;
}
export interface UserUserUpdatePatchResponse extends ApiEnvelope<UserUserUpdatePatchResponseData> {
}

/** Backend request type: serde_json::Value. */
export type UserUserUpdatePutInput = JsonValue;
/** Backend response type: UserResponse. */
export interface UserUserUpdatePutResponseDataUserRoles extends JsonObject {
  "id": string;
  "name": string;
}
export interface UserUserUpdatePutResponseDataUserManageProfile extends JsonObject {
  "user_id": string;
  "display_name": string | null;
  "email": string | null;
}
export interface UserUserUpdatePutResponseDataUser extends JsonObject {
  "contact_revision"?: string | null;
  "delete_revision"?: string | null;
  "profile_pending"?: boolean | null;
  "id": string;
  "created_at": string;
  "display_name": string | null;
  "phone": string | null;
  "email": string | null;
  "national_code": string | null;
  "status": number;
  "active_sessions": number;
  "roles": UserUserUpdatePutResponseDataUserRoles[];
  "linked_providers": string[];
  "manage_profile"?: UserUserUpdatePutResponseDataUserManageProfile | null;
}
export interface UserUserUpdatePutResponseData extends JsonObject {
  "user": UserUserUpdatePutResponseDataUser;
}
export interface UserUserUpdatePutResponse extends ApiEnvelope<UserUserUpdatePutResponseData> {
}

/** Backend request type: UpdateUserPassword. */
export interface UserChangePasswordPatchInput extends JsonObject {
  "password"?: string | null;
}
/** Backend response type: UserResponse. */
export interface UserChangePasswordPatchResponseDataUserRoles extends JsonObject {
  "id": string;
  "name": string;
}
export interface UserChangePasswordPatchResponseDataUserManageProfile extends JsonObject {
  "user_id": string;
  "display_name": string | null;
  "email": string | null;
}
export interface UserChangePasswordPatchResponseDataUser extends JsonObject {
  "contact_revision"?: string | null;
  "delete_revision"?: string | null;
  "profile_pending"?: boolean | null;
  "id": string;
  "created_at": string;
  "display_name": string | null;
  "phone": string | null;
  "email": string | null;
  "national_code": string | null;
  "status": number;
  "active_sessions": number;
  "roles": UserChangePasswordPatchResponseDataUserRoles[];
  "linked_providers": string[];
  "manage_profile"?: UserChangePasswordPatchResponseDataUserManageProfile | null;
}
export interface UserChangePasswordPatchResponseData extends JsonObject {
  "user": UserChangePasswordPatchResponseDataUser;
}
export interface UserChangePasswordPatchResponse extends ApiEnvelope<UserChangePasswordPatchResponseData> {
}

/** Backend request type: UpdateUserPassword. */
export interface UserChangePasswordPutInput extends JsonObject {
  "password"?: string | null;
}
/** Backend response type: UserResponse. */
export interface UserChangePasswordPutResponseDataUserRoles extends JsonObject {
  "id": string;
  "name": string;
}
export interface UserChangePasswordPutResponseDataUserManageProfile extends JsonObject {
  "user_id": string;
  "display_name": string | null;
  "email": string | null;
}
export interface UserChangePasswordPutResponseDataUser extends JsonObject {
  "contact_revision"?: string | null;
  "delete_revision"?: string | null;
  "profile_pending"?: boolean | null;
  "id": string;
  "created_at": string;
  "display_name": string | null;
  "phone": string | null;
  "email": string | null;
  "national_code": string | null;
  "status": number;
  "active_sessions": number;
  "roles": UserChangePasswordPutResponseDataUserRoles[];
  "linked_providers": string[];
  "manage_profile"?: UserChangePasswordPutResponseDataUserManageProfile | null;
}
export interface UserChangePasswordPutResponseData extends JsonObject {
  "user": UserChangePasswordPutResponseDataUser;
}
export interface UserChangePasswordPutResponse extends ApiEnvelope<UserChangePasswordPutResponseData> {
}

/** Backend request type: UpdateUserRoles. */
export interface UserChangeRolesPatchInput extends JsonObject {
  "roles"?: string[] | null;
}
/** Backend response type: UserResponse. */
export interface UserChangeRolesPatchResponseDataUserRoles extends JsonObject {
  "id": string;
  "name": string;
}
export interface UserChangeRolesPatchResponseDataUserManageProfile extends JsonObject {
  "user_id": string;
  "display_name": string | null;
  "email": string | null;
}
export interface UserChangeRolesPatchResponseDataUser extends JsonObject {
  "contact_revision"?: string | null;
  "delete_revision"?: string | null;
  "profile_pending"?: boolean | null;
  "id": string;
  "created_at": string;
  "display_name": string | null;
  "phone": string | null;
  "email": string | null;
  "national_code": string | null;
  "status": number;
  "active_sessions": number;
  "roles": UserChangeRolesPatchResponseDataUserRoles[];
  "linked_providers": string[];
  "manage_profile"?: UserChangeRolesPatchResponseDataUserManageProfile | null;
}
export interface UserChangeRolesPatchResponseData extends JsonObject {
  "user": UserChangeRolesPatchResponseDataUser;
}
export interface UserChangeRolesPatchResponse extends ApiEnvelope<UserChangeRolesPatchResponseData> {
}

/** Backend request type: UpdateUserRoles. */
export interface UserChangeRolesPutInput extends JsonObject {
  "roles"?: string[] | null;
}
/** Backend response type: UserResponse. */
export interface UserChangeRolesPutResponseDataUserRoles extends JsonObject {
  "id": string;
  "name": string;
}
export interface UserChangeRolesPutResponseDataUserManageProfile extends JsonObject {
  "user_id": string;
  "display_name": string | null;
  "email": string | null;
}
export interface UserChangeRolesPutResponseDataUser extends JsonObject {
  "contact_revision"?: string | null;
  "delete_revision"?: string | null;
  "profile_pending"?: boolean | null;
  "id": string;
  "created_at": string;
  "display_name": string | null;
  "phone": string | null;
  "email": string | null;
  "national_code": string | null;
  "status": number;
  "active_sessions": number;
  "roles": UserChangeRolesPutResponseDataUserRoles[];
  "linked_providers": string[];
  "manage_profile"?: UserChangeRolesPutResponseDataUserManageProfile | null;
}
export interface UserChangeRolesPutResponseData extends JsonObject {
  "user": UserChangeRolesPutResponseDataUser;
}
export interface UserChangeRolesPutResponse extends ApiEnvelope<UserChangeRolesPutResponseData> {
}

/** Backend response type: Value. */
export interface UserReadGetApiV1UsersUserIdIdentityKeysResponse extends ApiEnvelope<JsonValue> {
}

/** Backend response type: UserResponse. */
export interface UserUserLogoutGetResponseDataUserRoles extends JsonObject {
  "id": string;
  "name": string;
}
export interface UserUserLogoutGetResponseDataUserManageProfile extends JsonObject {
  "user_id": string;
  "display_name": string | null;
  "email": string | null;
}
export interface UserUserLogoutGetResponseDataUser extends JsonObject {
  "contact_revision"?: string | null;
  "delete_revision"?: string | null;
  "profile_pending"?: boolean | null;
  "id": string;
  "created_at": string;
  "display_name": string | null;
  "phone": string | null;
  "email": string | null;
  "national_code": string | null;
  "status": number;
  "active_sessions": number;
  "roles": UserUserLogoutGetResponseDataUserRoles[];
  "linked_providers": string[];
  "manage_profile"?: UserUserLogoutGetResponseDataUserManageProfile | null;
}
export interface UserUserLogoutGetResponseData extends JsonObject {
  "user": UserUserLogoutGetResponseDataUser;
}
export interface UserUserLogoutGetResponse extends ApiEnvelope<UserUserLogoutGetResponseData> {
}

/** Backend response type: UserRoleMembershipSnapshot. */
export type UserRoleMembershipsGetResponse = import("./memberships.js").UserRoleMembershipSnapshotResponse;

/** Backend request type: AddUserRoleMemberships. */
export type UserRoleMembershipsPostInput = import("./memberships.js").AddUserRoleMemberships;
/** Backend response type: AddUserRoleMembershipsResult. */
export type UserRoleMembershipsPostResponse = import("./memberships.js").AddUserRoleMembershipsResponse;

/** Backend response type: raw-response. */
export type UserRoleOptionsGetResponse = Awaited<ReturnType<import("./resources.js").IdpUserResource["roleOptions"]>>["data"];

/** Backend request type: UpdateUserStatus. */
export interface UserUserSetStatusPatchInput extends JsonObject {
  "enabled": boolean;
}
/** Backend response type: UserResponse. */
export interface UserUserSetStatusPatchResponseDataUserRoles extends JsonObject {
  "id": string;
  "name": string;
}
export interface UserUserSetStatusPatchResponseDataUserManageProfile extends JsonObject {
  "user_id": string;
  "display_name": string | null;
  "email": string | null;
}
export interface UserUserSetStatusPatchResponseDataUser extends JsonObject {
  "contact_revision"?: string | null;
  "delete_revision"?: string | null;
  "profile_pending"?: boolean | null;
  "id": string;
  "created_at": string;
  "display_name": string | null;
  "phone": string | null;
  "email": string | null;
  "national_code": string | null;
  "status": number;
  "active_sessions": number;
  "roles": UserUserSetStatusPatchResponseDataUserRoles[];
  "linked_providers": string[];
  "manage_profile"?: UserUserSetStatusPatchResponseDataUserManageProfile | null;
}
export interface UserUserSetStatusPatchResponseData extends JsonObject {
  "user": UserUserSetStatusPatchResponseDataUser;
}
export interface UserUserSetStatusPatchResponse extends ApiEnvelope<UserUserSetStatusPatchResponseData> {
}

/** Backend request type: UpdateUserStatus. */
export interface UserUserSetStatusPutInput extends JsonObject {
  "enabled": boolean;
}
/** Backend response type: UserResponse. */
export interface UserUserSetStatusPutResponseDataUserRoles extends JsonObject {
  "id": string;
  "name": string;
}
export interface UserUserSetStatusPutResponseDataUserManageProfile extends JsonObject {
  "user_id": string;
  "display_name": string | null;
  "email": string | null;
}
export interface UserUserSetStatusPutResponseDataUser extends JsonObject {
  "contact_revision"?: string | null;
  "delete_revision"?: string | null;
  "profile_pending"?: boolean | null;
  "id": string;
  "created_at": string;
  "display_name": string | null;
  "phone": string | null;
  "email": string | null;
  "national_code": string | null;
  "status": number;
  "active_sessions": number;
  "roles": UserUserSetStatusPutResponseDataUserRoles[];
  "linked_providers": string[];
  "manage_profile"?: UserUserSetStatusPutResponseDataUserManageProfile | null;
}
export interface UserUserSetStatusPutResponseData extends JsonObject {
  "user": UserUserSetStatusPutResponseDataUser;
}
export interface UserUserSetStatusPutResponse extends ApiEnvelope<UserUserSetStatusPutResponseData> {
}

/** Backend query type: DirectoryQuery. */
export interface UserUsersDirectoryGetQuery extends QueryParams {
  "search": string;
}
/** Backend response type: DirectoryUserListResponse. */
export interface UserUsersDirectoryGetResponseDataUsers extends JsonObject {
  "id": string;
  "display_name": string | null;
  "phone": string | null;
  "email": string | null;
}
export interface UserUsersDirectoryGetResponseData extends JsonObject {
  "users": UserUsersDirectoryGetResponseDataUsers[];
}
export interface UserUsersDirectoryGetResponse extends ApiEnvelope<UserUsersDirectoryGetResponseData> {
}

/** Backend query type: StatisticsQuery. */
export interface UserStatisticsGetQuery extends QueryParams {
  "edges": string;
}
/** Backend response type: raw-response. */
export type UserStatisticsGetResponse = Awaited<ReturnType<import("./resources.js").IdpUserResource["insights"]>>["data"];

/** Backend query type: Lookup. */
export interface UserReadGetApiV1UsersLabelsQuery extends QueryParams {
  "ids": string;
}
/** Backend response type: Vec<AccountLabel>. */
export type UserReadGetApiV1UsersLabelsResponse = Awaited<ReturnType<import("./resources.js").IdpUserResource["labels"]>>["data"];

/** Backend request type: FullRegister. */
export interface UserRegisterPostInput extends JsonObject {
  "phone"?: string | null;
  "email"?: string | null;
  "national_code"?: string | null;
  "role"?: string | null;
  "roles"?: string[] | null;
}
/** Backend response type: FindUserResponse. */
export interface UserRegisterPostResponseDataUser extends JsonObject {
  "user_id": string;
  "created": boolean;
}
export interface UserRegisterPostResponseData extends JsonObject {
  "user": UserRegisterPostResponseDataUser;
}
export interface UserRegisterPostResponse extends ApiEnvelope<UserRegisterPostResponseData> {
}

/** Backend request type: EmailRegister. */
export interface UserRegisterWithEmailPostInput extends JsonObject {
  "email": string;
}
/** Backend response type: RegisterResponse. */
export interface UserRegisterWithEmailPostResponseDataOtpSent extends JsonObject {
  "phone": boolean;
  "email": boolean;
  "autofill_tag"?: string | null;
}
export interface UserRegisterWithEmailPostResponseData extends JsonObject {
  "user_id": string;
  "otp_sent": UserRegisterWithEmailPostResponseDataOtpSent;
}
export interface UserRegisterWithEmailPostResponse extends ApiEnvelope<UserRegisterWithEmailPostResponseData> {
}

/** Backend request type: PhoneRegister. */
export interface UserRegisterWithPhonePostInput extends JsonObject {
  "phone": string;
  "role"?: string | null;
  "roles"?: string[] | null;
}
/** Backend response type: RegisterResponse. */
export interface UserRegisterWithPhonePostResponseDataOtpSent extends JsonObject {
  "phone": boolean;
  "email": boolean;
  "autofill_tag"?: string | null;
}
export interface UserRegisterWithPhonePostResponseData extends JsonObject {
  "user_id": string;
  "otp_sent": UserRegisterWithPhonePostResponseDataOtpSent;
}
export interface UserRegisterWithPhonePostResponse extends ApiEnvelope<UserRegisterWithPhonePostResponseData> {
}

/** Backend query type: RegistrationStatsQuery. */
export interface UserUsersRegistrationStatsGetQuery extends QueryParams {
  "range"?: string | null;
}
/** Backend response type: RegistrationStatsResponse. */
export interface UserUsersRegistrationStatsGetResponseDataPoints extends JsonObject {
  "bucket": string;
  "registrations": number;
}
export interface UserUsersRegistrationStatsGetResponseData extends JsonObject {
  "points": UserUsersRegistrationStatsGetResponseDataPoints[];
}
export interface UserUsersRegistrationStatsGetResponse extends ApiEnvelope<UserUsersRegistrationStatsGetResponseData> {
}

/** Backend query type: RosterQuery. */
export interface UserRosterGetQuery extends QueryParams {
  "search"?: string | null;
  "status"?: string | null;
  "page"?: number | null;
  "per_page"?: number | null;
  "created_from"?: string | null;
  "created_before"?: string | null;
}
/** Backend response type: raw-response. */
export type UserRosterGetResponse = Awaited<ReturnType<import("./resources.js").IdpUserResource["roster"]>>["data"];

/** Backend response type: UserSelfResponse. */
export interface UserUserFindSelfGetResponseDataRoles extends JsonObject {
  "id": string;
  "name": string;
}
export interface UserUserFindSelfGetResponseDataPermissions extends JsonObject {
  "id": string;
  "name": string;
}
export interface UserUserFindSelfGetResponseData extends JsonObject {
  "display_name": string | null;
  "contact_updates": number;
  "id": string;
  "phone": string | null;
  "email": string | null;
  "national_code": string | null;
  "status": number;
  "roles": UserUserFindSelfGetResponseDataRoles[];
  "permissions": UserUserFindSelfGetResponseDataPermissions[];
}
export interface UserUserFindSelfGetResponse extends ApiEnvelope<UserUserFindSelfGetResponseData> {
}

/** Backend request type: UpdateUser. */
export interface UserUserUpdateSelfPatchInput extends JsonObject {
  "phone"?: string | null;
  "email"?: string | null;
  "national_code"?: string | null;
}
/** Backend response type: UserSelfResponse. */
export interface UserUserUpdateSelfPatchResponseDataRoles extends JsonObject {
  "id": string;
  "name": string;
}
export interface UserUserUpdateSelfPatchResponseDataPermissions extends JsonObject {
  "id": string;
  "name": string;
}
export interface UserUserUpdateSelfPatchResponseData extends JsonObject {
  "display_name": string | null;
  "contact_updates": number;
  "id": string;
  "phone": string | null;
  "email": string | null;
  "national_code": string | null;
  "status": number;
  "roles": UserUserUpdateSelfPatchResponseDataRoles[];
  "permissions": UserUserUpdateSelfPatchResponseDataPermissions[];
}
export interface UserUserUpdateSelfPatchResponse extends ApiEnvelope<UserUserUpdateSelfPatchResponseData> {
}

/** Backend response type: serde_json::Value. */
export type UserStatusGetResponse = import("./contracts.types.js").PasswordStatusResponse;

/** Backend request type: PasswordInput. */
export interface UserSavePutInput extends JsonObject {
  "current_password"?: string | null;
  "password": string;
}
/** Backend response type: serde_json::Value. */
export type UserSavePutResponse = import("./contracts.types.js").PasswordStatusResponse;

/** Backend response type: Value. */
export type IdpPhoneLinkStatusResponse = import("./phone-link.js").PhoneLinkStatusResponse;

/** Backend request type: Phone. */
export type IdpPhoneLinkSendInput = import("./phone-link.js").PhoneLinkSendInput;
/** Backend response type: Value. */
export type IdpPhoneLinkSendResponse = import("./phone-link.js").PhoneLinkSendResponse;

/** Backend request type: Code. */
export type IdpPhoneLinkConfirmInput = import("./phone-link.js").PhoneLinkConfirmInput;
/** Backend response type: Value. */
export type IdpPhoneLinkConfirmResponse = import("./phone-link.js").PhoneLinkConfirmResponse;

/** Backend response type: UserStatsResponse. */
export interface UserUsersStatsGetResponseData extends JsonObject {
  "users_count": number;
  "active_users_count": number;
  "active_sessions_count": number;
}
export interface UserUsersStatsGetResponse extends ApiEnvelope<UserUsersStatsGetResponseData> {
}

/** Backend response type: bool. */
export interface UserSyncUsersGetResponse extends ApiEnvelope<boolean> {
}

/** Backend response type: Catalog. */
export type VisibilityCatalogGetResponse = import("./visibility.js").VisibilityCatalogResponse;

/** Backend request type: ResolveRequest. */
export type VisibilityResolvePostInput = import("./visibility.js").ResolveVisibilityInput;
/** Backend response type: EffectiveScope. */
export type VisibilityResolvePostResponse = import("./visibility.js").EffectiveVisibilityResponse;

/** Backend response type: RuleSet. */
export type VisibilityRoleGetResponse = import("./visibility.js").VisibilityRulesResponse;

/** Backend request type: SaveRules. */
export type VisibilityRolePutInput = import("./visibility.js").SaveVisibilityRulesInput;
/** Backend response type: RuleSet. */
export type VisibilityRolePutResponse = import("./visibility.js").VisibilityRulesResponse;

/** Backend response type: RoleTargetScope. */
export type VisibilityRoleScopeGetResponse = import("./visibility.js").VisibilityRoleScopeResponse;

/** Backend request type: SaveRoleTargetScope. */
export type VisibilityRoleScopePutInput = import("./visibility.js").SaveVisibilityRoleScopeInput;
/** Backend response type: RoleTargetScope. */
export type VisibilityRoleScopePutResponse = import("./visibility.js").VisibilityRoleScopeResponse;

/** Backend response type: HealthResponse. */
export type RouterStatusRouteGetResponse = import("@faiber/sdk-core").ServiceHealthResponse;

/** Backend response type: infera_flow_sdk::FlowIntegrationResponse. */
export type IntegrationFlowIntegrationShowGetResponse = import("./contracts.types.js").IdpFlowIntegrationResponse;

/** Backend query type: AuthorizeQuery. */
export interface OidcAuthorizeGetQuery extends QueryParams {
  "response_type": string;
  "client_id": string;
  "redirect_uri": string;
  "scope": string;
  "state": string;
  "nonce"?: string | null;
  "ui_locales"?: string | null;
  "code_challenge": string;
  "code_challenge_method": string;
}
/** Backend response type: redirect. */
export type OidcAuthorizeGetResponse = void;

/** Backend request type: BackchannelLogoutForm. */
export interface OidcBackchannelLogoutPostInput extends JsonObject {
  "logout_token": string;
}
/** Backend response type: no-content. */
export type OidcBackchannelLogoutPostResponse = void;

/** Backend request type: TokenOnly. */
export interface OidcIntrospectPostInput extends JsonObject {
  "token": string;
  "client_id"?: string | null;
  "client_secret"?: string | null;
}
/** Backend response type: Value. */
export type OidcIntrospectPostResponse = import("./contracts.types.js").OidcIntrospection;

/** Backend response type: Value. */
export type OidcJwksGetResponse = import("./contracts.types.js").OidcJwks;

/** Backend response type: api. */
export type OidcLogoutGetResponse = void;

/** Backend response type: api. */
export type OidcLogoutPostResponse = void;

/** Backend request type: TokenOnly. */
export interface OidcRevokePostInput extends JsonObject {
  "token": string;
  "client_id"?: string | null;
  "client_secret"?: string | null;
}
/** Backend response type: no-content. */
export type OidcRevokePostResponse = void;

/** Backend request type: TokenForm. */
export interface OidcTokenPostInput extends JsonObject {
  "grant_type": string;
  "code"?: string | null;
  "redirect_uri"?: string | null;
  "client_id"?: string | null;
  "client_secret"?: string | null;
  "code_verifier"?: string | null;
  "refresh_token"?: string | null;
  "device_id"?: string | null;
  "subject_token"?: string | null;
  "subject_token_type"?: string | null;
  "scope"?: string | null;
}
/** Backend response type: TokenResponse. */
export interface OidcTokenPostResponseData extends JsonObject {
  "access_token": string;
  "token_type": string;
  "expires_in": number;
  "scope": string;
  "id_token": string;
  "refresh_token"?: string | null;
}
export type OidcTokenPostResponse = OidcTokenPostResponseData;

/** Backend response type: Value. */
export type OidcUserinfoGetResponse = import("./contracts.types.js").OidcUserInfo;

/** Backend response type: Value. */
export type OidcUserinfoPostResponse = import("./contracts.types.js").OidcUserInfo;
