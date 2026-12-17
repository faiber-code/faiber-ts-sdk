import type { ActiveRoleFilter } from "./authority.js";
import type { ApiEnvelope, JsonObject, QueryParams, } from "@faiber/sdk-core";
/** Login with a public IDP client; credentials are exchanged only for HttpOnly session cookies. */
export type BrowserLoginInput =
    | { client_id: string; method: "password"; identifier: string; password: string }
    | { client_id: string; method: "otp"; identifier: string; code: string };
export interface User extends JsonObject {
    id: string;
    /** Account registration timestamp in UTC. */
    created_at: string;
    display_name: string | null;
    linked_providers: string[];
    phone: string | null;
    email: string | null;
    national_code: string | null;
    status: number;
    active_sessions: number;
    roles: Role[];
}
export interface Role extends JsonObject {
    id: string;
    name: string;
    title?: string;
    permissions?: Permission[];
}
export interface Permission extends JsonObject {
    id: string;
    name: string;
    title?: string;
    description?: string | null;
}
export interface OAuthProvider extends JsonObject {
    name: string;
    enabled: boolean;
    authorization_url?: string;
}
/** An identity provider account linked to the authenticated IDP user. */
export interface LinkedIdentity extends JsonObject {
    /** Provider key, for example `faiber`, `google`, or `github`. */
    provider: string;
    /** Stable subject identifier issued by the linked provider. */
    provider_id: string;
    /** Timestamp at which the identity was linked. */
    linked_at: string;
}
/** Linked identities owned by the authenticated IDP user. */
export interface LinkedIdentityListData extends JsonObject {
    identities: LinkedIdentity[];
}
/** Query for the linked main-Faiber account's metered daily costs. */
export interface LinkedFaiberBillingQuery extends QueryParams {
    /** Optional sandbox project whose effective pricing should be projected. */
    project?: string;
    page?: number;
    page_size?: number;
    from?: string;
    to?: string;
    tz_offset_minutes?: number;
}
/** Main-Faiber wallet resolved by the sandbox IDP from the signed-in local profile. */
export interface LinkedFaiberWallet extends JsonObject {
    profile_id: string;
    balance: string;
    currency: string;
}
export interface LinkedFaiberDailyCost extends JsonObject {
    date: string;
    resourceCost: string;
    llmCost: string;
    totalCost: string;
    transactionCount: number;
    currency: string;
}
export interface LinkedFaiberDailyCostsPage extends JsonObject {
    items: LinkedFaiberDailyCost[];
    total: number;
    page: number;
    pageSize: number;
}
/** Billing projection for the main Faiber account linked to the current sandbox user. */
export interface LinkedFaiberBilling extends JsonObject {
    provider_id: string;
    wallet: LinkedFaiberWallet;
    daily_costs: LinkedFaiberDailyCostsPage;
    project_pricing: LinkedFaiberProjectPricing | null;
}
/** Effective pricing for a project billed to the linked main-Faiber account. */
export interface LinkedFaiberProjectPricing extends JsonObject {
    project: string;
    currency: string;
    fixed_monthly_price: string | null;
    hourly_price: string;
    daily_estimate: string;
    monthly_estimate: string;
}
export interface LinkedFaiberBillingResponse extends ApiEnvelope<LinkedFaiberBilling> {
}
export interface LinkedFaiberTopUpInput extends JsonObject {
    amount: string | number;
    currency?: string | null;
}
export interface LinkedFaiberTopUp extends JsonObject {
    purchase_id: string;
    payment_url: string;
}
export interface LinkedFaiberTopUpResponse extends ApiEnvelope<LinkedFaiberTopUp> {
}
export interface SessionClient extends JsonObject {
    id: string;
    name: string;
}
export interface Session extends JsonObject {
    id: string;
    client: SessionClient;
    browser: string;
    operating_system: string;
    device_id: string | null;
    user_agent: string | null;
    ip_address: string | null;
    ip_address_v6: string | null;
    created_at: string;
    last_accessed: string | null;
    is_current: boolean;
}
export interface SessionListResponse extends ApiEnvelope<Session[]> {
}
export interface LoginInput {
    grant_type: string;
    username: string;
    password: string;
    client_id: string;
    client_secret: string;
    device_id?: string;
}
export interface WebLoginInput extends LoginInput {
}
export interface AccountLoginInput {
    account: string;
    device_id?: string;
}
export interface OtpLoginInput {
    grant_type: string;
    username: string;
    otp_code: string;
    client_id: string;
    client_secret: string;
    device_id?: string;
}
export interface RegisterUserInput extends JsonObject {
    phone?: string;
    email?: string;
    national_code?: string;
    /** Public registration rejects this field with 403. Use managed user creation to assign roles. */
    role?: string;
    /** Public registration rejects this field with 403. */
    roles?: string[];
}
/** Native wire input shared with the complete operation; Rust nullable/default fields are preserved. */
export type CreateUserInput = import("./operations.types.js").UserUserCreatePostInput & {display_name?:string|null};
/** Native wire input shared with the complete operation; Rust nullable/default fields are preserved. */
export type UpdateUserInput = import("./operations.types.js").UserUserUpdatePatchInput & {display_name?:string|null};
export interface ChangePasswordInput {
    password?: string;
}
export interface ChangeRolesInput {
    roles: string[];
}
export interface SetUserStatusInput {
    enabled: boolean;
}
/** Native wire input shared with the complete operation; Rust nullable/default fields are preserved. */
export type CreateRoleInput = import("./operations.types.js").AclRolesCreatePostInput;
/** Native wire input shared with the complete operation; Rust nullable/default fields are preserved. */
export type UpdateRoleInput = import("./operations.types.js").AclRolesUpdatePatchInput;
export interface AuthTokens {
    access_token: string;
    refresh_token: string;
    expires_in: number;
    scope: string;
}
export interface AuthTokensResponse extends ApiEnvelope<AuthTokens> {
}
export interface ValidateSessionData {
    user_id: string;
}
/** Forward-auth success contains no data/user object; the principal is in response headers. */
export interface ValidateSessionResponse { status: string; message: string }
export interface UserData extends JsonObject { user: User; }
export interface UserResponse extends ApiEnvelope<UserData> {
}
export interface UserListData extends JsonObject { directory_filters?: number; users: User[]; total: number; page: number; per_page: number; role_filter?: ActiveRoleFilter; }
export interface UserListResponse extends ApiEnvelope<UserListData> {
}
export interface UserSelf extends JsonObject { display_name?: string | null; contact_updates?:number; id: string; phone: string | null; email: string | null; national_code: string | null; status: number; roles: Role[]; permissions: Permission[]; }
export interface UserSelfResponse extends ApiEnvelope<UserSelf> {
}
export interface RoleData extends JsonObject { role: Role; }
export interface RoleResponse extends ApiEnvelope<RoleData> {
}
export interface RoleListData extends JsonObject { roles: Role[]; }
export interface RoleListResponse extends ApiEnvelope<RoleListData> {
}
export interface PermissionListData extends JsonObject { permissions: Permission[]; services: string[]; }
export interface PermissionResponse extends ApiEnvelope<Permission> {
}
export interface PermissionListResponse extends ApiEnvelope<PermissionListData> {
}
export interface OAuthProviderListData extends JsonObject { providers: string[] }
export interface OAuthProviderListResponse extends ApiEnvelope<OAuthProviderListData> {
}
export interface LinkedIdentityListResponse extends ApiEnvelope<LinkedIdentityListData> {
}
export interface LogoutUserResponse extends UserResponse {
}

/** Public registration resolves or creates an identity; it does not return a managed UserResource. */
export interface RegistrationUser extends JsonObject { user_id: string; created: boolean }
export interface RegistrationData extends JsonObject { user: RegistrationUser }
export type RegistrationResponse = ApiEnvelope<RegistrationData>;
export interface DirectoryWindow {
    /** RFC 3339 lower bound, inclusive. */
    created_from?:string;
    /** RFC 3339 upper bound, exclusive. */
    created_before?:string;
}
export interface AccountRosterQuery extends QueryParams,DirectoryWindow {
    page?:number;per_page?:number;search?:string;status?:"enabled"|"disabled";
}
export interface AccountRosterItem {
    id:string;display_name:string|null;status:number;created_at:string;
}
export type AccountRosterResponse=ApiEnvelope<{page:number;per_page:number;total:number;users:AccountRosterItem[]}>;
export type RoleOptionsResponse=ApiEnvelope<{user_id:string;roles:{id:string;name:string}[]}>;
export type AccountInsightsResponse=ApiEnvelope<{
    scoped:boolean;total:number;enabled:number;disabled:number;signed_in:number;active_sessions:number;registrations:number[];
}>;
export type IdpUserListQuery = import("./operations.types.js").UserUsersIndexGetQuery & DirectoryWindow & {has_session?:boolean};
export type IdpFilteredDirectoryResponse=ApiEnvelope<import("./operations.types.js").UserUsersIndexGetResponseData & {directory_filters?:number}>;

/** Minimal, visibility-filtered identity label. Missing IDs can be outside the actor's scope. */
export interface AccountLabel extends JsonObject {
    id: string;
    display_name: string | null;
    enabled: boolean;
}
export type AccountLabelsResponse = ApiEnvelope<AccountLabel[]>;

/** Opaque contact revision is omitted by older IDP deployments and by the directory. */
export type ManagedAccountResponse=ApiEnvelope<{
  user:import("./operations.types.js").UserUserFindGetResponseDataUser & {
    /** If-Match input for contact edits and status changes. */
    contact_revision?:string;
    /** Fresh deletion proof covers contacts, status and memberships. Available on show. */
    delete_revision?:string;
    /** True until the broker confirms the latest Profile notification. */
    profile_pending?:boolean;
  };
}>;
