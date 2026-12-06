import { StateOperations } from "./operations.js";
import { ServiceApi, type RequestOptions } from "@faiber/sdk-core";
import type * as T from "./types.js";

/** REST control plane for authoritative realtime worlds. Every route requires the shared IDP-authorized organization context. */
export class StateApi extends ServiceApi {
  readonly operations = new StateOperations(this.client);
  /** Reads the static State process advertisement via `GET /health`. @returns Full Axios response with advertised transports, rulesets and WASM support; no downstream readiness guarantee. @throws AxiosError for unavailable or failed transport responses. */
  health(options?: RequestOptions) { return this.client.get<T.StateHealthResponse>("/health", undefined, options); }
  /** Lists visible worlds via `GET /api/v1/worlds`. @returns Full Axios response with typed worlds. @throws AxiosError for authentication, authorization, or transport failures. */
  worlds(options?: RequestOptions) { return this.client.get<T.WorldListResponse>("/api/v1/worlds", undefined, options); }
  /** Gets a world via `GET /api/v1/worlds/{id}`. @param id World UUID. @returns Full typed Axios response. @throws AxiosError for unauthorized, not-found, or transport failures. */
  world(id: string, options?: RequestOptions) { return this.client.get<T.WorldResponse>(`/api/v1/worlds/${encodeURIComponent(id)}`, undefined, options); }
  /** Creates a world via `POST /api/v1/worlds`. @param data Typed world schema and optional runtime configuration. @returns Full typed Axios response. @throws AxiosError for validation, authorization, or transport failures. */
  createWorld(data: T.CreateWorldInput, options?: RequestOptions<T.CreateWorldInput>) { return this.client.post<T.WorldResponse, T.CreateWorldInput>("/api/v1/worlds", data, options); }
  /** Updates mutable world configuration via `PUT /api/v1/worlds/{id}`. @param id World UUID. @param data Typed partial update. @returns Full typed Axios response. @throws AxiosError for validation, not-found, authorization, or transport failures. */
  updateWorld(id: string, data: T.UpdateWorldInput, options?: RequestOptions<T.UpdateWorldInput>) { return this.client.put<T.WorldResponse, T.UpdateWorldInput>(`/api/v1/worlds/${encodeURIComponent(id)}`, data, options); }
  /** Lists rooms via `GET /api/v1/worlds/{worldId}/rooms`. @param worldId World UUID. @returns Full Axios response with typed rooms. @throws AxiosError for authorization, not-found, or transport failures. */
  rooms(worldId: string, options?: RequestOptions) { return this.client.get<T.RoomListResponse>(`/api/v1/worlds/${encodeURIComponent(worldId)}/rooms`, undefined, options); }
  /** Gets an authoritative room snapshot via `GET /api/v1/rooms/{id}`. @param id Room UUID. @returns Full typed Axios response. @throws AxiosError for authorization, not-found, or transport failures. */
  room(id: string, options?: RequestOptions) { return this.client.get<T.RoomResponse>(`/api/v1/rooms/${encodeURIComponent(id)}`, undefined, options); }
  /** Creates a room via `POST /api/v1/worlds/{worldId}/rooms`. Invite-only rooms require State management permission and service support. @param worldId World UUID. @param data Name, optional capacity and access. @returns Full typed Axios response. @throws AxiosError for validation, authorization, not-found or transport failures. */
  createRoom(worldId: string, data: T.CreateRoomInput, options?: RequestOptions<T.CreateRoomInput>) { return this.client.post<T.RoomResponse, T.CreateRoomInput>(`/api/v1/worlds/${encodeURIComponent(worldId)}/rooms`, data, options); }
  /** Joins a room via `POST /api/v1/rooms/{roomId}/join`. @param roomId Room UUID. @param userId IDP user UUID. @returns A short-lived typed realtime ticket. @throws AxiosError for capacity, validation, authorization, not-found, or transport failures. */
  join(roomId: string, userId: string, options?: RequestOptions<T.JoinRoomInput>) { return this.joinSession(roomId, { user_id: userId }, options); }
  /** Joins the selected room or resumes the caller's saved instance in the same world. Requires state:execute. Returns an identity-bound ticket and, for configured instances, the saved spawn or position. */
  joinSession(roomId: string, data: T.JoinRoomInput, options?: RequestOptions<T.JoinRoomInput>) { return this.client.post<T.JoinResponse, T.JoinRoomInput>(`/api/v1/rooms/${encodeURIComponent(roomId)}/join`, data, options); }
  /** Releases the caller's active player from a room. Requires state:execute and the latest ticket for durable rooms. Returns false when membership is unavailable. */
  leaveRoom(roomId: string, data: T.LeaveRoomInput, options?: RequestOptions<T.LeaveRoomInput>) { return this.client.post<T.LeaveRoomResponse, T.LeaveRoomInput>(`/api/v1/rooms/${encodeURIComponent(roomId)}/leave`, data, options); }
  /** Lists WASM modules via `GET /api/v1/worlds/{worldId}/wasm`. @param worldId World UUID. @returns Full Axios response with typed module metadata. @throws AxiosError for authorization, not-found, or transport failures. */
  wasmModules(worldId: string, options?: RequestOptions) { return this.client.get<T.WasmModuleListResponse>(`/api/v1/worlds/${encodeURIComponent(worldId)}/wasm`, undefined, options); }
  /** Uploads base64 WASM via `POST /api/v1/worlds/{worldId}/wasm`. @param worldId World UUID. @param data Module name, bytes, and exports. @returns Full typed Axios response. @throws AxiosError for invalid WASM, authorization, not-found, or transport failures. */
  uploadWasm(worldId: string, data: T.UploadWasmInput, options?: RequestOptions<T.UploadWasmInput>) { return this.client.post<T.WasmModuleResponse, T.UploadWasmInput>(`/api/v1/worlds/${encodeURIComponent(worldId)}/wasm`, data, options); }
  /** Lists callable endpoints via `GET /api/v1/worlds/{worldId}/endpoints`. @param worldId World UUID. @returns Full typed Axios response. @throws AxiosError for authorization, not-found, or transport failures. */
  endpoints(worldId: string, options?: RequestOptions) { return this.client.get<T.WasmEndpointListResponse>(`/api/v1/worlds/${encodeURIComponent(worldId)}/endpoints`, undefined, options); }
  /** Registers an endpoint via `POST /api/v1/worlds/{worldId}/endpoints`. @param worldId World UUID. @param data WASM export binding. @returns Full typed Axios response. @throws AxiosError for validation, authorization, not-found, or transport failures. */
  createEndpoint(worldId: string, data: T.CreateWasmEndpointInput, options?: RequestOptions<T.CreateWasmEndpointInput>) { return this.client.post<T.WasmEndpointResponse, T.CreateWasmEndpointInput>(`/api/v1/worlds/${encodeURIComponent(worldId)}/endpoints`, data, options); }
  /** Invokes a registered endpoint via `POST /api/v1/rooms/{roomId}/endpoints/{slug}`. @param roomId Room UUID. @param slug Endpoint slug. @param data Player/entity inputs. @returns Authoritative state patch in a full Axios response. @throws AxiosError for validation, authorization, not-found, execution, or transport failures. */
  invoke(roomId: string, slug: string, data: T.InvokeWasmInput, options?: RequestOptions<T.InvokeWasmInput>) { return this.client.post<T.StatePatchResponse, T.InvokeWasmInput>(`/api/v1/rooms/${encodeURIComponent(roomId)}/endpoints/${encodeURIComponent(slug)}`, data, options); }
  /** Enqueues the authenticated user; identity is never accepted in the body. */
  enqueueMatchmaking(gameId: string, data: import("./match.js").EnqueueMatchmakingInput, options?: RequestOptions<import("./match.js").EnqueueMatchmakingInput>) { return this.client.post<import("./contracts.types.js").MatchmakingResponse, import("./match.js").EnqueueMatchmakingInput>(`/api/v2/games/${encodeURIComponent(gameId)}/matchmaking/tickets`, data, options); }
  /** Read an owner-scoped matchmaking ticket; requires state:execute. Returns a full Axios response; failures throw AxiosError. */
  matchmakingTicket(gameId: string, ticketId: string, options?: RequestOptions) { return this.client.get<import("./contracts.types.js").MatchmakingResponse>(`/api/v2/games/${encodeURIComponent(gameId)}/matchmaking/tickets/${encodeURIComponent(ticketId)}`, undefined, options); }
  /** Cancel a queued owner-scoped ticket; matched tickets conflict (409). Requires state:execute; returns full Axios response. */
  cancelMatchmaking(gameId: string, ticketId: string, options?: RequestOptions) { return this.client.delete<import("./contracts.types.js").MatchmakingResponse>(`/api/v2/games/${encodeURIComponent(gameId)}/matchmaking/tickets/${encodeURIComponent(ticketId)}`, options); }
  /** Read the caller-specific match projection; requires state:execute and membership. Missing/foreign matches return 404. */
  matchView<View = import("./match.js").MatchView>(matchId: string, options?: RequestOptions) { return this.client.get<import("./contracts.types.js").MatchViewResponse<View>>(`/api/v2/matches/${encodeURIComponent(matchId)}/view`, undefined, options); }
  /** Issue a 30-second one-use hello ticket; requires state:execute and membership. Returns full Axios response. */
  createMatchConnection(matchId: string, options?: RequestOptions) { return this.client.post<import("./contracts.types.js").MatchConnectionResponse, Record<string, never>>(`/api/v2/matches/${encodeURIComponent(matchId)}/connections`, {}, options); }
}
