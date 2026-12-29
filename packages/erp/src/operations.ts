import { ServiceApi, urlEncoded, type Identifier, type RequestOptions } from "@faiber/sdk-core";
import type * as T from "./operations.types.js";

export class ErpOperations extends ServiceApi {
  /**
   * Read the service route manifest and required permissions.
   * Calls `GET /api/openapi.json` through the shared IDP-aware Faiber client.
   * @param options Axios headers, timeout, cancellation signal, credentials, adapter, and other request options.
   * @returns The complete Axios response, including the typed handler payload, status, and headers.
   * @throws AxiosError for authentication, permission, validation, not-found, conflict, or transport failures; required permission: Public metadata or health endpoint.
   */
  openApi(options?: RequestOptions) {
    return this.client.request<T.OpenApiResponse>({ ...options, method: "GET", url: `/api/openapi.json` });
  }
  /**
   * Inspect revision snapshots, optionally narrowed to an exact record key.
   * Calls `GET /api/v1/erp/audit` through the shared IDP-aware Faiber client.
   * @param params Typed query parameters; omitted members retain backend defaults.
   * @param options Axios headers, timeout, cancellation signal, credentials, adapter, and other request options.
   * @returns The complete Axios response, including the typed handler payload, status, and headers.
   * @throws AxiosError for authentication, permission, validation, not-found, conflict, or transport failures; required permission: erp:audit or admin:erp:audit in this organization.
   */
  audit(params?: T.AuditQuery, options?: RequestOptions) {
    return this.client.request<T.AuditResponse>({ ...options, method: "GET", url: `/api/v1/erp/audit`, params });
  }
  /**
   * Find catalog entries by code, barcode or name. Excludes product recipes and financial configuration.
   * Calls `GET /api/v1/erp/catalog` through the shared IDP-aware Faiber client.
   * @param params Typed query parameters; omitted members retain backend defaults.
   * @param options Axios headers, timeout, cancellation signal, credentials, adapter, and other request options.
   * @returns The complete Axios response, including the typed handler payload, status, and headers.
   * @throws AxiosError for authentication, permission, validation, not-found, conflict, or transport failures; required permission: erp:list or admin:erp:list in this organization.
   */
  catalog(params?: T.CatalogQuery, options?: RequestOptions) {
    return this.client.request<T.CatalogResponse>({ ...options, method: "GET", url: `/api/v1/erp/catalog`, params });
  }
  /**
   * Read one catalog record including its revision and any component requirements.
   * Calls `GET /api/v1/erp/catalog/{kind}/{code}` through the shared IDP-aware Faiber client.
   * @param kind Backend path identifier `kind`.
   * @param code Backend path identifier `code`.
   * @param options Axios headers, timeout, cancellation signal, credentials, adapter, and other request options.
   * @returns The complete Axios response, including the typed handler payload, status, and headers.
   * @throws AxiosError for authentication, permission, validation, not-found, conflict, or transport failures; required permission: erp:read or admin:erp:read in this organization.
   */
  master(kind: import("./types.js").ErpCatalogKind, code: string, options?: RequestOptions) {
    return this.client.request<T.MasterResponse>({ ...options, method: "GET", url: `/api/v1/erp/catalog/${encodeURIComponent(kind)}/${encodeURIComponent(code)}` });
  }
  /**
   * Create with revision zero or replace one catalog record using its latest revision. Unit and tracking are immutable.
   * Calls `PUT /api/v1/erp/catalog/{kind}/{code}` through the shared IDP-aware Faiber client.
   * @param kind Backend path identifier `kind`.
   * @param code Backend path identifier `code`.
   * @param data Typed JSON request body.
   * @param options Axios headers, timeout, cancellation signal, credentials, adapter, and other request options.
   * @returns The complete Axios response, including the typed handler payload, status, and headers.
   * @throws AxiosError for authentication, permission, validation, not-found, conflict, or transport failures; required permission: erp:master or admin:erp:master in this organization.
   */
  saveMaster(kind: import("./types.js").ErpCatalogKind, code: string, data: T.SaveMasterInput, options?: RequestOptions<T.SaveMasterInput>) {
    return this.client.request<T.SaveMasterResponse, T.SaveMasterInput>({ ...options, method: "PUT", url: `/api/v1/erp/catalog/${encodeURIComponent(kind)}/${encodeURIComponent(code)}`, data: data });
  }
  /**
   * Activate or deactivate one record. Refuses deactivation when inventory or open orders depend on it.
   * Calls `POST /api/v1/erp/catalog/{kind}/{code}/toggle` through the shared IDP-aware Faiber client.
   * @param kind Backend path identifier `kind`.
   * @param code Backend path identifier `code`.
   * @param data Typed JSON request body.
   * @param options Axios headers, timeout, cancellation signal, credentials, adapter, and other request options.
   * @returns The complete Axios response, including the typed handler payload, status, and headers.
   * @throws AxiosError for authentication, permission, validation, not-found, conflict, or transport failures; required permission: erp:master or admin:erp:master in this organization.
   */
  toggleMaster(kind: import("./types.js").ErpCatalogKind, code: string, data: T.ToggleMasterInput, options?: RequestOptions<T.ToggleMasterInput>) {
    return this.client.request<T.ToggleMasterResponse, T.ToggleMasterInput>({ ...options, method: "POST", url: `/api/v1/erp/catalog/${encodeURIComponent(kind)}/${encodeURIComponent(code)}/toggle`, data: data });
  }
  /**
   * Trace stock movements and reservations in descending sequence.
   * Calls `GET /api/v1/erp/movements` through the shared IDP-aware Faiber client.
   * @param params Typed query parameters; omitted members retain backend defaults.
   * @param options Axios headers, timeout, cancellation signal, credentials, adapter, and other request options.
   * @returns The complete Axios response, including the typed handler payload, status, and headers.
   * @throws AxiosError for authentication, permission, validation, not-found, conflict, or transport failures; required permission: erp:report or admin:erp:report in this organization.
   */
  movements(params?: T.MovementsQuery, options?: RequestOptions) {
    return this.client.request<T.MovementsResponse>({ ...options, method: "GET", url: `/api/v1/erp/movements`, params });
  }
  /**
   * Search order headers without line details or scheduling information.
   * Calls `GET /api/v1/erp/orders` through the shared IDP-aware Faiber client.
   * @param params Typed query parameters; omitted members retain backend defaults.
   * @param options Axios headers, timeout, cancellation signal, credentials, adapter, and other request options.
   * @returns The complete Axios response, including the typed handler payload, status, and headers.
   * @throws AxiosError for authentication, permission, validation, not-found, conflict, or transport failures; required permission: erp:list or admin:erp:list in this organization.
   */
  orders(params?: T.OrdersQuery, options?: RequestOptions) {
    return this.client.request<T.OrdersResponse>({ ...options, method: "GET", url: `/api/v1/erp/orders`, params });
  }
  /**
   * Create an unapproved order with a unique reference. Drafts do not reserve stock.
   * Calls `POST /api/v1/erp/orders` through the shared IDP-aware Faiber client.
   * @param data Typed JSON request body.
   * @param options Axios headers, timeout, cancellation signal, credentials, adapter, and other request options.
   * @returns The complete Axios response, including the typed handler payload, status, and headers.
   * @throws AxiosError for authentication, permission, validation, not-found, conflict, or transport failures; required permission: erp:create or admin:erp:create in this organization.
   */
  createOrder(data: T.CreateOrderInput, options?: RequestOptions<T.CreateOrderInput>) {
    return this.client.request<T.CreateOrderResponse, T.CreateOrderInput>({ ...options, method: "POST", url: `/api/v1/erp/orders`, data: data });
  }
  /**
   * Read a complete order with holds, inspections and fulfilled quantities.
   * Calls `GET /api/v1/erp/orders/{id}` through the shared IDP-aware Faiber client.
   * @param id Backend path identifier `id`.
   * @param options Axios headers, timeout, cancellation signal, credentials, adapter, and other request options.
   * @returns The complete Axios response, including the typed handler payload, status, and headers.
   * @throws AxiosError for authentication, permission, validation, not-found, conflict, or transport failures; required permission: erp:read or admin:erp:read in this organization.
   */
  order(id: string, options?: RequestOptions) {
    return this.client.request<T.OrderResponse>({ ...options, method: "GET", url: `/api/v1/erp/orders/${encodeURIComponent(id)}` });
  }
  /**
   * Replace an unapproved draft. Its reference and kind must match.
   * Calls `PUT /api/v1/erp/orders/{id}` through the shared IDP-aware Faiber client.
   * @param id Backend path identifier `id`.
   * @param data Typed JSON request body.
   * @param options Axios headers, timeout, cancellation signal, credentials, adapter, and other request options.
   * @returns The complete Axios response, including the typed handler payload, status, and headers.
   * @throws AxiosError for authentication, permission, validation, not-found, conflict, or transport failures; required permission: erp:update or admin:erp:update in this organization.
   */
  updateOrder(id: string, data: T.UpdateOrderInput, options?: RequestOptions<T.UpdateOrderInput>) {
    return this.client.request<T.UpdateOrderResponse, T.UpdateOrderInput>({ ...options, method: "PUT", url: `/api/v1/erp/orders/${encodeURIComponent(id)}`, data: data });
  }
  /**
   * Approve a draft subject to the budget, capacity and inventory checks for its kind.
   * Calls `POST /api/v1/erp/orders/{id}/approve` through the shared IDP-aware Faiber client.
   * @param id Backend path identifier `id`.
   * @param data Typed JSON request body.
   * @param options Axios headers, timeout, cancellation signal, credentials, adapter, and other request options.
   * @returns The complete Axios response, including the typed handler payload, status, and headers.
   * @throws AxiosError for authentication, permission, validation, not-found, conflict, or transport failures; required permission: erp:approve or admin:erp:approve in this organization.
   */
  approve(id: string, data: T.ApproveInput, options?: RequestOptions<T.ApproveInput>) {
    return this.client.request<T.ApproveResponse, T.ApproveInput>({ ...options, method: "POST", url: `/api/v1/erp/orders/${encodeURIComponent(id)}/approve`, data: data });
  }
  /**
   * Release holds and cancel a document before its first fulfillment. Supply a reason.
   * Calls `POST /api/v1/erp/orders/{id}/cancel` through the shared IDP-aware Faiber client.
   * @param id Backend path identifier `id`.
   * @param data Typed JSON request body.
   * @param options Axios headers, timeout, cancellation signal, credentials, adapter, and other request options.
   * @returns The complete Axios response, including the typed handler payload, status, and headers.
   * @throws AxiosError for authentication, permission, validation, not-found, conflict, or transport failures; required permission: erp:cancel or admin:erp:cancel in this organization.
   */
  cancel(id: string, data: T.CancelInput, options?: RequestOptions<T.CancelInput>) {
    return this.client.request<T.CancelResponse, T.CancelInput>({ ...options, method: "POST", url: `/api/v1/erp/orders/${encodeURIComponent(id)}/cancel`, data: data });
  }
  /**
   * Post remaining quantities or specify a partial purchase or sale by line. Updates stock and records invoices atomically.
   * Calls `POST /api/v1/erp/orders/{id}/fulfill` through the shared IDP-aware Faiber client.
   * @param id Backend path identifier `id`.
   * @param data Typed JSON request body.
   * @param options Axios headers, timeout, cancellation signal, credentials, adapter, and other request options.
   * @returns The complete Axios response, including the typed handler payload, status, and headers.
   * @throws AxiosError for authentication, permission, validation, not-found, conflict, or transport failures; required permission: erp:fulfill or admin:erp:fulfill in this organization.
   */
  fulfill(id: string, data: T.FulfillInput, options?: RequestOptions<T.FulfillInput>) {
    return this.client.request<T.FulfillResponse, T.FulfillInput>({ ...options, method: "POST", url: `/api/v1/erp/orders/${encodeURIComponent(id)}/fulfill`, data: data });
  }
  /**
   * Record inspection results before fulfillment. A rejected inspection can be repeated.
   * Calls `POST /api/v1/erp/orders/{id}/inspect` through the shared IDP-aware Faiber client.
   * @param id Backend path identifier `id`.
   * @param data Typed JSON request body.
   * @param options Axios headers, timeout, cancellation signal, credentials, adapter, and other request options.
   * @returns The complete Axios response, including the typed handler payload, status, and headers.
   * @throws AxiosError for authentication, permission, validation, not-found, conflict, or transport failures; required permission: erp:inspect or admin:erp:inspect in this organization.
   */
  inspect(id: string, data: T.InspectInput, options?: RequestOptions<T.InspectInput>) {
    return this.client.request<T.InspectResponse, T.InspectInput>({ ...options, method: "POST", url: `/api/v1/erp/orders/${encodeURIComponent(id)}/inspect`, data: data });
  }
  /**
   * Return a shipment in part or in full. Stock, return history and a linked credit are committed together.
   * Calls `POST /api/v1/erp/orders/{id}/returns` through the shared IDP-aware Faiber client.
   * @param id Backend path identifier `id`.
   * @param data Typed JSON request body.
   * @param options Axios headers, timeout, cancellation signal, credentials, adapter, and other request options.
   * @returns The complete Axios response, including the typed handler payload, status, and headers.
   * @throws AxiosError for authentication, permission, validation, not-found, conflict, or transport failures; required permission: erp:return or admin:erp:return in this organization.
   */
  returnGoods(id: string, data: T.ReturnGoodsInput, options?: RequestOptions<T.ReturnGoodsInput>) {
    return this.client.request<T.ReturnGoodsResponse, T.ReturnGoodsInput>({ ...options, method: "POST", url: `/api/v1/erp/orders/${encodeURIComponent(id)}/returns`, data: data });
  }
  /**
   * Read unacknowledged accounting invoices in creation order. Set status to all to include acknowledged invoices.
   * Calls `GET /api/v1/erp/outbox` through the shared IDP-aware Faiber client.
   * @param params Typed query parameters; omitted members retain backend defaults.
   * @param options Axios headers, timeout, cancellation signal, credentials, adapter, and other request options.
   * @returns The complete Axios response, including the typed handler payload, status, and headers.
   * @throws AxiosError for authentication, permission, validation, not-found, conflict, or transport failures; required permission: erp:export or admin:erp:export in this organization.
   */
  outbox(params?: T.OutboxQuery, options?: RequestOptions) {
    return this.client.request<T.OutboxResponse>({ ...options, method: "GET", url: `/api/v1/erp/outbox`, params });
  }
  /**
   * Save the downstream accounting receipt. Repeating the same receipt is safe.
   * Calls `POST /api/v1/erp/outbox/{id}/ack` through the shared IDP-aware Faiber client.
   * @param id Backend path identifier `id`.
   * @param data Typed JSON request body.
   * @param options Axios headers, timeout, cancellation signal, credentials, adapter, and other request options.
   * @returns The complete Axios response, including the typed handler payload, status, and headers.
   * @throws AxiosError for authentication, permission, validation, not-found, conflict, or transport failures; required permission: erp:acknowledge or admin:erp:acknowledge in this organization.
   */
  acknowledge(id: string, data: T.AcknowledgeInput, options?: RequestOptions<T.AcknowledgeInput>) {
    return this.client.request<T.AcknowledgeResponse, T.AcknowledgeInput>({ ...options, method: "POST", url: `/api/v1/erp/outbox/${encodeURIComponent(id)}/ack`, data: data });
  }
  /**
   * Calculate net requirements by SKU for a warehouse through an optional inclusive ISO date.
   * Calls `GET /api/v1/erp/planning` through the shared IDP-aware Faiber client.
   * @param params Typed query parameters; omitted members retain backend defaults.
   * @param options Axios headers, timeout, cancellation signal, credentials, adapter, and other request options.
   * @returns The complete Axios response, including the typed handler payload, status, and headers.
   * @throws AxiosError for authentication, permission, validation, not-found, conflict, or transport failures; required permission: erp:plan or admin:erp:plan in this organization.
   */
  planning(params: T.PlanningQuery, options?: RequestOptions) {
    return this.client.request<T.PlanningResponse>({ ...options, method: "GET", url: `/api/v1/erp/planning`, params });
  }
  /**
   * Read the organization, current grants, installed modules and settings revision.
   * Calls `GET /api/v1/erp/session` through the shared IDP-aware Faiber client.
   * @param options Axios headers, timeout, cancellation signal, credentials, adapter, and other request options.
   * @returns The complete Axios response, including the typed handler payload, status, and headers.
   * @throws AxiosError for authentication, permission, validation, not-found, conflict, or transport failures; required permission: Any ERP service permission.
   */
  session(options?: RequestOptions) {
    return this.client.request<T.SessionResponse>({ ...options, method: "GET", url: `/api/v1/erp/session` });
  }
  /**
   * Set currency before the first project or order, require separate approval and install optional modules.
   * Calls `PUT /api/v1/erp/settings` through the shared IDP-aware Faiber client.
   * @param data Typed JSON request body.
   * @param options Axios headers, timeout, cancellation signal, credentials, adapter, and other request options.
   * @returns The complete Axios response, including the typed handler payload, status, and headers.
   * @throws AxiosError for authentication, permission, validation, not-found, conflict, or transport failures; required permission: erp:configure or admin:erp:configure in this organization.
   */
  configure(data: T.ConfigureInput, options?: RequestOptions<T.ConfigureInput>) {
    return this.client.request<T.ConfigureResponse, T.ConfigureInput>({ ...options, method: "PUT", url: `/api/v1/erp/settings`, data: data });
  }
  /**
   * List quantity, reservations and usable balance by warehouse, SKU and lot.
   * Calls `GET /api/v1/erp/stock` through the shared IDP-aware Faiber client.
   * @param params Typed query parameters; omitted members retain backend defaults.
   * @param options Axios headers, timeout, cancellation signal, credentials, adapter, and other request options.
   * @returns The complete Axios response, including the typed handler payload, status, and headers.
   * @throws AxiosError for authentication, permission, validation, not-found, conflict, or transport failures; required permission: erp:report or admin:erp:report in this organization.
   */
  stock(params?: T.StockQuery, options?: RequestOptions) {
    return this.client.request<T.StockResponse>({ ...options, method: "GET", url: `/api/v1/erp/stock`, params });
  }
  /**
   * Read counts of outstanding operations, late orders and exceptions.
   * Calls `GET /api/v1/erp/summary` through the shared IDP-aware Faiber client.
   * @param options Axios headers, timeout, cancellation signal, credentials, adapter, and other request options.
   * @returns The complete Axios response, including the typed handler payload, status, and headers.
   * @throws AxiosError for authentication, permission, validation, not-found, conflict, or transport failures; required permission: erp:report or admin:erp:report in this organization.
   */
  summary(options?: RequestOptions) {
    return this.client.request<T.SummaryResponse>({ ...options, method: "GET", url: `/api/v1/erp/summary` });
  }
  /**
   * Discover the ERP Flow queue and its event fields.
   * Calls `GET /api/v1/integration/flow` through the shared IDP-aware Faiber client.
   * @param options Axios headers, timeout, cancellation signal, credentials, adapter, and other request options.
   * @returns The complete Axios response, including the typed handler payload, status, and headers.
   * @throws AxiosError for authentication, permission, validation, not-found, conflict, or transport failures; required permission: Public metadata or health endpoint.
   */
  flow(options?: RequestOptions) {
    return this.client.request<T.FlowResponse>({ ...options, method: "GET", url: `/api/v1/integration/flow` });
  }
  /**
   * Check ERP process liveness.
   * Calls `GET /health` through the shared IDP-aware Faiber client.
   * @param options Axios headers, timeout, cancellation signal, credentials, adapter, and other request options.
   * @returns The complete Axios response, including the typed handler payload, status, and headers.
   * @throws AxiosError for authentication, permission, validation, not-found, conflict, or transport failures; required permission: Public metadata or health endpoint.
   */
  health(options?: RequestOptions) {
    return this.client.request<T.HealthResponse>({ ...options, method: "GET", url: `/health` });
  }
  /**
   * Probe the database. The response is empty on success and the service returns HTTP 503 when unavailable.
   * Calls `GET /ready` through the shared IDP-aware Faiber client.
   * @param options Axios headers, timeout, cancellation signal, credentials, adapter, and other request options.
   * @returns The complete Axios response, including the typed handler payload, status, and headers.
   * @throws AxiosError for authentication, permission, validation, not-found, conflict, or transport failures; required permission: Public metadata or health endpoint.
   */
  ready(options?: RequestOptions) {
    return this.client.request<T.ReadyResponse>({ ...options, method: "GET", url: `/ready`, responseType: "text" });
  }
}
