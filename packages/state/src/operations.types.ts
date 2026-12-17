import type { ApiEnvelope, BackendJson, JsonObject, JsonValue, QueryParams, QueryValue } from "@faiber/sdk-core";

/** Generated route contracts. Dynamic payload members remain JSON-safe and are documented with their Rust source type. */
/** Backend response type: api. */
export type BotsListGetResponse = Awaited<ReturnType<import("./bots.js").StateBotApi["list"]>>["data"];

/** Backend response type: api. */
export type BotsSettingsGetResponse = Awaited<ReturnType<import("./bots.js").StateBotApi["settings"]>>["data"];

/** Backend request type: Population. */
export interface BotsRegisterPostInputLabel extends JsonObject {
  "en": string;
  "fa": string;
}
export interface BotsRegisterPostInputModesLabel extends JsonObject {
  "en": string;
  "fa": string;
}
export interface BotsRegisterPostInputModes extends JsonObject {
  "key": string;
  "label": BotsRegisterPostInputModesLabel;
  "minimum": number;
  "maximum": number;
  "activities": string[];
}
export interface BotsRegisterPostInput extends JsonObject {
  "label": BotsRegisterPostInputLabel;
  "modes": BotsRegisterPostInputModes[];
  "names": string[];
}
/** Backend response type: api. */
export type BotsRegisterPostResponse = Awaited<ReturnType<import("./bots.js").StateBotApi["register"]>>["data"];

/** Backend request type: ChangeSettings. */
export interface BotsChangeSettingsPutInput extends JsonObject {
  "revision": number;
  "modes": Record<string, BackendJson<"Bounds">>;
  "names"?: string[] | null;
}
/** Backend response type: api. */
export type BotsChangeSettingsPutResponse = Awaited<ReturnType<import("./bots.js").StateBotApi["update"]>>["data"];

/** Backend response type: api. */
export type BotsRosterGetResponse = Awaited<ReturnType<import("./bots.js").StateBotApi["roster"]>>["data"];

/** Backend query type: AdminSessionFilter. */
export interface RoutesGameOperationSessionsGetQuery extends QueryParams {
  "page"?: number | null;
  "page_size"?: number | null;
  "game_id"?: string | null;
  "status"?: string | null;
  "settlement_status"?: string | null;
  "paid"?: boolean | null;
  "user_id"?: string | null;
  "session_id"?: string | null;
  "from"?: string | null;
  "until"?: string | null;
}
/** Backend response type: api. */
export type RoutesGameOperationSessionsGetResponse = import("./contracts.types.js").GameOperationSessionsResponse;

/** Backend response type: api. */
export type RoutesGameSessionGetResponse = Awaited<ReturnType<import("./world-control.js").WorldControl["session"]>>["data"];

/** Backend query type: AdminEventFilter. */
export interface RoutesGameOperationEventsGetQuery extends QueryParams {
  "page"?: number | null;
  "page_size"?: number | null;
  "kind"?: string | null;
  "user_id"?: string | null;
}
/** Backend response type: api. */
export type RoutesGameOperationEventsGetResponse = import("./contracts.types.js").GameOperationEventsResponse;

/** Backend query type: GamePeriod. */
export interface RoutesGameStatisticsGetQuery extends QueryParams {
  "edges": string;
  "game_id"?: string | null;
}
/** Backend response type: api. */
export type RoutesGameStatisticsGetResponse = Awaited<ReturnType<import("./world-control.js").WorldControl["statistics"]>>["data"];

/** Backend response type: api. */
export type RoutesGameOperationsSummaryGetResponse = import("./contracts.types.js").GameOperationsSummaryResponse;

/** Backend response type: api. */
export type RoutesGameOperationWorldsGetResponse = import("./contracts.types.js").GameEconomiesResponse;

/** Backend request type: UpdateGameEconomy. */
export interface RoutesUpdateGameOperationEconomyPatchInput extends JsonObject {
  "entryCoins": number;
  "burnPercent": number;
  "enabled": boolean;
}
/** Backend response type: api. */
export type RoutesUpdateGameOperationEconomyPatchResponse = import("./contracts.types.js").GameEconomyResponse;

/** Backend query type: RealtimeQuery. */
export interface RoutesRealtimeGetQuery extends QueryParams {
  "room_id": string;
  "player_id": string;
  "ticket": string;
}
/** Backend response type: websocket. */
export type RoutesRealtimeGetResponse = import("./types.js").ServerEvent;

/** Backend response type: api. */
export type RoutesRoomGetResponse = Awaited<ReturnType<import("./world-control.js").WorldControl["room"]>>["data"];

/** Backend response type: api. */
export type RoutesDeleteRoomDeleteResponse = import("./contracts.types.js").GameResult<boolean>;

/** Backend response type: api. */
export type RoutesGetRoomGetResponse = import("./contracts.types.js").GameResult<import("./types.js").Room>;

/** Backend request type: UpdateRoom. */
export type RoutesUpdateRoomPutInputInstanceKind = "public_city" | "residential" | "commercial" | "venue" | "race" | "mini_game" | "story" | "private_city" | "event";
export interface RoutesUpdateRoomPutInputInstancePortal extends JsonObject {
  "room_id": string;
  "at": [number, number, number];
  "radius": number;
}
export interface RoutesUpdateRoomPutInputInstance extends JsonObject {
  "key": string;
  "kind": RoutesUpdateRoomPutInputInstanceKind;
  "spawn": [number, number, number];
  "portal"?: RoutesUpdateRoomPutInputInstancePortal | null;
  "interest_radius"?: number | null;
  "vertical_bounds"?: [number, number] | null;
}
export type RoutesUpdateRoomPutInputStatus = "waiting" | "running" | "paused" | "closed";
export interface RoutesUpdateRoomPutInputGuest extends JsonObject {
  "user_id": string;
  "expires_at"?: string | null;
}
export interface RoutesUpdateRoomPutInput extends JsonObject {
  "allowed_users"?: string[] | null;
  "instance"?: RoutesUpdateRoomPutInputInstance | null;
  "name"?: string | null;
  "capacity"?: number | null;
  "status"?: RoutesUpdateRoomPutInputStatus | null;
  "guest"?: RoutesUpdateRoomPutInputGuest | null;
}
/** Backend response type: api. */
export type RoutesUpdateRoomPutResponse = import("./contracts.types.js").GameResult<import("./types.js").Room>;

/** Backend request type: InvokeWasm. */
export interface RoutesInvokeEndpointPostInput extends JsonObject {
  "player_id": string;
  "entity_id": string;
  "inputs"?: number[];
}
/** Backend response type: api. */
export type RoutesInvokeEndpointPostResponse = import("./contracts.types.js").GameResult<import("./types.js").StatePatch>;

/** Backend request type: JoinRoom. */
export interface RoutesJoinRoomPostInput extends JsonObject {
  "user_id": string;
  "resume"?: boolean;
}
/** Backend response type: api. */
export type RoutesJoinRoomPostResponse = import("./contracts.types.js").GameResult<import("./types.js").JoinTicket>;

/** Backend request type: LeaveRoom. */
export interface RoutesLeaveRoomPostInput extends JsonObject {
  "player_id": string;
  "ticket"?: string | null;
}
/** Backend response type: api. */
export type RoutesLeaveRoomPostResponse = Awaited<ReturnType<import("./world-control.js").WorldControl["leaveRoom"]>>["data"];

/** Backend response type: api. */
export type RoutesIndexGetResponse = Awaited<ReturnType<import("./world-control.js").WorldControl["list"]>>["data"];

/** Backend response type: api. */
export type RoutesWorldGetResponse = Awaited<ReturnType<import("./world-control.js").WorldControl["world"]>>["data"];

/** Backend response type: api. */
export type RoutesListWorldsGetResponse = import("./contracts.types.js").GameResult<import("./types.js").World[]>;

/** Backend request type: CreateWorld. */
export type RoutesCreateWorldPostInputComponentsPropertiesKind = "boolean" | "integer" | "number" | "string" | "vec2" | "vec3" | "quaternion" | "json";
export type RoutesCreateWorldPostInputComponentsPropertiesAuthority = "server" | "owner" | "shared";
export interface RoutesCreateWorldPostInputComponentsProperties extends JsonObject {
  "name": string;
  "kind": RoutesCreateWorldPostInputComponentsPropertiesKind;
  "authority"?: RoutesCreateWorldPostInputComponentsPropertiesAuthority;
  "replicated"?: boolean;
  "predicted"?: boolean;
  "default"?: JsonValue;
}
export interface RoutesCreateWorldPostInputComponents extends JsonObject {
  "name": string;
  "properties": RoutesCreateWorldPostInputComponentsProperties[];
}
export interface RoutesCreateWorldPostInputReplication extends JsonObject {
  "tick_rate"?: number;
  "snapshot_rate"?: number;
  "interest_radius"?: number;
  "history_ticks"?: number;
}
export interface RoutesCreateWorldPostInputPhysics extends JsonObject {
  "enabled"?: boolean;
  "dimensions"?: number;
  "gravity"?: [number, number, number];
  "deterministic"?: boolean;
}
export interface RoutesCreateWorldPostInput extends JsonObject {
  "name": string;
  "slug": string;
  "components"?: RoutesCreateWorldPostInputComponents[];
  "replication"?: RoutesCreateWorldPostInputReplication;
  "physics"?: RoutesCreateWorldPostInputPhysics;
}
/** Backend response type: api. */
export type RoutesCreateWorldPostResponse = import("./contracts.types.js").GameResult<import("./types.js").World>;

/** Backend response type: api. */
export type RoutesDeleteWorldDeleteResponse = import("./contracts.types.js").GameResult<boolean>;

/** Backend response type: api. */
export type RoutesGetWorldGetResponse = import("./contracts.types.js").GameResult<import("./types.js").World>;

/** Backend request type: UpdateWorld. */
export type RoutesUpdateWorldPutInputComponentsPropertiesKind = "boolean" | "integer" | "number" | "string" | "vec2" | "vec3" | "quaternion" | "json";
export type RoutesUpdateWorldPutInputComponentsPropertiesAuthority = "server" | "owner" | "shared";
export interface RoutesUpdateWorldPutInputComponentsProperties extends JsonObject {
  "name": string;
  "kind": RoutesUpdateWorldPutInputComponentsPropertiesKind;
  "authority"?: RoutesUpdateWorldPutInputComponentsPropertiesAuthority;
  "replicated"?: boolean;
  "predicted"?: boolean;
  "default"?: JsonValue;
}
export interface RoutesUpdateWorldPutInputComponents extends JsonObject {
  "name": string;
  "properties": RoutesUpdateWorldPutInputComponentsProperties[];
}
export interface RoutesUpdateWorldPutInputReplication extends JsonObject {
  "tick_rate"?: number;
  "snapshot_rate"?: number;
  "interest_radius"?: number;
  "history_ticks"?: number;
}
export interface RoutesUpdateWorldPutInputPhysics extends JsonObject {
  "enabled"?: boolean;
  "dimensions"?: number;
  "gravity"?: [number, number, number];
  "deterministic"?: boolean;
}
export interface RoutesUpdateWorldPutInput extends JsonObject {
  "name"?: string | null;
  "components"?: RoutesUpdateWorldPutInputComponents[] | null;
  "replication"?: RoutesUpdateWorldPutInputReplication | null;
  "physics"?: RoutesUpdateWorldPutInputPhysics | null;
}
/** Backend response type: api. */
export type RoutesUpdateWorldPutResponse = import("./contracts.types.js").GameResult<import("./types.js").World>;

/** Backend response type: api. */
export type RoutesListEndpointsGetResponse = import("./contracts.types.js").GameResult<import("./types.js").WasmEndpoint[]>;

/** Backend request type: CreateWasmEndpoint. */
export interface RoutesCreateEndpointPostInput extends JsonObject {
  "module_id": string;
  "slug": string;
  "export": string;
  "component": string;
  "reliable"?: boolean;
}
/** Backend response type: api. */
export type RoutesCreateEndpointPostResponse = import("./contracts.types.js").GameResult<import("./types.js").WasmEndpoint>;

/** Backend response type: api. */
export type RoutesDeleteEndpointDeleteResponse = import("./contracts.types.js").GameResult<boolean>;

/** Backend response type: api. */
export type RoutesListRoomsGetResponse = import("./contracts.types.js").GameResult<import("./types.js").Room[]>;

/** Backend request type: CreateRoom. */
export interface RoutesCreateRoomPostInputAccessInviteOnlyPayload extends JsonObject {
  "allowed_users": string[];
}
export type RoutesCreateRoomPostInputAccess = { "mode": "public" } | ({ "mode": "invite_only" } & RoutesCreateRoomPostInputAccessInviteOnlyPayload);
export type RoutesCreateRoomPostInputInstanceKind = "public_city" | "residential" | "commercial" | "venue" | "race" | "mini_game" | "story" | "private_city" | "event";
export interface RoutesCreateRoomPostInputInstancePortal extends JsonObject {
  "room_id": string;
  "at": [number, number, number];
  "radius": number;
}
export interface RoutesCreateRoomPostInputInstance extends JsonObject {
  "key": string;
  "kind": RoutesCreateRoomPostInputInstanceKind;
  "spawn": [number, number, number];
  "portal"?: RoutesCreateRoomPostInputInstancePortal | null;
  "interest_radius"?: number | null;
  "vertical_bounds"?: [number, number] | null;
}
export interface RoutesCreateRoomPostInput extends JsonObject {
  "name": string;
  "capacity"?: number;
  "access"?: RoutesCreateRoomPostInputAccess;
  "instance"?: RoutesCreateRoomPostInputInstance | null;
}
/** Backend response type: api. */
export type RoutesCreateRoomPostResponse = import("./contracts.types.js").GameResult<import("./types.js").Room>;

/** Backend response type: api. */
export type RoutesListWasmGetResponse = import("./contracts.types.js").GameResult<import("./types.js").WasmModuleInfo[]>;

/** Backend request type: UploadWasm. */
export interface RoutesUploadWasmPostInput extends JsonObject {
  "name": string;
  "wasm_base64": string;
  "exports"?: string[];
}
/** Backend response type: api. */
export type RoutesUploadWasmPostResponse = import("./contracts.types.js").GameResult<import("./types.js").WasmModuleInfo>;

/** Backend response type: api. */
export type RoutesDeleteWasmDeleteResponse = import("./contracts.types.js").GameResult<boolean>;

/** Backend response type: Value. */
export type GamesRoutesHistoryGetResponse = import("./contracts.types.js").GameResult<import("./contracts.types.js").GameSessionView[]>;

/** Backend response type: Value. */
export type GamesRoutesLobbyGetResponse = import("./contracts.types.js").GameResult<import("./contracts.types.js").GameLobbyView>;

/** Backend response type: Value. */
export type GamesRoutesJoinLobbyPostResponse = import("./contracts.types.js").GameResult<import("./contracts.types.js").GameLobbyJoined>;

/** Backend response type: Value. */
export type GamesRoutesTicketGetResponse = import("./contracts.types.js").GameResult<import("./contracts.types.js").GameQueueTicket>;

/** Backend response type: Value. */
export type GamesRoutesProgressGetResponse = import("./contracts.types.js").GameResult<import("./contracts.types.js").GameProgress[]>;

/** Backend response type: Value. */
export type GamesRoutesViewGetResponse = import("./contracts.types.js").GameResult<import("./contracts.types.js").GameSessionView>;

/** Backend request type: GameCommand. */
export type GamesRoutesCommandPostInput = import("./contracts.types.js").GameCommandInput;
/** Backend response type: Value. */
export type GamesRoutesCommandPostResponse = import("./contracts.types.js").GameResult<import("./contracts.types.js").GameSessionView>;

/** Backend response type: Value. */
export type GamesRoutesReadyPostResponse = import("./contracts.types.js").GameResult<import("./contracts.types.js").GameSessionView>;

/** Backend response type: Value. */
export type GamesRoutesWorldProgressGetResponse = import("./contracts.types.js").GameResult<import("./contracts.types.js").GameWorldProgress[]>;

/** Backend response type: Value. */
export type GamesRoutesCatalogGetResponse = import("./contracts.types.js").GameResult<import("./contracts.types.js").GameCatalogEntry[]>;

/** Backend response type: Value. */
export type GamesRoutesGameGetResponse = import("./contracts.types.js").GameResult<import("./contracts.types.js").GameCatalogEntry>;

/** Backend request type: EnqueueInput. */
export type GamesRoutesCreateLobbyPostInput = import("./contracts.types.js").GameQueueInput;
/** Backend response type: Value. */
export type GamesRoutesCreateLobbyPostResponse = import("./contracts.types.js").GameResult<import("./contracts.types.js").GameLobbyCreated>;

/** Backend request type: EnqueueInput. */
export type GamesRoutesEnqueuePostInput = import("./contracts.types.js").GameQueueInput;
/** Backend response type: Value. */
export type GamesRoutesEnqueuePostResponse = import("./contracts.types.js").GameResult<import("./contracts.types.js").GameQueueReceipt>;

/** Backend request type: EnqueueMatchmaking. */
export type KheradgahRoutesEnqueuePostInput = import("./contracts.types.js").KheradgahQueueInput;
/** Backend response type: Value. */
export type KheradgahRoutesEnqueuePostResponse = import("./contracts.types.js").GameResult<import("./contracts.types.js").KheradgahTicket>;

/** Backend response type: Value. */
export type KheradgahRoutesCancelDeleteResponse = import("./contracts.types.js").GameResult<import("./contracts.types.js").KheradgahTicket>;

/** Backend response type: Value. */
export type KheradgahRoutesTicketGetResponse = import("./contracts.types.js").GameResult<import("./contracts.types.js").KheradgahTicket>;

/** Backend request type: CreateSession. */
export type GamesRoutesCreateSessionPostInput = import("./contracts.types.js").GameCreateInput;
/** Backend response type: Value. */
export type GamesRoutesCreateSessionPostResponse = import("./contracts.types.js").GameResult<import("./contracts.types.js").GameSessionView>;

/** Backend response type: Value. */
export type KheradgahRoutesConnectionPostResponse = import("./contracts.types.js").GameResult<import("./contracts.types.js").KheradgahConnectionTicket>;

/** Backend response type: Value. */
export type KheradgahRoutesViewGetResponse = import("./contracts.types.js").GameResult<import("./contracts.types.js").KheradgahView>;

/** Backend response type: websocket. */
export type KheradgahRoutesRealtimeGetResponse = import("./contracts.types.js").KheradgahServerFrame;

/** Backend response type: StateProcessHealth. */
export type MainProcessHealthGetResponse = import("./contracts.types.js").StateProcessHealthResponse;

/** Backend response type: raw-response. */
export type AssetBlobsGetInternalBlobGetResponse = ArrayBuffer;
