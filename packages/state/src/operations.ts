import { ServiceApi, urlEncoded, type Identifier, type RequestOptions } from "@faiber/sdk-core";
import type * as T from "./operations.types.js";
import { openMatchRealtime, openRoomRealtime } from "./match-realtime.js";

export class StateOperations extends ServiceApi {
  /**
   * Use StateBotApi.list through the authenticated state service and retain the complete response.
   * Calls `GET /api/v1/bot-populations` through the shared IDP-aware Faiber client.
   * @param options Axios headers, timeout, cancellation signal, credentials, adapter, and other request options.
   * @returns The complete Axios response, including the typed handler payload, status, and headers.
   * @throws AxiosError for authentication, permission, validation, not-found, conflict, or transport failures; required permission: state:read.
   */
  botsListGet(options?: RequestOptions) {
    return this.client.request<T.BotsListGetResponse>({ ...options, method: "GET", url: `/api/v1/bot-populations` });
  }
  /**
   * Use StateBotApi.settings through the authenticated state service and retain the complete response.
   * Calls `GET /api/v1/bot-populations/{key}` through the shared IDP-aware Faiber client.
   * @param key Backend path identifier `key`.
   * @param options Axios headers, timeout, cancellation signal, credentials, adapter, and other request options.
   * @returns The complete Axios response, including the typed handler payload, status, and headers.
   * @throws AxiosError for authentication, permission, validation, not-found, conflict, or transport failures; required permission: state:read.
   */
  botsSettingsGet(key: Identifier, options?: RequestOptions) {
    return this.client.request<T.BotsSettingsGetResponse>({ ...options, method: "GET", url: `/api/v1/bot-populations/${encodeURIComponent(key)}` });
  }
  /**
   * Use StateBotApi.register through the authenticated state service and retain the complete response.
   * Calls `POST /api/v1/bot-populations/{key}` through the shared IDP-aware Faiber client.
   * @param key Backend path identifier `key`.
   * @param data Typed JSON request body.
   * @param options Axios headers, timeout, cancellation signal, credentials, adapter, and other request options.
   * @returns The complete Axios response, including the typed handler payload, status, and headers.
   * @throws AxiosError for authentication, permission, validation, not-found, conflict, or transport failures; required permission: state:write.
   */
  botsRegisterPost(key: Identifier, data: T.BotsRegisterPostInput, options?: RequestOptions<T.BotsRegisterPostInput>) {
    return this.client.request<T.BotsRegisterPostResponse, T.BotsRegisterPostInput>({ ...options, method: "POST", url: `/api/v1/bot-populations/${encodeURIComponent(key)}`, data: data });
  }
  /**
   * Use StateBotApi.update through the authenticated state service and retain the complete response.
   * Calls `PUT /api/v1/bot-populations/{key}` through the shared IDP-aware Faiber client.
   * @param key Backend path identifier `key`.
   * @param data Typed JSON request body.
   * @param options Axios headers, timeout, cancellation signal, credentials, adapter, and other request options.
   * @returns The complete Axios response, including the typed handler payload, status, and headers.
   * @throws AxiosError for authentication, permission, validation, not-found, conflict, or transport failures; required permission: state:write.
   */
  botsChangeSettingsPut(key: Identifier, data: T.BotsChangeSettingsPutInput, options?: RequestOptions<T.BotsChangeSettingsPutInput>) {
    return this.client.request<T.BotsChangeSettingsPutResponse, T.BotsChangeSettingsPutInput>({ ...options, method: "PUT", url: `/api/v1/bot-populations/${encodeURIComponent(key)}`, data: data });
  }
  /**
   * Use StateBotApi.roster through the authenticated state service and retain the complete response.
   * Calls `GET /api/v1/bot-populations/{key}/roster` through the shared IDP-aware Faiber client.
   * @param key Backend path identifier `key`.
   * @param options Axios headers, timeout, cancellation signal, credentials, adapter, and other request options.
   * @returns The complete Axios response, including the typed handler payload, status, and headers.
   * @throws AxiosError for authentication, permission, validation, not-found, conflict, or transport failures; required permission: state:read.
   */
  botsRosterGet(key: Identifier, options?: RequestOptions) {
    return this.client.request<T.BotsRosterGetResponse>({ ...options, method: "GET", url: `/api/v1/bot-populations/${encodeURIComponent(key)}/roster` });
  }
  /**
   * List match metadata without members, events or metrics. Filtering by user_id also requires state:game_session:read.
   * Calls `GET /api/v1/game-operations/sessions` through the shared IDP-aware Faiber client.
   * @param params Typed query parameters; omitted members retain backend defaults.
   * @param options Axios headers, timeout, cancellation signal, credentials, adapter, and other request options.
   * @returns The complete Axios response, including the typed handler payload, status, and headers.
   * @throws AxiosError for authentication, permission, validation, not-found, conflict, or transport failures; required permission: authenticated IDP user, valid project context and state:game_session:list.
   */
  routesGameOperationSessionsGet(params?: T.RoutesGameOperationSessionsGetQuery, options?: RequestOptions) {
    return this.client.request<T.RoutesGameOperationSessionsGetResponse>({ ...options, method: "GET", url: `/api/v1/game-operations/sessions`, params });
  }
  /**
   * Use WorldControl.session through the authenticated state service and retain the complete response.
   * Calls `GET /api/v1/game-operations/sessions/{session_id}` through the shared IDP-aware Faiber client.
   * @param sessionId Backend path identifier `session_id`.
   * @param options Axios headers, timeout, cancellation signal, credentials, adapter, and other request options.
   * @returns The complete Axios response, including the typed handler payload, status, and headers.
   * @throws AxiosError for authentication, permission, validation, not-found, conflict, or transport failures; required permission: game_session:read.
   */
  routesGameSessionGet(sessionId: Identifier, options?: RequestOptions) {
    return this.client.request<T.RoutesGameSessionGetResponse>({ ...options, method: "GET", url: `/api/v1/game-operations/sessions/${encodeURIComponent(sessionId)}` });
  }
  /**
   * Read the event sequence, player and timestamp without private move or answer payloads.
   * Calls `GET /api/v1/game-operations/sessions/{session_id}/events` through the shared IDP-aware Faiber client.
   * @param sessionId Backend path identifier `session_id`.
   * @param params Typed query parameters; omitted members retain backend defaults.
   * @param options Axios headers, timeout, cancellation signal, credentials, adapter, and other request options.
   * @returns The complete Axios response, including the typed handler payload, status, and headers.
   * @throws AxiosError for authentication, permission, validation, not-found, conflict, or transport failures; required permission: authenticated IDP user, valid project context and state:game_session:read.
   */
  routesGameOperationEventsGet(sessionId: Identifier, params?: T.RoutesGameOperationEventsGetQuery, options?: RequestOptions) {
    return this.client.request<T.RoutesGameOperationEventsGetResponse>({ ...options, method: "GET", url: `/api/v1/game-operations/sessions/${encodeURIComponent(sessionId)}/events`, params });
  }
  /**
   * Use WorldControl.statistics through the authenticated state service and retain the complete response.
   * Calls `GET /api/v1/game-operations/statistics` through the shared IDP-aware Faiber client.
   * @param params Typed query parameters; omitted members retain backend defaults.
   * @param options Axios headers, timeout, cancellation signal, credentials, adapter, and other request options.
   * @returns The complete Axios response, including the typed handler payload, status, and headers.
   * @throws AxiosError for authentication, permission, validation, not-found, conflict, or transport failures; required permission: game_session:report.
   */
  routesGameStatisticsGet(params?: T.RoutesGameStatisticsGetQuery, options?: RequestOptions) {
    return this.client.request<T.RoutesGameStatisticsGetResponse>({ ...options, method: "GET", url: `/api/v1/game-operations/statistics`, params });
  }
  /**
   * Read project-scoped game counts grouped by status, payment and settlement.
   * Calls `GET /api/v1/game-operations/summary` through the shared IDP-aware Faiber client.
   * @param options Axios headers, timeout, cancellation signal, credentials, adapter, and other request options.
   * @returns The complete Axios response, including the typed handler payload, status, and headers.
   * @throws AxiosError for authentication, permission, validation, not-found, conflict, or transport failures; required permission: authenticated IDP user, valid project context and state:game_session:report.
   */
  routesGameOperationsSummaryGet(options?: RequestOptions) {
    return this.client.request<T.RoutesGameOperationsSummaryGetResponse>({ ...options, method: "GET", url: `/api/v1/game-operations/summary` });
  }
  /**
   * Read game entry and availability rules with the reviewed revision.
   * Calls `GET /api/v1/game-operations/worlds` through the shared IDP-aware Faiber client.
   * @param options Axios headers, timeout, cancellation signal, credentials, adapter, and other request options.
   * @returns The complete Axios response, including the typed handler payload, status, and headers.
   * @throws AxiosError for authentication, permission, validation, not-found, conflict, or transport failures; required permission: authenticated IDP user, valid project context and state:game_economy:read.
   */
  routesGameOperationWorldsGet(options?: RequestOptions) {
    return this.client.request<T.RoutesGameOperationWorldsGetResponse>({ ...options, method: "GET", url: `/api/v1/game-operations/worlds` });
  }
  /**
   * Pass the quoted If-Match revision and entry coins with a burn percentage to two decimal places. Pending paid entries block price changes.
   * Calls `PATCH /api/v1/game-operations/worlds/{game_id}/economy` through the shared IDP-aware Faiber client.
   * @param gameId Backend path identifier `game_id`.
   * @param data Typed JSON request body.
   * @param options Axios headers, timeout, cancellation signal, credentials, adapter, and other request options.
   * @returns The complete Axios response, including the typed handler payload, status, and headers.
   * @throws AxiosError for authentication, permission, validation, not-found, conflict, or transport failures; required permission: authenticated IDP user, valid project context and state:game_economy:update.
   */
  routesUpdateGameOperationEconomyPatch(gameId: Identifier, data: T.RoutesUpdateGameOperationEconomyPatchInput, options?: RequestOptions<T.RoutesUpdateGameOperationEconomyPatchInput>) {
    return this.client.request<T.RoutesUpdateGameOperationEconomyPatchResponse, T.RoutesUpdateGameOperationEconomyPatchInput>({ ...options, method: "PATCH", url: `/api/v1/game-operations/worlds/${encodeURIComponent(gameId)}/economy`, data: data });
  }
  /**
   * Open room replication with room_id/player_id/ticket query parameters. Five-minute ticket is validated at upgrade; wrong/expired ticket401. Input identity is bound to the upgrade. Receives snapshot/patch/player/ack/pong/error frames.
   * Calls `GET /api/v1/realtime` as a WebSocket upgrade.
   * @param ticket Scoped ticket from the authenticated room join endpoint.
   * @param options Injectable WebSocket constructor and AbortSignal; cancellation closes the socket.
   * @returns The connected StateRealtimeClient, with typed ServerEvent subscriptions.
   * @throws Error when WebSocket is unavailable, the ticket origin differs, or the connection fails; required permission: short-lived room ticket issued by the authenticated join endpoint.
   */
  routesRealtimeGet(ticket: import("./types.js").JoinTicket, options?: import("./contracts.types.js").StateRoomRealtimeOptions) {
    return openRoomRealtime(this.client, ticket, options);
  }
  /**
   * Use WorldControl.room through the authenticated state service and retain the complete response.
   * Calls `GET /api/v1/room-operations/{room_id}` through the shared IDP-aware Faiber client.
   * @param roomId Backend path identifier `room_id`.
   * @param options Axios headers, timeout, cancellation signal, credentials, adapter, and other request options.
   * @returns The complete Axios response, including the typed handler payload, status, and headers.
   * @throws AxiosError for authentication, permission, validation, not-found, conflict, or transport failures; required permission: state:read.
   */
  routesRoomGet(roomId: Identifier, options?: RequestOptions) {
    return this.client.request<T.RoutesRoomGetResponse>({ ...options, method: "GET", url: `/api/v1/room-operations/${encodeURIComponent(roomId)}` });
  }
  /**
   * Delete an unoccupied room that has no dependent portals using the quoted If-Match revision.
   * Calls `DELETE /api/v1/rooms/{room_id}` through the shared IDP-aware Faiber client.
   * @param roomId Backend path identifier `room_id`.
   * @param options Axios headers, timeout, cancellation signal, credentials, adapter, and other request options.
   * @returns The complete Axios response, including the typed handler payload, status, and headers.
   * @throws AxiosError for authentication, permission, validation, not-found, conflict, or transport failures; required permission: authenticated IDP user, valid project context and state:room:delete.
   */
  routesDeleteRoomDelete(roomId: Identifier, options?: RequestOptions) {
    return this.client.request<T.RoutesDeleteRoomDeleteResponse>({ ...options, method: "DELETE", url: `/api/v1/rooms/${encodeURIComponent(roomId)}` });
  }
  /**
   * Read visible room information. A player roster requires state:room:monitor.
   * Calls `GET /api/v1/rooms/{room_id}` through the shared IDP-aware Faiber client.
   * @param roomId Backend path identifier `room_id`.
   * @param options Axios headers, timeout, cancellation signal, credentials, adapter, and other request options.
   * @returns The complete Axios response, including the typed handler payload, status, and headers.
   * @throws AxiosError for authentication, permission, validation, not-found, conflict, or transport failures; required permission: authenticated IDP user, valid project context and state:read.
   */
  routesGetRoomGet(roomId: Identifier, options?: RequestOptions) {
    return this.client.request<T.RoutesGetRoomGetResponse>({ ...options, method: "GET", url: `/api/v1/rooms/${encodeURIComponent(roomId)}` });
  }
  /**
   * Update room settings with the quoted If-Match revision. Managing invitations also requires state:manage.
   * Calls `PUT /api/v1/rooms/{room_id}` through the shared IDP-aware Faiber client.
   * @param roomId Backend path identifier `room_id`.
   * @param data Typed JSON request body.
   * @param options Axios headers, timeout, cancellation signal, credentials, adapter, and other request options.
   * @returns The complete Axios response, including the typed handler payload, status, and headers.
   * @throws AxiosError for authentication, permission, validation, not-found, conflict, or transport failures; required permission: authenticated IDP user, valid project context and state:write.
   */
  routesUpdateRoomPut(roomId: Identifier, data: T.RoutesUpdateRoomPutInput, options?: RequestOptions<T.RoutesUpdateRoomPutInput>) {
    return this.client.request<T.RoutesUpdateRoomPutResponse, T.RoutesUpdateRoomPutInput>({ ...options, method: "PUT", url: `/api/v1/rooms/${encodeURIComponent(roomId)}`, data: data });
  }
  /**
   * Invoke WASM for a caller-owned player (management grants can act for others). Guest must export ()->i32 returning0; numeric writes and fuel limits apply. Returns authoritative patch; execution errors400.
   * Calls `POST /api/v1/rooms/{room_id}/endpoints/{slug}` through the shared IDP-aware Faiber client.
   * @param roomId Backend path identifier `room_id`.
   * @param slug Backend path identifier `slug`.
   * @param data Typed JSON request body.
   * @param options Axios headers, timeout, cancellation signal, credentials, adapter, and other request options.
   * @returns The complete Axios response, including the typed handler payload, status, and headers.
   * @throws AxiosError for authentication, permission, validation, not-found, conflict, or transport failures; required permission: authenticated IDP user, non-nil x-organization-id UUID and state:execute.
   */
  routesInvokeEndpointPost(roomId: Identifier, slug: Identifier, data: T.RoutesInvokeEndpointPostInput, options?: RequestOptions<T.RoutesInvokeEndpointPostInput>) {
    return this.client.request<T.RoutesInvokeEndpointPostResponse, T.RoutesInvokeEndpointPostInput>({ ...options, method: "POST", url: `/api/v1/rooms/${encodeURIComponent(roomId)}/endpoints/${encodeURIComponent(slug)}`, data: data });
  }
  /**
   * Create a player/entity and five-minute scoped room ticket. user_id must match caller unless state management grant; full/foreign/missing room400.
   * Calls `POST /api/v1/rooms/{room_id}/join` through the shared IDP-aware Faiber client.
   * @param roomId Backend path identifier `room_id`.
   * @param data Typed JSON request body.
   * @param options Axios headers, timeout, cancellation signal, credentials, adapter, and other request options.
   * @returns The complete Axios response, including the typed handler payload, status, and headers.
   * @throws AxiosError for authentication, permission, validation, not-found, conflict, or transport failures; required permission: authenticated IDP user, non-nil x-organization-id UUID and state:execute.
   */
  routesJoinRoomPost(roomId: Identifier, data: T.RoutesJoinRoomPostInput, options?: RequestOptions<T.RoutesJoinRoomPostInput>) {
    return this.client.request<T.RoutesJoinRoomPostResponse, T.RoutesJoinRoomPostInput>({ ...options, method: "POST", url: `/api/v1/rooms/${encodeURIComponent(roomId)}/join`, data: data });
  }
  /**
   * Use WorldControl.leaveRoom through the authenticated state service and retain the complete response.
   * Calls `POST /api/v1/rooms/{room_id}/leave` through the shared IDP-aware Faiber client.
   * @param roomId Backend path identifier `room_id`.
   * @param data Typed JSON request body.
   * @param options Axios headers, timeout, cancellation signal, credentials, adapter, and other request options.
   * @returns The complete Axios response, including the typed handler payload, status, and headers.
   * @throws AxiosError for authentication, permission, validation, not-found, conflict, or transport failures; required permission: state:execute.
   */
  routesLeaveRoomPost(roomId: Identifier, data: T.RoutesLeaveRoomPostInput, options?: RequestOptions<T.RoutesLeaveRoomPostInput>) {
    return this.client.request<T.RoutesLeaveRoomPostResponse, T.RoutesLeaveRoomPostInput>({ ...options, method: "POST", url: `/api/v1/rooms/${encodeURIComponent(roomId)}/leave`, data: data });
  }
  /**
   * Use WorldControl.list through the authenticated state service and retain the complete response.
   * Calls `GET /api/v1/world-operations` through the shared IDP-aware Faiber client.
   * @param options Axios headers, timeout, cancellation signal, credentials, adapter, and other request options.
   * @returns The complete Axios response, including the typed handler payload, status, and headers.
   * @throws AxiosError for authentication, permission, validation, not-found, conflict, or transport failures; required permission: state:read.
   */
  routesIndexGet(options?: RequestOptions) {
    return this.client.request<T.RoutesIndexGetResponse>({ ...options, method: "GET", url: `/api/v1/world-operations` });
  }
  /**
   * Use WorldControl.world through the authenticated state service and retain the complete response.
   * Calls `GET /api/v1/world-operations/{world_id}` through the shared IDP-aware Faiber client.
   * @param worldId Backend path identifier `world_id`.
   * @param options Axios headers, timeout, cancellation signal, credentials, adapter, and other request options.
   * @returns The complete Axios response, including the typed handler payload, status, and headers.
   * @throws AxiosError for authentication, permission, validation, not-found, conflict, or transport failures; required permission: state:read.
   */
  routesWorldGet(worldId: Identifier, options?: RequestOptions) {
    return this.client.request<T.RoutesWorldGetResponse>({ ...options, method: "GET", url: `/api/v1/world-operations/${encodeURIComponent(worldId)}` });
  }
  /**
   * List organization worlds with managed game worlds, sorted by name. managed worlds cannot be updated/deleted.
   * Calls `GET /api/v1/worlds` through the shared IDP-aware Faiber client.
   * @param options Axios headers, timeout, cancellation signal, credentials, adapter, and other request options.
   * @returns The complete Axios response, including the typed handler payload, status, and headers.
   * @throws AxiosError for authentication, permission, validation, not-found, conflict, or transport failures; required permission: authenticated IDP user, non-nil x-organization-id UUID and state:read.
   */
  routesListWorldsGet(options?: RequestOptions) {
    return this.client.request<T.RoutesListWorldsGetResponse>({ ...options, method: "GET", url: `/api/v1/worlds` });
  }
  /**
   * Create an in-memory world; nonempty name and slug required. Missing replication uses60/20/128/120; physics defaults disabled.
   * Calls `POST /api/v1/worlds` through the shared IDP-aware Faiber client.
   * @param data Typed JSON request body.
   * @param options Axios headers, timeout, cancellation signal, credentials, adapter, and other request options.
   * @returns The complete Axios response, including the typed handler payload, status, and headers.
   * @throws AxiosError for authentication, permission, validation, not-found, conflict, or transport failures; required permission: authenticated IDP user, non-nil x-organization-id UUID and state:write.
   */
  routesCreateWorldPost(data: T.RoutesCreateWorldPostInput, options?: RequestOptions<T.RoutesCreateWorldPostInput>) {
    return this.client.request<T.RoutesCreateWorldPostResponse, T.RoutesCreateWorldPostInput>({ ...options, method: "POST", url: `/api/v1/worlds`, data: data });
  }
  /**
   * Delete an empty custom world using the quoted If-Match revision. Rooms, modules and endpoints block deletion.
   * Calls `DELETE /api/v1/worlds/{world_id}` through the shared IDP-aware Faiber client.
   * @param worldId Backend path identifier `world_id`.
   * @param options Axios headers, timeout, cancellation signal, credentials, adapter, and other request options.
   * @returns The complete Axios response, including the typed handler payload, status, and headers.
   * @throws AxiosError for authentication, permission, validation, not-found, conflict, or transport failures; required permission: authenticated IDP user, valid project context and state:world:delete.
   */
  routesDeleteWorldDelete(worldId: Identifier, options?: RequestOptions) {
    return this.client.request<T.RoutesDeleteWorldDeleteResponse>({ ...options, method: "DELETE", url: `/api/v1/worlds/${encodeURIComponent(worldId)}` });
  }
  /**
   * Read an organization world or configured managed game projection; absent world404.
   * Calls `GET /api/v1/worlds/{world_id}` through the shared IDP-aware Faiber client.
   * @param worldId Backend path identifier `world_id`.
   * @param options Axios headers, timeout, cancellation signal, credentials, adapter, and other request options.
   * @returns The complete Axios response, including the typed handler payload, status, and headers.
   * @throws AxiosError for authentication, permission, validation, not-found, conflict, or transport failures; required permission: authenticated IDP user, non-nil x-organization-id UUID and state:read.
   */
  routesGetWorldGet(worldId: Identifier, options?: RequestOptions) {
    return this.client.request<T.RoutesGetWorldGetResponse>({ ...options, method: "GET", url: `/api/v1/worlds/${encodeURIComponent(worldId)}` });
  }
  /**
   * Update custom settings with the quoted If-Match revision. A stale review fails with 412.
   * Calls `PUT /api/v1/worlds/{world_id}` through the shared IDP-aware Faiber client.
   * @param worldId Backend path identifier `world_id`.
   * @param data Typed JSON request body.
   * @param options Axios headers, timeout, cancellation signal, credentials, adapter, and other request options.
   * @returns The complete Axios response, including the typed handler payload, status, and headers.
   * @throws AxiosError for authentication, permission, validation, not-found, conflict, or transport failures; required permission: authenticated IDP user, valid project context and state:write.
   */
  routesUpdateWorldPut(worldId: Identifier, data: T.RoutesUpdateWorldPutInput, options?: RequestOptions<T.RoutesUpdateWorldPutInput>) {
    return this.client.request<T.RoutesUpdateWorldPutResponse, T.RoutesUpdateWorldPutInput>({ ...options, method: "PUT", url: `/api/v1/worlds/${encodeURIComponent(worldId)}`, data: data });
  }
  /**
   * List world export bindings; missing/foreign world404.
   * Calls `GET /api/v1/worlds/{world_id}/endpoints` through the shared IDP-aware Faiber client.
   * @param worldId Backend path identifier `world_id`.
   * @param options Axios headers, timeout, cancellation signal, credentials, adapter, and other request options.
   * @returns The complete Axios response, including the typed handler payload, status, and headers.
   * @throws AxiosError for authentication, permission, validation, not-found, conflict, or transport failures; required permission: authenticated IDP user, non-nil x-organization-id UUID and state:read.
   */
  routesListEndpointsGet(worldId: Identifier, options?: RequestOptions) {
    return this.client.request<T.RoutesListEndpointsGetResponse>({ ...options, method: "GET", url: `/api/v1/worlds/${encodeURIComponent(worldId)}/endpoints` });
  }
  /**
   * Bind a world WASM module export to a component and slug. Foreign module400; module export signature checked on invocation.
   * Calls `POST /api/v1/worlds/{world_id}/endpoints` through the shared IDP-aware Faiber client.
   * @param worldId Backend path identifier `world_id`.
   * @param data Typed JSON request body.
   * @param options Axios headers, timeout, cancellation signal, credentials, adapter, and other request options.
   * @returns The complete Axios response, including the typed handler payload, status, and headers.
   * @throws AxiosError for authentication, permission, validation, not-found, conflict, or transport failures; required permission: authenticated IDP user, non-nil x-organization-id UUID and state:write.
   */
  routesCreateEndpointPost(worldId: Identifier, data: T.RoutesCreateEndpointPostInput, options?: RequestOptions<T.RoutesCreateEndpointPostInput>) {
    return this.client.request<T.RoutesCreateEndpointPostResponse, T.RoutesCreateEndpointPostInput>({ ...options, method: "POST", url: `/api/v1/worlds/${encodeURIComponent(worldId)}/endpoints`, data: data });
  }
  /**
   * Delete an organization world export binding; missing world/binding404; success data:true.
   * Calls `DELETE /api/v1/worlds/{world_id}/endpoints/{endpoint_id}` through the shared IDP-aware Faiber client.
   * @param worldId Backend path identifier `world_id`.
   * @param endpointId Backend path identifier `endpoint_id`.
   * @param options Axios headers, timeout, cancellation signal, credentials, adapter, and other request options.
   * @returns The complete Axios response, including the typed handler payload, status, and headers.
   * @throws AxiosError for authentication, permission, validation, not-found, conflict, or transport failures; required permission: authenticated IDP user, non-nil x-organization-id UUID and state:write.
   */
  routesDeleteEndpointDelete(worldId: Identifier, endpointId: Identifier, options?: RequestOptions) {
    return this.client.request<T.RoutesDeleteEndpointDeleteResponse>({ ...options, method: "DELETE", url: `/api/v1/worlds/${encodeURIComponent(worldId)}/endpoints/${encodeURIComponent(endpointId)}` });
  }
  /**
   * List visible rooms in the world. Player identities require state:room:monitor.
   * Calls `GET /api/v1/worlds/{world_id}/rooms` through the shared IDP-aware Faiber client.
   * @param worldId Backend path identifier `world_id`.
   * @param options Axios headers, timeout, cancellation signal, credentials, adapter, and other request options.
   * @returns The complete Axios response, including the typed handler payload, status, and headers.
   * @throws AxiosError for authentication, permission, validation, not-found, conflict, or transport failures; required permission: authenticated IDP user, valid project context and state:read.
   */
  routesListRoomsGet(worldId: Identifier, options?: RequestOptions) {
    return this.client.request<T.RoutesListRoomsGetResponse>({ ...options, method: "GET", url: `/api/v1/worlds/${encodeURIComponent(worldId)}/rooms` });
  }
  /**
   * Create a room in an in-memory organization world. capacity defaults32 and clamps1..4096; absent/foreign world400.
   * Calls `POST /api/v1/worlds/{world_id}/rooms` through the shared IDP-aware Faiber client.
   * @param worldId Backend path identifier `world_id`.
   * @param data Typed JSON request body.
   * @param options Axios headers, timeout, cancellation signal, credentials, adapter, and other request options.
   * @returns The complete Axios response, including the typed handler payload, status, and headers.
   * @throws AxiosError for authentication, permission, validation, not-found, conflict, or transport failures; required permission: authenticated IDP user, non-nil x-organization-id UUID and state:write.
   */
  routesCreateRoomPost(worldId: Identifier, data: T.RoutesCreateRoomPostInput, options?: RequestOptions<T.RoutesCreateRoomPostInput>) {
    return this.client.request<T.RoutesCreateRoomPostResponse, T.RoutesCreateRoomPostInput>({ ...options, method: "POST", url: `/api/v1/worlds/${encodeURIComponent(worldId)}/rooms`, data: data });
  }
  /**
   * List organization world WASM metadata; missing/foreign world404.
   * Calls `GET /api/v1/worlds/{world_id}/wasm` through the shared IDP-aware Faiber client.
   * @param worldId Backend path identifier `world_id`.
   * @param options Axios headers, timeout, cancellation signal, credentials, adapter, and other request options.
   * @returns The complete Axios response, including the typed handler payload, status, and headers.
   * @throws AxiosError for authentication, permission, validation, not-found, conflict, or transport failures; required permission: authenticated IDP user, non-nil x-organization-id UUID and state:read.
   */
  routesListWasmGet(worldId: Identifier, options?: RequestOptions) {
    return this.client.request<T.RoutesListWasmGetResponse>({ ...options, method: "GET", url: `/api/v1/worlds/${encodeURIComponent(worldId)}/wasm` });
  }
  /**
   * Upload JSON base64 WASM, validate bytes and return SHA256 metadata. Invalid base64/WASM400, missing/foreign world404.
   * Calls `POST /api/v1/worlds/{world_id}/wasm` through the shared IDP-aware Faiber client.
   * @param worldId Backend path identifier `world_id`.
   * @param data Typed JSON request body.
   * @param options Axios headers, timeout, cancellation signal, credentials, adapter, and other request options.
   * @returns The complete Axios response, including the typed handler payload, status, and headers.
   * @throws AxiosError for authentication, permission, validation, not-found, conflict, or transport failures; required permission: authenticated IDP user, non-nil x-organization-id UUID and state:write.
   */
  routesUploadWasmPost(worldId: Identifier, data: T.RoutesUploadWasmPostInput, options?: RequestOptions<T.RoutesUploadWasmPostInput>) {
    return this.client.request<T.RoutesUploadWasmPostResponse, T.RoutesUploadWasmPostInput>({ ...options, method: "POST", url: `/api/v1/worlds/${encodeURIComponent(worldId)}/wasm`, data: data });
  }
  /**
   * Delete a world module; attached endpoints must be deleted first(409). Missing world/module404; success data:true.
   * Calls `DELETE /api/v1/worlds/{world_id}/wasm/{module_id}` through the shared IDP-aware Faiber client.
   * @param worldId Backend path identifier `world_id`.
   * @param moduleId Backend path identifier `module_id`.
   * @param options Axios headers, timeout, cancellation signal, credentials, adapter, and other request options.
   * @returns The complete Axios response, including the typed handler payload, status, and headers.
   * @throws AxiosError for authentication, permission, validation, not-found, conflict, or transport failures; required permission: authenticated IDP user, non-nil x-organization-id UUID and state:write.
   */
  routesDeleteWasmDelete(worldId: Identifier, moduleId: Identifier, options?: RequestOptions) {
    return this.client.request<T.RoutesDeleteWasmDeleteResponse>({ ...options, method: "DELETE", url: `/api/v1/worlds/${encodeURIComponent(worldId)}/wasm/${encodeURIComponent(moduleId)}` });
  }
  /**
   * List the caller latest50 member session projections ordered newest first.
   * Calls `GET /api/v2/game-history` through the shared IDP-aware Faiber client.
   * @param options Axios headers, timeout, cancellation signal, credentials, adapter, and other request options.
   * @returns The complete Axios response, including the typed handler payload, status, and headers.
   * @throws AxiosError for authentication, permission, validation, not-found, conflict, or transport failures; required permission: authenticated IDP user with state:execute and applicable membership.
   */
  gamesRoutesHistoryGet(options?: RequestOptions) {
    return this.client.request<T.GamesRoutesHistoryGetResponse>({ ...options, method: "GET", url: `/api/v2/game-history` });
  }
  /**
   * Read an invite lobby visible to creator or session member; absent/inaccessible lobby422.
   * Calls `GET /api/v2/game-lobbies/{code}` through the shared IDP-aware Faiber client.
   * @param code Backend path identifier `code`.
   * @param options Axios headers, timeout, cancellation signal, credentials, adapter, and other request options.
   * @returns The complete Axios response, including the typed handler payload, status, and headers.
   * @throws AxiosError for authentication, permission, validation, not-found, conflict, or transport failures; required permission: authenticated IDP user with state:execute and applicable membership.
   */
  gamesRoutesLobbyGet(code: Identifier, options?: RequestOptions) {
    return this.client.request<T.GamesRoutesLobbyGetResponse>({ ...options, method: "GET", url: `/api/v2/game-lobbies/${encodeURIComponent(code)}` });
  }
  /**
   * Join waiting unexpired invite lobby; code is trimmed and uppercased; invalid/full/expired lobby422.
   * Calls `POST /api/v2/game-lobbies/{code}/join` through the shared IDP-aware Faiber client.
   * @param code Backend path identifier `code`.
   * @param options Axios headers, timeout, cancellation signal, credentials, adapter, and other request options.
   * @returns The complete Axios response, including the typed handler payload, status, and headers.
   * @throws AxiosError for authentication, permission, validation, not-found, conflict, or transport failures; required permission: authenticated IDP user with state:execute and applicable membership.
   */
  gamesRoutesJoinLobbyPost(code: Identifier, options?: RequestOptions) {
    return this.client.request<T.GamesRoutesJoinLobbyPostResponse>({ ...options, method: "POST", url: `/api/v2/game-lobbies/${encodeURIComponent(code)}/join` });
  }
  /**
   * Read caller-owned queue ticket; absent/foreign ticket404. sessionId remains null while queued.
   * Calls `GET /api/v2/game-matchmaking/{ticket_id}` through the shared IDP-aware Faiber client.
   * @param ticketId Backend path identifier `ticket_id`.
   * @param options Axios headers, timeout, cancellation signal, credentials, adapter, and other request options.
   * @returns The complete Axios response, including the typed handler payload, status, and headers.
   * @throws AxiosError for authentication, permission, validation, not-found, conflict, or transport failures; required permission: authenticated IDP user with state:execute and applicable membership.
   */
  gamesRoutesTicketGet(ticketId: Identifier, options?: RequestOptions) {
    return this.client.request<T.GamesRoutesTicketGetResponse>({ ...options, method: "GET", url: `/api/v2/game-matchmaking/${encodeURIComponent(ticketId)}` });
  }
  /**
   * Read caller finished-session aggregates by game/difficulty; sufficientData requires at least3 samples.
   * Calls `GET /api/v2/game-progress` through the shared IDP-aware Faiber client.
   * @param options Axios headers, timeout, cancellation signal, credentials, adapter, and other request options.
   * @returns The complete Axios response, including the typed handler payload, status, and headers.
   * @throws AxiosError for authentication, permission, validation, not-found, conflict, or transport failures; required permission: authenticated IDP user with state:execute and applicable membership.
   */
  gamesRoutesProgressGet(options?: RequestOptions) {
    return this.client.request<T.GamesRoutesProgressGetResponse>({ ...options, method: "GET", url: `/api/v2/game-progress` });
  }
  /**
   * Read caller-member session projection; absent/foreign404. Board/challenge/lastEvent JSON depends on registered game and ruleset.
   * Calls `GET /api/v2/game-sessions/{session_id}` through the shared IDP-aware Faiber client.
   * @param sessionId Backend path identifier `session_id`.
   * @param options Axios headers, timeout, cancellation signal, credentials, adapter, and other request options.
   * @returns The complete Axios response, including the typed handler payload, status, and headers.
   * @throws AxiosError for authentication, permission, validation, not-found, conflict, or transport failures; required permission: authenticated IDP user with state:execute and applicable membership.
   */
  gamesRoutesViewGet(sessionId: Identifier, options?: RequestOptions) {
    return this.client.request<T.GamesRoutesViewGetResponse>({ ...options, method: "GET", url: `/api/v2/game-sessions/${encodeURIComponent(sessionId)}` });
  }
  /**
   * Apply stable commandId with expectedVersion; duplicate IDs return current projection, stale versions409. Game/ruleset determines answer/action JSON. Never automatically rebase conflicts.
   * Calls `POST /api/v2/game-sessions/{session_id}/commands` through the shared IDP-aware Faiber client.
   * @param sessionId Backend path identifier `session_id`.
   * @param data Typed JSON request body.
   * @param options Axios headers, timeout, cancellation signal, credentials, adapter, and other request options.
   * @returns The complete Axios response, including the typed handler payload, status, and headers.
   * @throws AxiosError for authentication, permission, validation, not-found, conflict, or transport failures; required permission: authenticated IDP user with state:execute and applicable membership.
   */
  gamesRoutesCommandPost(sessionId: Identifier, data: T.GamesRoutesCommandPostInput, options?: RequestOptions<T.GamesRoutesCommandPostInput>) {
    return this.client.request<T.GamesRoutesCommandPostResponse, T.GamesRoutesCommandPostInput>({ ...options, method: "POST", url: `/api/v2/game-sessions/${encodeURIComponent(sessionId)}/commands`, data: data });
  }
  /**
   * Mark member ready; paid sessions enforce readiness timeout and upstream escrow funding. Returns current caller projection; domain errors422.
   * Calls `POST /api/v2/game-sessions/{session_id}/ready` through the shared IDP-aware Faiber client.
   * @param sessionId Backend path identifier `session_id`.
   * @param options Axios headers, timeout, cancellation signal, credentials, adapter, and other request options.
   * @returns The complete Axios response, including the typed handler payload, status, and headers.
   * @throws AxiosError for authentication, permission, validation, not-found, conflict, or transport failures; required permission: authenticated IDP user with state:execute and applicable membership.
   */
  gamesRoutesReadyPost(sessionId: Identifier, options?: RequestOptions) {
    return this.client.request<T.GamesRoutesReadyPostResponse>({ ...options, method: "POST", url: `/api/v2/game-sessions/${encodeURIComponent(sessionId)}/ready` });
  }
  /**
   * Read configured-tenant caller world progression ordered by game.
   * Calls `GET /api/v2/game-world-progress` through the shared IDP-aware Faiber client.
   * @param options Axios headers, timeout, cancellation signal, credentials, adapter, and other request options.
   * @returns The complete Axios response, including the typed handler payload, status, and headers.
   * @throws AxiosError for authentication, permission, validation, not-found, conflict, or transport failures; required permission: authenticated IDP user with state:execute and applicable membership.
   */
  gamesRoutesWorldProgressGet(options?: RequestOptions) {
    return this.client.request<T.GamesRoutesWorldProgressGetResponse>({ ...options, method: "GET", url: `/api/v2/game-world-progress` });
  }
  /**
   * List game definitions that accept new players, with current entry requirements.
   * Calls `GET /api/v2/games` through the shared IDP-aware Faiber client.
   * @param options Axios headers, timeout, cancellation signal, credentials, adapter, and other request options.
   * @returns The complete Axios response, including the typed handler payload, status, and headers.
   * @throws AxiosError for authentication, permission, validation, not-found, conflict, or transport failures; required permission: authenticated IDP user, valid project context and state:read.
   */
  gamesRoutesCatalogGet(options?: RequestOptions) {
    return this.client.request<T.GamesRoutesCatalogGetResponse>({ ...options, method: "GET", url: `/api/v2/games` });
  }
  /**
   * Read an enabled game definition with the current entry requirements.
   * Calls `GET /api/v2/games/{game_id}` through the shared IDP-aware Faiber client.
   * @param gameId Backend path identifier `game_id`.
   * @param options Axios headers, timeout, cancellation signal, credentials, adapter, and other request options.
   * @returns The complete Axios response, including the typed handler payload, status, and headers.
   * @throws AxiosError for authentication, permission, validation, not-found, conflict, or transport failures; required permission: authenticated IDP user, valid project context and state:read.
   */
  gamesRoutesGameGet(gameId: Identifier, options?: RequestOptions) {
    return this.client.request<T.GamesRoutesGameGetResponse>({ ...options, method: "GET", url: `/api/v2/games/${encodeURIComponent(gameId)}` });
  }
  /**
   * Create invite lobby for authenticated caller; defaults difficulty11-14/paidfalse, expiry600seconds.
   * Calls `POST /api/v2/games/{game_id}/lobbies` through the shared IDP-aware Faiber client.
   * @param gameId Backend path identifier `game_id`.
   * @param data Typed JSON request body.
   * @param options Axios headers, timeout, cancellation signal, credentials, adapter, and other request options.
   * @returns The complete Axios response, including the typed handler payload, status, and headers.
   * @throws AxiosError for authentication, permission, validation, not-found, conflict, or transport failures; required permission: authenticated IDP user with state:execute and applicable membership.
   */
  gamesRoutesCreateLobbyPost(gameId: Identifier, data: T.GamesRoutesCreateLobbyPostInput, options?: RequestOptions<T.GamesRoutesCreateLobbyPostInput>) {
    return this.client.request<T.GamesRoutesCreateLobbyPostResponse, T.GamesRoutesCreateLobbyPostInput>({ ...options, method: "POST", url: `/api/v2/games/${encodeURIComponent(gameId)}/lobbies`, data: data });
  }
  /**
   * Queue authenticated caller by game/difficulty/paid; default difficulty11-14, paidfalse; returns queued/matched receipt with90-second expiry.
   * Calls `POST /api/v2/games/{game_id}/matchmaking` through the shared IDP-aware Faiber client.
   * @param gameId Backend path identifier `game_id`.
   * @param data Typed JSON request body.
   * @param options Axios headers, timeout, cancellation signal, credentials, adapter, and other request options.
   * @returns The complete Axios response, including the typed handler payload, status, and headers.
   * @throws AxiosError for authentication, permission, validation, not-found, conflict, or transport failures; required permission: authenticated IDP user with state:execute and applicable membership.
   */
  gamesRoutesEnqueuePost(gameId: Identifier, data: T.GamesRoutesEnqueuePostInput, options?: RequestOptions<T.GamesRoutesEnqueuePostInput>) {
    return this.client.request<T.GamesRoutesEnqueuePostResponse, T.GamesRoutesEnqueuePostInput>({ ...options, method: "POST", url: `/api/v2/games/${encodeURIComponent(gameId)}/matchmaking`, data: data });
  }
  /**
   * Queue the authenticated caller for kheradgah only; mode is ranked_duel/ranked_alliance/open_court. Other game404, domain conflict409.
   * Calls `POST /api/v2/games/{game_id}/matchmaking/tickets` through the shared IDP-aware Faiber client.
   * @param gameId Backend path identifier `game_id`.
   * @param data Typed JSON request body.
   * @param options Axios headers, timeout, cancellation signal, credentials, adapter, and other request options.
   * @returns The complete Axios response, including the typed handler payload, status, and headers.
   * @throws AxiosError for authentication, permission, validation, not-found, conflict, or transport failures; required permission: authenticated IDP user with state:execute and applicable membership.
   */
  kheradgahRoutesEnqueuePost(gameId: Identifier, data: T.KheradgahRoutesEnqueuePostInput, options?: RequestOptions<T.KheradgahRoutesEnqueuePostInput>) {
    return this.client.request<T.KheradgahRoutesEnqueuePostResponse, T.KheradgahRoutesEnqueuePostInput>({ ...options, method: "POST", url: `/api/v2/games/${encodeURIComponent(gameId)}/matchmaking/tickets`, data: data });
  }
  /**
   * Cancel caller-owned queued kheradgah ticket; matched tickets409, other game404.
   * Calls `DELETE /api/v2/games/{game_id}/matchmaking/tickets/{ticket_id}` through the shared IDP-aware Faiber client.
   * @param gameId Backend path identifier `game_id`.
   * @param ticketId Backend path identifier `ticket_id`.
   * @param options Axios headers, timeout, cancellation signal, credentials, adapter, and other request options.
   * @returns The complete Axios response, including the typed handler payload, status, and headers.
   * @throws AxiosError for authentication, permission, validation, not-found, conflict, or transport failures; required permission: authenticated IDP user with state:execute and applicable membership.
   */
  kheradgahRoutesCancelDelete(gameId: Identifier, ticketId: Identifier, options?: RequestOptions) {
    return this.client.request<T.KheradgahRoutesCancelDeleteResponse>({ ...options, method: "DELETE", url: `/api/v2/games/${encodeURIComponent(gameId)}/matchmaking/tickets/${encodeURIComponent(ticketId)}` });
  }
  /**
   * Read caller-owned kheradgah matchmaking ticket; unknown game/ticket404.
   * Calls `GET /api/v2/games/{game_id}/matchmaking/tickets/{ticket_id}` through the shared IDP-aware Faiber client.
   * @param gameId Backend path identifier `game_id`.
   * @param ticketId Backend path identifier `ticket_id`.
   * @param options Axios headers, timeout, cancellation signal, credentials, adapter, and other request options.
   * @returns The complete Axios response, including the typed handler payload, status, and headers.
   * @throws AxiosError for authentication, permission, validation, not-found, conflict, or transport failures; required permission: authenticated IDP user with state:execute and applicable membership.
   */
  kheradgahRoutesTicketGet(gameId: Identifier, ticketId: Identifier, options?: RequestOptions) {
    return this.client.request<T.KheradgahRoutesTicketGetResponse>({ ...options, method: "GET", url: `/api/v2/games/${encodeURIComponent(gameId)}/matchmaking/tickets/${encodeURIComponent(ticketId)}` });
  }
  /**
   * Create a server-authoritative session. SDK supplies required gameId from the path; the handler also overrides it. Solo sessions only; paid sessions must use matchmaking. difficulty defaults11-14 and accepts8-10/11-14/15-18; paid defaultsfalse. Invalid game404, domain validation422.
   * Calls `POST /api/v2/games/{game_id}/sessions` through the shared IDP-aware Faiber client.
   * @param gameId Backend path identifier `game_id`.
   * @param data Typed JSON request body.
   * @param options Axios headers, timeout, cancellation signal, credentials, adapter, and other request options.
   * @returns The complete Axios response, including the typed handler payload, status, and headers.
   * @throws AxiosError for authentication, permission, validation, not-found, conflict, or transport failures; required permission: authenticated IDP user with state:execute and applicable membership.
   */
  gamesRoutesCreateSessionPost(gameId: Identifier, data: T.GamesRoutesCreateSessionPostInput, options?: RequestOptions<T.GamesRoutesCreateSessionPostInput>) {
    return this.client.request<T.GamesRoutesCreateSessionPostResponse, T.GamesRoutesCreateSessionPostInput>({ ...options, method: "POST", url: `/api/v2/games/${encodeURIComponent(gameId)}/sessions`, data: { ...data, "gameId": String(gameId) } });
  }
  /**
   * Issue a30-second one-use kheradgah connection ticket to a match member; missing/foreign match404. Send ticket in hello frame within5seconds.
   * Calls `POST /api/v2/matches/{match_id}/connections` through the shared IDP-aware Faiber client.
   * @param matchId Backend path identifier `match_id`.
   * @param options Axios headers, timeout, cancellation signal, credentials, adapter, and other request options.
   * @returns The complete Axios response, including the typed handler payload, status, and headers.
   * @throws AxiosError for authentication, permission, validation, not-found, conflict, or transport failures; required permission: authenticated IDP user with state:execute and applicable membership.
   */
  kheradgahRoutesConnectionPost(matchId: Identifier, options?: RequestOptions) {
    return this.client.request<T.KheradgahRoutesConnectionPostResponse>({ ...options, method: "POST", url: `/api/v2/matches/${encodeURIComponent(matchId)}/connections` });
  }
  /**
   * Read member-specific kheradgah projection: only own hand and answer statistics are disclosed; finished question is null; missing/foreign match404.
   * Calls `GET /api/v2/matches/{match_id}/view` through the shared IDP-aware Faiber client.
   * @param matchId Backend path identifier `match_id`.
   * @param options Axios headers, timeout, cancellation signal, credentials, adapter, and other request options.
   * @returns The complete Axios response, including the typed handler payload, status, and headers.
   * @throws AxiosError for authentication, permission, validation, not-found, conflict, or transport failures; required permission: authenticated IDP user with state:execute and applicable membership.
   */
  kheradgahRoutesViewGet(matchId: Identifier, options?: RequestOptions) {
    return this.client.request<T.KheradgahRoutesViewGetResponse>({ ...options, method: "GET", url: `/api/v2/matches/${encodeURIComponent(matchId)}/view` });
  }
  /**
   * Open allowed-Origin match WebSocket. Send one-use ticket in hello within5seconds; invalid hello/ticket returns error frame. Commands return accepted result or rejected code then fresh snapshot; conflicts use frames, not HTTP409.
   * Calls `GET /api/v2/realtime` as a WebSocket upgrade.
   * @param ticket One-use connection ticket from the authenticated match connection endpoint.
   * @param options Injectable WebSocket constructor and AbortSignal; cancellation closes the socket.
   * @returns The connected WebSocket; messages use KheradgahServerFrame, not an Axios response.
   * @throws Error when WebSocket is unavailable, the ticket origin differs, or the connection fails; required permission: one-use, 30-second connection ticket issued by the authenticated match connection operation; Origin validation.
   */
  connectMatchRealtime(ticket: import("./contracts.types.js").KheradgahConnectionTicket, options?: import("./contracts.types.js").KheradgahRealtimeOptions) {
    return openMatchRealtime(this.client, ticket, options);
  }
  /**
   * Read the static process advertisement with websocket and kheradgah.v1. This does not attest database, game, gateway, persistence or WebSocket readiness.
   * Calls `GET /health` through the shared IDP-aware Faiber client.
   * @param options Axios headers, timeout, cancellation signal, credentials, adapter, and other request options.
   * @returns The complete Axios response, including the typed handler payload, status, and headers.
   * @throws AxiosError for authentication, permission, validation, not-found, conflict, or transport failures; required permission: public static process advertisement; deployment gateway policy remains separate.
   */
  mainProcessHealthGet(options?: RequestOptions) {
    return this.client.request<T.MainProcessHealthGetResponse>({ ...options, method: "GET", url: `/health` });
  }
  /**
   * Download a server-only content-addressed asset by its SHA-256 digest.
   * Calls `GET /internal/asset-blobs/{sha256}` through the shared IDP-aware Faiber client.
   * @param sha256 Backend path identifier `sha256`.
   * @param options Axios headers, timeout, cancellation signal, credentials, adapter, and other request options.
   * @returns The complete Axios response, including the typed handler payload, status, and headers.
   * @throws AxiosError for authentication, permission, validation, not-found, conflict, or transport failures; required permission: Trusted internal service token.
   */
  assetBlobsGetInternalBlobGet(sha256: Identifier, options?: RequestOptions) {
    return this.client.request<T.AssetBlobsGetInternalBlobGetResponse>({ ...options, method: "GET", url: `/internal/asset-blobs/${encodeURIComponent(sha256)}`, responseType: "arraybuffer" });
  }
}
