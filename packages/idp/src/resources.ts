import { ServiceApi, type Identifier, type QueryParams, type RequestOptions } from '@faiber/sdk-core';
import { IdpOperations } from './operations.js';
import type { ManagedAccountResponse, AccountRosterQuery,AccountRosterResponse,AccountInsightsResponse,RoleOptionsResponse,IdpFilteredDirectoryResponse, AccountLabelsResponse, CreateRoleInput, CreateUserInput, IdpUserListQuery, UpdateRoleInput, UpdateUserInput } from './types.js';

/** Managed identity CRUD. Uses native page/per_page filters and native deletion envelopes. */
export class IdpUserResource extends ServiceApi {
  private get operations() { return new IdpOperations(this.client); }
  /** List users with idp:user:read; page defaults to 1, per_page to 20 and clamps to 1–100.
   * @param params Native search/status/current-role filters and pagination.
   * @param options Authentication, cancellation and Axios options.
   * @returns Full response with users, total, page, per_page and optional filter acknowledgement.
   * @throws AxiosError for denied permission, invalid filters or query failures.
   */
  list(params?: IdpUserListQuery, options?: RequestOptions) { return this.client.get<IdpFilteredDirectoryResponse>("/api/v1/users",params,options); }
  /** List-only access with idp:user:list. Searches visible names and exact account UUIDs.
   * Contacts, role assignments and authentication data are never returned.
   */
  roster(params?:AccountRosterQuery,options?:RequestOptions){
    return this.client.get<AccountRosterResponse>("/api/v1/users/roster",params,options);
  }
  /** Scoped account totals and registrations for 1 to 100 half-open intervals.
   * Requires idp:user:statistics. Pass increasing RFC 3339 instants, including the final exclusive endpoint.
   */
  insights(edges:readonly string[],options?:RequestOptions){
    const times=edges.map(value=>Date.parse(value));
    if(edges.length<2||edges.length>101||times.some((n,i)=>!Number.isFinite(n)||!/(Z|[+-]\d\d:\d\d)$/i.test(edges[i]!)||i>0&&n<=times[i-1]!)){
      throw new RangeError("Expected 2 to 101 increasing instants with timezone");
    }
    return this.client.get<AccountInsightsResponse>("/api/v1/users/insights",{edges:edges.join(",")},options);
  }
  /** Current role choices for this user. Requires scoped read and role-assignment permissions. */
  roleOptions(id:Identifier,options?:RequestOptions){
    return this.client.get<RoleOptionsResponse>("/api/v1/users/"+encodeURIComponent(id)+"/role-options",undefined,options);
  }
  /** Resolve one page of account labels with idp:user:read. Unavailable IDs are omitted.
   * @param ids One to 100 UUIDs, combined with the caller's current account visibility.
   * @param options Authentication and cancellation.
   * @returns Native response with display names and enabled flags. Match by ID, never by position.
   * @throws RangeError for invalid IDs or count. The server requires support for account labels.
   */
  labels(ids: readonly string[], options?: RequestOptions) {
    if (!ids.length || ids.length > 100 || ids.some(id => !/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i.test(id) || /^0[-0]+$/.test(id))) {
      throw new RangeError("Expected 1 to 100 account UUIDs");
    }
    const keys = [...new Set(ids.map(id => id.toLowerCase()))];
    return this.client.get<AccountLabelsResponse>("/api/v1/users/labels", { ids: keys.join(",") }, options);
  }
  /** Read one native user UUID with idp:user:read; returns the full user envelope or Axios 404. */
  show(id: Identifier, _params?: QueryParams, options?: RequestOptions) { return this.client.get<ManagedAccountResponse>(`/api/v1/users/${encodeURIComponent(id)}`,undefined,options); }
  /** Create an identity with idp:user:create; requires an identifier, rejects duplicates (409), returns its full envelope. */
  create(data: CreateUserInput, options?: RequestOptions<CreateUserInput>) { return this.client.post<ManagedAccountResponse, CreateUserInput>("/api/v1/users", data, options); }
  /** Update identity fields with idp:user:update; returns the full user envelope; validation fails with 422. */
  update(id: Identifier, data: UpdateUserInput, options?: RequestOptions<UpdateUserInput>) { return this.client.patch<ManagedAccountResponse, UpdateUserInput>(`/api/v1/users/${encodeURIComponent(id)}`, data, options); }
  /** Patch reviewed contact details using the current GET revision. Omitted fields survive,
   * explicit null clears an identifier. IDP returns 412 if another editor saved first.
   * @param id Account UUID.
   * @param revision Unquoted contact_revision from users.show.
   * @param data Changed fields only. Requires idp:user:update on this person.
   * @param options Per-request overrides including timeout and cancellation.
   * @returns The updated account and revision in data.user.
   */
  updateReviewed(id: Identifier, revision: string, data: UpdateUserInput, options?: RequestOptions<UpdateUserInput>) {
    if (!/^[a-f0-9]{64}$/.test(revision)) throw new RangeError("Invalid contact revision");
    return this.update(id, data, {...options, headers: {...options?.headers, "If-Match": '"'+revision+'"'}});
  }
  /** PUT identity fields with idp:user:update. Omitted phone, email and national_code fields are cleared by current IDP. */
  replace(id: Identifier, data: UpdateUserInput, options?: RequestOptions<UpdateUserInput>) { return this.client.put<ManagedAccountResponse, UpdateUserInput>(`/api/v1/users/${encodeURIComponent(id)}`, data, options); }
  /**
   * Remove a reviewed account with idp:user:delete.
   * @param id Identity account UUID.
   * @param revision Unquoted delete_revision from users.show.
   * @param options Per-request overrides including timeout and cancellation.
   * @returns The previous identity in data.user. Self (406), linked (409) and stale (412) accounts remain.
   */
  deleteReviewed(id:Identifier,revision:string,options?:RequestOptions){
    if (!/^[a-f0-9]{64}$/.test(revision)) throw new RangeError("Invalid deletion revision");
    return this.delete(id,{...options,headers:{...options?.headers,"If-Match":'"'+revision+'"'}});
  }
  /** Low-level delete. Current IDP requires idp:user:delete and If-Match, see deleteReviewed. */
  delete(id: Identifier, options?: RequestOptions) { return this.operations.userUserDeleteDelete(id, options); }
}
/** Local role CRUD. Deletion returns data.id/name; no generic deletion flag is fabricated. */
export class IdpRoleResource extends ServiceApi {
  private get operations() { return new IdpOperations(this.client); }
  /** List local roles with idp:acl:read; returns the complete role-list response or Axios authorization failure. */
  list(_params?: QueryParams, options?: RequestOptions) { return this.operations.aclRolesIndexGet(options); }
  /** Read a role and its permissions with idp:acl:read; unknown UUIDs return Axios 404. */
  show(id: Identifier, _params?: QueryParams, options?: RequestOptions) { return this.operations.aclRolesShowGet(id, options); }
  /** Create a role with idp:acl:create. Assigning permissions also requires idp:acl:update. Read roleGrants to confirm its selection. */
  create(data: CreateRoleInput, options?: RequestOptions<CreateRoleInput>) { return this.operations.aclRolesCreatePost(data, options); }
  /** Replace the complete permission set with idp:acl:update; protected admin role returns 406. Prefer reviewed deltas. */
  update(id: Identifier, data: UpdateRoleInput, options?: RequestOptions<UpdateRoleInput>) { return this.operations.aclRolesUpdatePatch(id, data, options); }
  /** PUT full permission replacement with idp:acl:update; protected admin role returns 406. */
  replace(id: Identifier, data: UpdateRoleInput, options?: RequestOptions<UpdateRoleInput>) { return this.operations.aclRolesUpdatePut(id, data, options); }
  /** Delete an unused role under idp:acl:delete after checking both grants and scope.
   * @param id Local role UUID.
   * @param revision Unquoted delete_revision from authority.roleGrants.
   * @param options Per-request overrides including timeout and cancellation.
   * @returns The removed role ID and name. Protected (406), referenced (409), and stale (412) roles stay unchanged.
   */
  deleteReviewed(id:Identifier,revision:string,options?:RequestOptions){
    if (!/^[a-f0-9]{64}$/.test(revision)) throw new RangeError("Invalid deletion revision");
    return this.delete(id,{...options,headers:{...options?.headers,"If-Match":'"'+revision+'"'}});
  }
  /** Low-level delete. Current IDP requires idp:acl:delete and If-Match, see deleteReviewed. */
  delete(id: Identifier, options?: RequestOptions) { return this.operations.aclRolesDeleteDelete(id, options); }
}
