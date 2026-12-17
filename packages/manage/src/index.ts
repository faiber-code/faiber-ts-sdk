import {actionIdentifier} from "./durable.js";
import {readManageAgentProgress, type ManageAgentProgress} from "./progress.js";
import {readManageActionAdmission} from "./review.js";
import {ManageActionOperations} from "./operations.js";
import type * as D from "./durable.types.js";
import {
  SERVICE_NAMES,
  ServiceApi,
  type JsonValue,
  type JsonObject,
  type RequestOptions,
  type ServiceDomains,
} from "@faiber/sdk-core";
import type * as T from "./types.js";

function encode(value: string): string {
  return encodeURIComponent(value);
}

function safeServicePath(path: string): string {
  const trimmed = path.trim();
  const pathname = trimmed.split("?", 1)[0] ?? "";
  // Validate decoded path segments too: URL adapters normalize encoded dot segments
  // before dispatch, which could otherwise escape the authenticated proxy prefix.
  let decoded: string;
  try { decoded = decodeURIComponent(pathname); }
  catch { throw new Error("Manage service paths require valid percent encoding"); }
  const segments = decoded.split("/");
  if (
    !trimmed.startsWith("/")
    || trimmed.startsWith("//")
    || pathname.includes("://")
    || trimmed.includes("#")
    || /[\u0000-\u001f\u007f]/.test(trimmed)
    || pathname.includes(" ")
    || decoded.startsWith("//")
    || decoded.includes(String.fromCharCode(92))
    || trimmed.includes(String.fromCharCode(92))
    || segments.includes(".")
    || segments.includes("..")
  ) {
    throw new Error("Manage service actions require an absolute service path, not a URL");
  }
  return trimmed;
}

function proxyService(value: T.ManageProxyService): string {
  if (!SERVICE_NAMES.some(service => service !== "manage" && service === value)) {
    throw new Error("Manage proxy requires a supported owning service");
  }
  return encode(value);
}

function rootWithoutTrailingSlash(root: string): string {
  let normalized = root.trim();
  while (normalized.endsWith("/")) normalized = normalized.slice(0, -1);
  if (normalized.includes("?") || normalized.includes("#")) {
    throw new Error("Manage root must not contain a query string or fragment");
  }
  return normalized;
}

/** Builds service origins that retain Manage's authenticated, project-scoped proxy boundary. */
export function domainsFromManageProxy(root = ""): ServiceDomains {
  const normalized = rootWithoutTrailingSlash(root);
  const domains: ServiceDomains = { manage: normalized || "/" };
  for (const service of SERVICE_NAMES) {
    if (service !== "manage") domains[service] = `${normalized}/api/v1/proxy/${service}`;
  }
  return domains;
}

/** Resolves the image URL from either supported Manage/Profile upload response envelope. */
export function managedImageUrl(response: T.ManageImageUploadResponse): string {
  const url = response.data?.url ?? response.url;
  if (!url) throw new Error("Image upload completed without a URL");
  return url;
}

/** Typed client for project-scoped Manage APIs and its governed Agentic bridge. */
export class ManageApi extends ServiceApi {
  readonly operations = new ManageActionOperations(this.client);
  /** Required protocol check. Unavailable capability never enables legacy action execution. */
  getAgentActionCapabilities(options?: RequestOptions) { return this.operations.getAgentActionCapabilities(options); }
  /** Latest50 durable summaries for this thread; no invented cursor or payload history. */
  listAgentActions(threadId: string, options?: RequestOptions) { return this.operations.listAgentActions(threadId,options); }
  /** Loads the persisted record before review; see operations.getAgentAction for authority/errors. */
  getAgentAction(threadId: string, actionId: string, options?: RequestOptions) { return this.operations.getAgentAction(threadId,actionId,options).then(response => {
    const admission = readManageActionAdmission(response.data.admission);
    if (admission) response.data.admission = admission;
    return response;
  }); }
  /** Send the reviewed version/hash and caller-owned UUID.409 requires fresh review, never rebase. */
  reviewAgentAction(threadId: string, actionId: string, input: D.ManageAgentActionReviewInput, options?: RequestOptions<D.ManageAgentActionReviewInput>) { return this.operations.reviewAgentAction(threadId,actionId,input,options); }
  /** Server executes its saved payload. Preserve exact UUID/body after unknown outcome; never target retry. */
  executeAgentAction(threadId: string, actionId: string, input: D.ManageAgentActionExecuteInput, options?: RequestOptions<D.ManageAgentActionExecuteInput>) { return this.operations.executeAgentAction(threadId,actionId,input,options); }

  /** Public liveness only; does not attest service or project readiness. Returns HTTP200 JSON. */
  health(options?: RequestOptions) {
    return this.client.get<T.ManageHealthResponse>("/health", undefined, options);
  }

  /** Inspects enabled service setup and persists the signed report; sends no payment or message.
   * Requires the current signed Manage session and project.settings.manage. Returns HTTP200
   * with per-service results;401/403 deny scope and502 means report persistence unavailable.
   */
  checkSetup(options?: RequestOptions) {
    return this.client.post<T.ManageSetupResponse>("/api/v1/setup/check", undefined, options);
  }

  /** Clears the HttpOnly session cookie and redirects to the panel. Axios normally follows
   * the303 redirect and returns panel HTML; server clients must retain the Set-Cookie header.
   */
  logout(options?: RequestOptions) {
    return this.client.post<T.ManageLogoutResponse>("/logout", undefined, { ...options, responseType: "text" });
  }

  /** Gets the active user, project, service catalog, runtime status, and Agentic origin. */
  me(options?: RequestOptions) {
    return this.client.get<T.ManageMeResponse>("/api/v1/me", undefined, options);
  }

  /** Starts a development-only Manage session. Production deployments should disable this route. */
  devLogin(data: T.ManageDevLoginInput, options?: RequestOptions<T.ManageDevLoginInput>) {
    return this.client.post<T.ManageOkResponse, T.ManageDevLoginInput>("/api/v1/dev/login", data, options);
  }

  /** Gets reachability state for services enabled in the current project. */
  serviceHealth(options?: RequestOptions) {
    return this.client.get<T.ManageServiceHealthResponse>("/api/v1/health/services", undefined, options);
  }

  /** Lists selectable cloud models for the signed-in operator. */
  listAgentModels(options?: RequestOptions) {
    return this.client.get<T.ManageAgentModelsResponse>("/api/v1/agent/models", undefined, options);
  }

  /** Uploads a project-scoped profile image through Manage's validated service proxy. */
  uploadProfileImage(input: T.ManageImageUploadInput, options?: RequestOptions<FormData>) {
    const data = new FormData();
    if (input.fileName === undefined) data.append("file", input.file);
    else data.append("file", input.file, input.fileName);
    data.append("pet_id", `manage-${input.scope}`.replace(/[^a-zA-Z0-9_-]/g, "-"));
    return this.client.post<T.ManageImageUploadResponse, FormData>(
      `/api/v1/proxy/profile/api/v1/profile/${encode(input.userId)}/avatar`,
      data,
      options,
    );
  }

  /** Creates the Agentic thread used by the builtin Manage agent. */
  createAgentThread(data: T.ManageAgentThreadInput, options?: RequestOptions<T.ManageAgentThreadInput>) {
    return this.client.post<T.ManageAgentThreadResponse, T.ManageAgentThreadInput>(
      "/api/v1/agent/chat/threads",
      { ide_mode: "code", ...data },
      options,
    );
  }

  /** Lists the first page of current-project Manage threads owned by the active user. */
  listAgentThreads(options?: RequestOptions) {
    return this.client.get<T.ManageAgentThreadResponse[]>("/api/v1/agent/chat/threads", undefined, options);
  }

  /** Lists a page; read x-has-more and x-next-before from the returned Axios headers.
   * Pass x-next-before as before for the next page. Limits must be integers1..100.
   */
  listAgentThreadsPage(query: T.ManageAgentThreadQuery = {}, options?: RequestOptions) {
    return this.client.get<T.ManageAgentThreadResponse[]>("/api/v1/agent/chat/threads", query, options);
  }

  /** Read the status of an interrupted turn without replaying the prompt. Requires signed
   * project access and agents.run. Use the same thread, advance after, and match the original
   * client_message_id UUID. HTTP 403/404/502 or an absent event never proves a turn failed. */
  getAgentProgress(threadId: string, after = 0, options?: RequestOptions) {
    actionIdentifier(threadId);
    if (!Number.isSafeInteger(after) || after < 0) throw new RangeError("Invalid Manage progress cursor");
    return this.client.get<ManageAgentProgress>(
      "/api/v1/agent/threads/" + encodeURIComponent(threadId) + "/progress",
      {after}, options,
    ).then(response => {
      response.data = readManageAgentProgress(response.data, threadId, after);
      return response;
    });
  }

  /** Gets durable messages belonging to this user and project. */
  getAgentMessages(threadId: string, options?: RequestOptions) {
    return this.client.get<T.ManageAgentMessage[]>(
      `/api/v1/agent/ide/threads/${encode(threadId)}/messages`,
      undefined,
      options,
    );
  }

  /** Loads a message page under the current project and owner. before is RFC3339;
   * the server clamps limit to1..100, default10. No cursor headers are returned.
   */
  getAgentMessagesPage(threadId: string, query: T.ManageAgentMessageQuery = {}, options?: RequestOptions) {
    return this.client.get<T.ManageAgentMessage[]>(
      `/api/v1/agent/ide/threads/${encode(threadId)}/messages`, query, options,
    );
  }

  /** Opens a POST SSE response while preserving the complete Axios response and headers. */
  openAgentChatStream(
    threadId: string,
    data: T.ManageAgentChatInput,
    options?: RequestOptions<T.ManageAgentChatInput>,
  ) {
    return this.client.request<T.ManageAgentStreamBody, T.ManageAgentChatInput>({
      ...options,
      method: "POST",
      url: `/api/v1/agent/ide/threads/${encode(threadId)}/chat/stream`,
      data,
      responseType: "stream",
      adapter: options?.adapter ?? "fetch",
    });
  }

  /** Cancels the active Agentic run identified by the stable client message ID. */
  cancelAgentChat(
    threadId: string,
    data: T.ManageAgentCancelInput,
    options?: RequestOptions<T.ManageAgentCancelInput>,
  ) {
    return this.client.post<T.ManageAgentCancelResponse, T.ManageAgentCancelInput>(
      `/api/v1/agent/ide/threads/${encode(threadId)}/chat/cancel`,
      data,
      options,
    );
  }

  /** Permanently deletes a user-owned Agentic thread and its durable messages. */
  deleteAgentThread(threadId: string, options?: RequestOptions) {
    return this.client.delete<T.ManageOkResponse>(
      `/api/v1/agent/ide/threads/${encode(threadId)}`,
      options,
    );
  }

  /** Legacy browser tools only. Never completes or substitutes for a durable Manage action. */
  completeAgentAction(
    actionId: string,
    data: T.ManageAgentActionCompletionInput,
    options?: RequestOptions<T.ManageAgentActionCompletionInput>,
  ) {
    return this.client.post<T.ManageOkResponse, T.ManageAgentActionCompletionInput>(
      `/api/v1/agent/browser/actions/${encode(actionId)}/complete`,
      data,
      options,
    );
  }

  /** Supplies a user answer requested by the Manage agent. */
  completeAgentQuestion(
    askId: string,
    data: T.ManageAgentQuestionCompletionInput,
    options?: RequestOptions<T.ManageAgentQuestionCompletionInput>,
  ) {
    return this.client.post<T.ManageOkResponse, T.ManageAgentQuestionCompletionInput>(
      `/api/v1/agent/ask/${encode(askId)}/complete`,
      data,
      options,
    );
  }

  /** Calls a manual service operation through the authenticated project proxy.
   * The owning service defines response/status and permission requirements. Never use
   * this method to execute or retry a durable manage_action; use executeAgentAction.
   * Paths must be absolute service paths; query strings are preserved, fragments rejected.
   */
  executeServiceAction<TResponse extends JsonValue = JsonValue, TData extends JsonValue = JsonObject>(
    action: T.ManageServiceAction<TData>,
    options?: RequestOptions<TData>,
  ) {
    const path = safeServicePath(action.path);
    return this.client.request<TResponse, TData>({
      ...options,
      method: action.method,
      url: `/api/v1/proxy/${proxyService(action.service)}${path}`,
      ...(action.body === undefined ? {} : { data: action.body }),
    });
  }
}

export * from "./types.js";
export * from "./stream.js";
export * from "@faiber/sdk-core";

export * from "./durable.types.js";
export {ManageActionOperations} from "./operations.js";

export * from "./review.js";

export * from "./progress.js";
