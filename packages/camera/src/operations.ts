// Generated from the Camera route review by packages/camera/generate.mjs.
import { ServiceApi, axios, type RawAxiosHeaders, type RequestOptions } from "@faiber/sdk-core";
import type * as T from "./operations.types.js";
import type { Adapter, Revision, UUID } from "./types.js";

export class CameraOperations extends ServiceApi {
  /**
   * Check service and database health. HTTP 503 indicates database failure.
   * Calls `GET /health` through FaiberClient. Public service metadata.
   * @param options Axios timeout, cancellation signal, credentials, headers and adapter.
   * @returns The complete Axios response including the typed payload and headers.
   * @throws AxiosError on network, authorization, validation, missing record or conflict errors.
   */
  health(options?: RequestOptions) {
    return this.client.request<T.HealthResponse>({
      ...options,
      method: "GET",
      url: `/health`,
    });
  }
  /**
   * Inspect the service's Flow trigger manifest and declared permissions.
   * Calls `GET /api/openapi.json` through FaiberClient. Public service metadata.
   * @param options Axios timeout, cancellation signal, credentials, headers and adapter.
   * @returns The complete Axios response including the typed payload and headers.
   * @throws AxiosError on network, authorization, validation, missing record or conflict errors.
   */
  openApi(options?: RequestOptions) {
    return this.client.request<T.OpenApiResponse>({
      ...options,
      method: "GET",
      url: `/api/openapi.json`,
    });
  }
  /**
   * Inspect the queue and enabled automation actions.
   * Calls `GET /api/v1/integration/flow` through FaiberClient. Public service metadata.
   * @param options Axios timeout, cancellation signal, credentials, headers and adapter.
   * @returns The complete Axios response including the typed payload and headers.
   * @throws AxiosError on network, authorization, validation, missing record or conflict errors.
   */
  flow(options?: RequestOptions) {
    return this.client.request<T.FlowResponse>({
      ...options,
      method: "GET",
      url: `/api/v1/integration/flow`,
    });
  }
  /**
   * Get the authenticated principal, available adapters and notification capabilities.
   * Calls `GET /api/v1/camera/identity` through FaiberClient. Requires any camera action permission via user Bearer token or secure session cookie.
   * @param options Axios timeout, cancellation signal, credentials, headers and adapter.
   * @returns The complete Axios response including the typed payload and headers.
   * @throws AxiosError on network, authorization, validation, missing record or conflict errors.
   */
  identity(options?: RequestOptions) {
    return this.client.request<T.IdentityResponse>({
      ...options,
      method: "GET",
      url: `/api/v1/camera/identity`,
    });
  }
  /**
   * List enabled flags, names and identifiers at the current revision, without camera configuration.
   * Calls `GET /api/v1/camera/index` through FaiberClient. Requires IDP camera:list_own or camera:list_all via user Bearer token or secure session cookie.
   * @param options Axios timeout, cancellation signal, credentials, headers and adapter.
   * @returns The complete Axios response including the typed payload and headers.
   * @throws AxiosError on network, authorization, validation, missing record or conflict errors.
   */
  index(options?: RequestOptions) {
    return this.client.request<T.IndexResponse>({
      ...options,
      method: "GET",
      url: `/api/v1/camera/index`,
    });
  }
  /**
   * Fetch the full configuration, node names and current revision.
   * Calls `GET /api/v1/camera/config` through FaiberClient. Requires IDP camera:read_own or camera:read_all via user Bearer token or secure session cookie.
   * @param options Axios timeout, cancellation signal, credentials, headers and adapter.
   * @returns The complete Axios response including the typed payload and headers.
   * @throws AxiosError on network, authorization, validation, missing record or conflict errors.
   */
  config(options?: RequestOptions) {
    return this.client.request<T.ConfigResponse>({
      ...options,
      method: "GET",
      url: `/api/v1/camera/config`,
    });
  }
  /**
   * Inspect each reporting node's last heartbeat and online state.
   * Calls `GET /api/v1/camera/status` through FaiberClient. Requires IDP camera:monitor_own or camera:monitor_all via user Bearer token or secure session cookie.
   * @param options Axios timeout, cancellation signal, credentials, headers and adapter.
   * @returns The complete Axios response including the typed payload and headers.
   * @throws AxiosError on network, authorization, validation, missing record or conflict errors.
   */
  status(options?: RequestOptions) {
    return this.client.request<T.StatusResponse>({
      ...options,
      method: "GET",
      url: `/api/v1/camera/status`,
    });
  }
  /**
   * Read the newest 200 configuration mutations in reverse revision order.
   * Calls `GET /api/v1/camera/audit` through FaiberClient. Requires IDP camera:audit_own or camera:audit_all via user Bearer token or secure session cookie.
   * @param options Axios timeout, cancellation signal, credentials, headers and adapter.
   * @returns The complete Axios response including the typed payload and headers.
   * @throws AxiosError on network, authorization, validation, missing record or conflict errors.
   */
  audit(options?: RequestOptions) {
    return this.client.request<T.AuditResponse>({
      ...options,
      method: "GET",
      url: `/api/v1/camera/audit`,
    });
  }
  /**
   * Read observations by source, time and label. Default 30, maximum 100, newest first.
   * Calls `GET /api/v1/camera/events` through FaiberClient. Requires IDP camera:events_own or camera:events_all via user Bearer token or secure session cookie.
   * @param params Optional source, time, limit and operation-specific filters.
   * @param options Axios timeout, cancellation signal, credentials, headers and adapter.
   * @returns The complete Axios response including the typed payload and headers.
   * @throws AxiosError on network, authorization, validation, missing record or conflict errors.
   */
  events(params?: T.EventsQuery, options?: RequestOptions) {
    return this.client.request<T.EventsResponse>({
      ...options,
      method: "GET",
      url: `/api/v1/camera/events`,
      params,
    });
  }
  /**
   * Read alerts by source, time and open state. Default 50, maximum 200, newest first.
   * Calls `GET /api/v1/camera/alerts` through FaiberClient. Requires IDP camera:alerts_own or camera:alerts_all via user Bearer token or secure session cookie.
   * @param params Optional source, time, limit and operation-specific filters.
   * @param options Axios timeout, cancellation signal, credentials, headers and adapter.
   * @returns The complete Axios response including the typed payload and headers.
   * @throws AxiosError on network, authorization, validation, missing record or conflict errors.
   */
  alerts(params?: T.AlertsQuery, options?: RequestOptions) {
    return this.client.request<T.AlertsResponse>({
      ...options,
      method: "GET",
      url: `/api/v1/camera/alerts`,
      params,
    });
  }
  /**
   * Read the latest JPEG. HTTP 404 indicates no active preview at the current revision.
   * Calls `GET /api/v1/camera/preview/{id}` through FaiberClient. Requires IDP camera:view_own or camera:view_all via user Bearer token or secure session cookie.
   * @param id Source UUID.
   * @param options Axios timeout, cancellation signal, credentials, headers and adapter.
   * @returns The complete Axios response including JPEG bytes and headers.
   * @throws AxiosError on network, authorization, validation, missing record or conflict errors.
   */
  preview(id: UUID, options?: RequestOptions) {
    return this.client.request<T.PreviewResponse>({
      ...options,
      method: "GET",
      url: `/api/v1/camera/preview/${encodeURIComponent(id)}`,
      responseType: "arraybuffer",
    });
  }
  /**
   * Mark an alert acknowledged. Repeating the request preserves the first actor and timestamp.
   * Calls `POST /api/v1/camera/alerts/{id}/acknowledge` through FaiberClient. Requires IDP camera:acknowledge_own or camera:acknowledge_all via user Bearer token or secure session cookie.
   * @param id Alert UUID.
   * @param options Axios timeout, cancellation signal, credentials, headers and adapter.
   * @returns The complete Axios response including the typed payload and headers.
   * @throws AxiosError on network, authorization, validation, missing record or conflict errors.
   */
  acknowledge(id: UUID, options?: RequestOptions) {
    return this.client.request<T.AcknowledgeResponse>({
      ...options,
      method: "POST",
      url: `/api/v1/camera/alerts/${encodeURIComponent(id)}/acknowledge`,
      data: {},
      headers: axios.AxiosHeaders.concat(options?.headers as RawAxiosHeaders, { "Content-Type": "application/json" }),
    });
  }
  /**
   * Enable an adapter module. A stale revision returns HTTP 409.
   * Calls `PUT /api/v1/camera/modules/{id}` through FaiberClient. Requires IDP camera:install_all via user Bearer token or secure session cookie.
   * @param id Registered adapter name.
   * @param revision Snapshot revision for If-Match, including zero on the initial write.
   * @param options Axios timeout, cancellation signal, credentials, headers and adapter.
   * @returns The complete Axios response including the typed payload and headers.
   * @throws AxiosError on network, authorization, validation, missing record or conflict errors.
   */
  installModule(id: Adapter, revision: Revision, options?: RequestOptions) {
    return this.client.request<T.InstallModuleResponse>({
      ...options,
      method: "PUT",
      url: `/api/v1/camera/modules/${encodeURIComponent(id)}`,
      data: {},
      headers: axios.AxiosHeaders.concat(options?.headers as RawAxiosHeaders, { "Content-Type": "application/json", "If-Match": String(revision) }),
    });
  }
  /**
   * Remove the adapter module. Validation rejects dangling dependencies. A stale revision returns HTTP 409.
   * Calls `DELETE /api/v1/camera/modules/{id}` through FaiberClient. Requires IDP camera:install_all via user Bearer token or secure session cookie.
   * @param id Registered adapter name.
   * @param revision Snapshot revision for If-Match, including zero on the initial write.
   * @param options Axios timeout, cancellation signal, credentials, headers and adapter.
   * @returns The complete Axios response including the typed payload and headers.
   * @throws AxiosError on network, authorization, validation, missing record or conflict errors.
   */
  uninstallModule(id: Adapter, revision: Revision, options?: RequestOptions) {
    return this.client.request<T.UninstallModuleResponse>({
      ...options,
      method: "DELETE",
      url: `/api/v1/camera/modules/${encodeURIComponent(id)}`,
      data: {},
      headers: axios.AxiosHeaders.concat(options?.headers as RawAxiosHeaders, { "Content-Type": "application/json", "If-Match": String(revision) }),
    });
  }
  /**
   * Create or replace the model definition and checksum. A stale revision returns HTTP 409.
   * Calls `PUT /api/v1/camera/models/{id}` through FaiberClient. Requires IDP camera:install_all via user Bearer token or secure session cookie.
   * @param id Record UUID.
   * @param data Typed JSON request.
   * @param revision Snapshot revision for If-Match, including zero on the initial write.
   * @param options Axios timeout, cancellation signal, credentials, headers and adapter.
   * @returns The complete Axios response including the typed payload and headers.
   * @throws AxiosError on network, authorization, validation, missing record or conflict errors.
   */
  saveModel(id: UUID, data: T.SaveModelInput, revision: Revision, options?: RequestOptions<T.SaveModelInput>) {
    return this.client.request<T.SaveModelResponse, T.SaveModelInput>({
      ...options,
      method: "PUT",
      url: `/api/v1/camera/models/${encodeURIComponent(id)}`,
      data,
      headers: axios.AxiosHeaders.concat(options?.headers as RawAxiosHeaders, { "Content-Type": "application/json", "If-Match": String(revision) }),
    });
  }
  /**
   * Remove the model definition and checksum. Validation rejects dangling dependencies. A stale revision returns HTTP 409.
   * Calls `DELETE /api/v1/camera/models/{id}` through FaiberClient. Requires IDP camera:install_all via user Bearer token or secure session cookie.
   * @param id Record UUID.
   * @param revision Snapshot revision for If-Match, including zero on the initial write.
   * @param options Axios timeout, cancellation signal, credentials, headers and adapter.
   * @returns The complete Axios response including the typed payload and headers.
   * @throws AxiosError on network, authorization, validation, missing record or conflict errors.
   */
  removeModel(id: UUID, revision: Revision, options?: RequestOptions) {
    return this.client.request<T.RemoveModelResponse>({
      ...options,
      method: "DELETE",
      url: `/api/v1/camera/models/${encodeURIComponent(id)}`,
      data: {},
      headers: axios.AxiosHeaders.concat(options?.headers as RawAxiosHeaders, { "Content-Type": "application/json", "If-Match": String(revision) }),
    });
  }
  /**
   * Create or replace the node and local source alias. A stale revision returns HTTP 409.
   * Calls `PUT /api/v1/camera/sources/{id}` through FaiberClient. Requires IDP camera:source_own or camera:source_all via user Bearer token or secure session cookie.
   * @param id Record UUID.
   * @param data Typed JSON request.
   * @param revision Snapshot revision for If-Match, including zero on the initial write.
   * @param options Axios timeout, cancellation signal, credentials, headers and adapter.
   * @returns The complete Axios response including the typed payload and headers.
   * @throws AxiosError on network, authorization, validation, missing record or conflict errors.
   */
  saveSource(id: UUID, data: T.SaveSourceInput, revision: Revision, options?: RequestOptions<T.SaveSourceInput>) {
    return this.client.request<T.SaveSourceResponse, T.SaveSourceInput>({
      ...options,
      method: "PUT",
      url: `/api/v1/camera/sources/${encodeURIComponent(id)}`,
      data,
      headers: axios.AxiosHeaders.concat(options?.headers as RawAxiosHeaders, { "Content-Type": "application/json", "If-Match": String(revision) }),
    });
  }
  /**
   * Remove the node and local source alias. Validation rejects dangling dependencies. A stale revision returns HTTP 409.
   * Calls `DELETE /api/v1/camera/sources/{id}` through FaiberClient. Requires IDP camera:source_own or camera:source_all via user Bearer token or secure session cookie.
   * @param id Record UUID.
   * @param revision Snapshot revision for If-Match, including zero on the initial write.
   * @param options Axios timeout, cancellation signal, credentials, headers and adapter.
   * @returns The complete Axios response including the typed payload and headers.
   * @throws AxiosError on network, authorization, validation, missing record or conflict errors.
   */
  removeSource(id: UUID, revision: Revision, options?: RequestOptions) {
    return this.client.request<T.RemoveSourceResponse>({
      ...options,
      method: "DELETE",
      url: `/api/v1/camera/sources/${encodeURIComponent(id)}`,
      data: {},
      headers: axios.AxiosHeaders.concat(options?.headers as RawAxiosHeaders, { "Content-Type": "application/json", "If-Match": String(revision) }),
    });
  }
  /**
   * Create or replace the ordered analysis pipeline. A stale revision returns HTTP 409.
   * Calls `PUT /api/v1/camera/pipelines/{id}` through FaiberClient. Requires IDP camera:pipeline_own or camera:pipeline_all via user Bearer token or secure session cookie.
   * @param id Record UUID.
   * @param data Typed JSON request.
   * @param revision Snapshot revision for If-Match, including zero on the initial write.
   * @param options Axios timeout, cancellation signal, credentials, headers and adapter.
   * @returns The complete Axios response including the typed payload and headers.
   * @throws AxiosError on network, authorization, validation, missing record or conflict errors.
   */
  savePipeline(id: UUID, data: T.SavePipelineInput, revision: Revision, options?: RequestOptions<T.SavePipelineInput>) {
    return this.client.request<T.SavePipelineResponse, T.SavePipelineInput>({
      ...options,
      method: "PUT",
      url: `/api/v1/camera/pipelines/${encodeURIComponent(id)}`,
      data,
      headers: axios.AxiosHeaders.concat(options?.headers as RawAxiosHeaders, { "Content-Type": "application/json", "If-Match": String(revision) }),
    });
  }
  /**
   * Remove the ordered analysis pipeline. Validation rejects dangling dependencies. A stale revision returns HTTP 409.
   * Calls `DELETE /api/v1/camera/pipelines/{id}` through FaiberClient. Requires IDP camera:pipeline_own or camera:pipeline_all via user Bearer token or secure session cookie.
   * @param id Record UUID.
   * @param revision Snapshot revision for If-Match, including zero on the initial write.
   * @param options Axios timeout, cancellation signal, credentials, headers and adapter.
   * @returns The complete Axios response including the typed payload and headers.
   * @throws AxiosError on network, authorization, validation, missing record or conflict errors.
   */
  removePipeline(id: UUID, revision: Revision, options?: RequestOptions) {
    return this.client.request<T.RemovePipelineResponse>({
      ...options,
      method: "DELETE",
      url: `/api/v1/camera/pipelines/${encodeURIComponent(id)}`,
      data: {},
      headers: axios.AxiosHeaders.concat(options?.headers as RawAxiosHeaders, { "Content-Type": "application/json", "If-Match": String(revision) }),
    });
  }
  /**
   * Create or replace the count threshold and alert delivery rule. A stale revision returns HTTP 409.
   * Calls `PUT /api/v1/camera/rules/{id}` through FaiberClient. Requires IDP camera:rule_own or camera:rule_all via user Bearer token or secure session cookie.
   * @param id Record UUID.
   * @param data Typed JSON request.
   * @param revision Snapshot revision for If-Match, including zero on the initial write.
   * @param options Axios timeout, cancellation signal, credentials, headers and adapter.
   * @returns The complete Axios response including the typed payload and headers.
   * @throws AxiosError on network, authorization, validation, missing record or conflict errors.
   */
  saveRule(id: UUID, data: T.SaveRuleInput, revision: Revision, options?: RequestOptions<T.SaveRuleInput>) {
    return this.client.request<T.SaveRuleResponse, T.SaveRuleInput>({
      ...options,
      method: "PUT",
      url: `/api/v1/camera/rules/${encodeURIComponent(id)}`,
      data,
      headers: axios.AxiosHeaders.concat(options?.headers as RawAxiosHeaders, { "Content-Type": "application/json", "If-Match": String(revision) }),
    });
  }
  /**
   * Remove the count threshold and alert delivery rule. Validation rejects dangling dependencies. A stale revision returns HTTP 409.
   * Calls `DELETE /api/v1/camera/rules/{id}` through FaiberClient. Requires IDP camera:rule_own or camera:rule_all via user Bearer token or secure session cookie.
   * @param id Record UUID.
   * @param revision Snapshot revision for If-Match, including zero on the initial write.
   * @param options Axios timeout, cancellation signal, credentials, headers and adapter.
   * @returns The complete Axios response including the typed payload and headers.
   * @throws AxiosError on network, authorization, validation, missing record or conflict errors.
   */
  removeRule(id: UUID, revision: Revision, options?: RequestOptions) {
    return this.client.request<T.RemoveRuleResponse>({
      ...options,
      method: "DELETE",
      url: `/api/v1/camera/rules/${encodeURIComponent(id)}`,
      data: {},
      headers: axios.AxiosHeaders.concat(options?.headers as RawAxiosHeaders, { "Content-Type": "application/json", "If-Match": String(revision) }),
    });
  }
  /**
   * Create or replace the ordered source grid. A stale revision returns HTTP 409.
   * Calls `PUT /api/v1/camera/layouts/{id}` through FaiberClient. Requires IDP camera:layout_own or camera:layout_all via user Bearer token or secure session cookie.
   * @param id Record UUID.
   * @param data Typed JSON request.
   * @param revision Snapshot revision for If-Match, including zero on the initial write.
   * @param options Axios timeout, cancellation signal, credentials, headers and adapter.
   * @returns The complete Axios response including the typed payload and headers.
   * @throws AxiosError on network, authorization, validation, missing record or conflict errors.
   */
  saveLayout(id: UUID, data: T.SaveLayoutInput, revision: Revision, options?: RequestOptions<T.SaveLayoutInput>) {
    return this.client.request<T.SaveLayoutResponse, T.SaveLayoutInput>({
      ...options,
      method: "PUT",
      url: `/api/v1/camera/layouts/${encodeURIComponent(id)}`,
      data,
      headers: axios.AxiosHeaders.concat(options?.headers as RawAxiosHeaders, { "Content-Type": "application/json", "If-Match": String(revision) }),
    });
  }
  /**
   * Remove the ordered source grid. Validation rejects dangling dependencies. A stale revision returns HTTP 409.
   * Calls `DELETE /api/v1/camera/layouts/{id}` through FaiberClient. Requires IDP camera:layout_own or camera:layout_all via user Bearer token or secure session cookie.
   * @param id Record UUID.
   * @param revision Snapshot revision for If-Match, including zero on the initial write.
   * @param options Axios timeout, cancellation signal, credentials, headers and adapter.
   * @returns The complete Axios response including the typed payload and headers.
   * @throws AxiosError on network, authorization, validation, missing record or conflict errors.
   */
  removeLayout(id: UUID, revision: Revision, options?: RequestOptions) {
    return this.client.request<T.RemoveLayoutResponse>({
      ...options,
      method: "DELETE",
      url: `/api/v1/camera/layouts/${encodeURIComponent(id)}`,
      data: {},
      headers: axios.AxiosHeaders.concat(options?.headers as RawAxiosHeaders, { "Content-Type": "application/json", "If-Match": String(revision) }),
    });
  }
  /**
   * Fetch only active pipelines assigned to this node.
   * Calls `GET /api/v1/edge/config` through FaiberClient. Requires the assigned node's Bearer token. Use a separate server-side FaiberClient.
   * @param options Axios timeout, cancellation signal, credentials, headers and adapter.
   * @returns The complete Axios response including the typed payload and headers.
   * @throws AxiosError on network, authorization, validation, missing record or conflict errors.
   */
  edgeConfig(options?: RequestOptions) {
    return this.client.request<T.EdgeConfigResponse>({
      ...options,
      method: "GET",
      url: `/api/v1/edge/config`,
    });
  }
  /**
   * Report worker status and backlog. HTTP 409 requests a configuration refresh.
   * Calls `POST /api/v1/edge/heartbeat` through FaiberClient. Requires the assigned node's Bearer token. Use a separate server-side FaiberClient.
   * @param data Typed JSON request.
   * @param options Axios timeout, cancellation signal, credentials, headers and adapter.
   * @returns The complete Axios response including the typed payload and headers.
   * @throws AxiosError on network, authorization, validation, missing record or conflict errors.
   */
  edgeHeartbeat(data: T.EdgeHeartbeatInput, options?: RequestOptions<T.EdgeHeartbeatInput>) {
    return this.client.request<T.EdgeHeartbeatResponse, T.EdgeHeartbeatInput>({
      ...options,
      method: "POST",
      url: `/api/v1/edge/heartbeat`,
      data,
      headers: axios.AxiosHeaders.concat(options?.headers as RawAxiosHeaders, { "Content-Type": "application/json" }),
    });
  }
  /**
   * Submit a sample under a stable event UUID. Replays do not create extra alerts.
   * Calls `POST /api/v1/edge/events` through FaiberClient. Requires the assigned node's Bearer token. Use a separate server-side FaiberClient.
   * @param data Typed JSON request.
   * @param options Axios timeout, cancellation signal, credentials, headers and adapter.
   * @returns The complete Axios response including the typed payload and headers.
   * @throws AxiosError on network, authorization, validation, missing record or conflict errors.
   */
  edgeEvent(data: T.EdgeEventInput, options?: RequestOptions<T.EdgeEventInput>) {
    return this.client.request<T.EdgeEventResponse, T.EdgeEventInput>({
      ...options,
      method: "POST",
      url: `/api/v1/edge/events`,
      data,
      headers: axios.AxiosHeaders.concat(options?.headers as RawAxiosHeaders, { "Content-Type": "application/json" }),
    });
  }
  /**
   * Upload a privacy-filtered JPEG up to 128 KiB for an enabled source using the capture-time revision.
   * Calls `POST /api/v1/edge/preview/{id}` through FaiberClient. Requires the assigned node's Bearer token. Use a separate server-side FaiberClient.
   * @param id Source UUID.
   * @param data Raw JPEG bytes.
   * @param revision Snapshot revision for If-Match, including zero on the initial write.
   * @param options Axios timeout, cancellation signal, credentials, headers and adapter.
   * @returns The complete Axios response including the typed payload and headers.
   * @throws AxiosError on network, authorization, validation, missing record or conflict errors.
   */
  edgePreview(id: UUID, data: T.EdgePreviewInput, revision: Revision, options?: RequestOptions<T.EdgePreviewInput>) {
    return this.client.request<T.EdgePreviewResponse, T.EdgePreviewInput>({
      ...options,
      method: "POST",
      url: `/api/v1/edge/preview/${encodeURIComponent(id)}`,
      data,
      headers: axios.AxiosHeaders.concat(options?.headers as RawAxiosHeaders, { "Content-Type": "image/jpeg", "If-Match": String(revision) }),
    });
  }
}
