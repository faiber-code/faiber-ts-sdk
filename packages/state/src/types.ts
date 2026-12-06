import type { JsonObject, JsonValue } from "@faiber/sdk-core";
export type PropertyType = "boolean"|"integer"|"number"|"string"|"vec2"|"vec3"|"quaternion"|"json";
export type PropertyAuthority = "server"|"owner"|"shared";
export interface StateProperty { name:string; kind:PropertyType; authority:PropertyAuthority; replicated:boolean; predicted:boolean; default:JsonValue }
export interface StatePropertyInput { name:string; kind:PropertyType; authority?:PropertyAuthority; replicated?:boolean; predicted?:boolean; default?:JsonValue }
export interface ComponentSchema { name:string; properties:StateProperty[] }
export interface ComponentSchemaInput { name:string; properties:StatePropertyInput[] }
export interface ReplicationConfig { tick_rate:number; snapshot_rate:number; interest_radius:number; history_ticks:number }
export interface PhysicsConfig { enabled:boolean; dimensions:number; gravity:[number,number,number]; deterministic:boolean }
export interface World { id:string; organization_id:string; name:string; slug:string; managed:boolean; components:ComponentSchema[]; replication:ReplicationConfig; physics:PhysicsConfig; created_at:string; updated_at:string }
export interface CreateWorldInput { name:string; slug:string; components?:ComponentSchemaInput[]; replication?:Partial<ReplicationConfig>; physics?:Partial<PhysicsConfig> }
export interface UpdateWorldInput { name?:string|null; components?:ComponentSchemaInput[]|null; replication?:Partial<ReplicationConfig>|null; physics?:Partial<PhysicsConfig>|null }
export type RoomStatus = "waiting"|"running"|"paused"|"closed";
export type RoomVisibility = "public" | "invite_only";
export type RoomAccess = { mode: "public" } | { mode: "invite_only"; allowed_users: string[] };
export type InstanceKind = "public_city" | "residential" | "commercial" | "venue" | "race" | "mini_game" | "story" | "private_city" | "event";
export interface InstancePortal { room_id: string; at: [number, number, number]; radius: number }
export interface InstanceConfig {
  key: string;
  kind: InstanceKind;
  spawn: [number, number, number];
  portal?: InstancePortal | null;
  interest_radius?: number | null;
  vertical_bounds?: [number, number] | null;
}
export interface Player { id:string; user_id:string; joined_at:string; last_input:number }
export interface Entity { id:string; owner_id:string|null; components:Record<string,JsonObject>; revision:number }
export interface Room { id:string; world_id:string; organization_id:string; name:string; capacity:number; visibility?:RoomVisibility; instance?:InstanceConfig; status:RoomStatus; tick:number; players:Record<string,Player>; entities:Record<string,Entity>; created_at:string }
export interface CreateRoomInput { name:string; capacity?:number; access?:RoomAccess; instance?:InstanceConfig }
export interface JoinTicket { room_id:string; player_id:string; ticket:string; websocket_url:string; udp_address:string; expires_at:string; instance?:InstanceConfig; position?:[number,number,number]; resumed?:boolean }
export type Delivery = "reliable"|"unreliable"|"acked";
export interface InputFrame { room_id:string; player_id:string; ticket?:string|null; sequence:number; delivery?:Delivery|null; values:JsonObject }
export interface StatePatch { room_id:string; tick:number; sequence:number; entity_id:string; component:string; values:JsonObject; reliable:boolean }
export type ServerEvent = {type:"snapshot";room:Room}|{type:"patch";patch:StatePatch}|{type:"player_joined";room_id:string;player:Player}|{type:"player_left";room_id:string;player_id:string}|{type:"ack";sequence:number;tick:number}|{type:"pong";tick:number}|{type:"error";code:string;message:string};
export type ClientEvent = {type:"input";frame:InputFrame}|{type:"ack";sequence:number}|{type:"ping"};
export interface WasmModuleInfo { id:string; world_id:string; name:string; sha256:string; exports:string[]; created_at:string }
export interface UploadWasmInput { name:string; wasm_base64:string; exports?:string[] }
export interface WasmEndpoint { id:string; world_id:string; module_id:string; slug:string; export:string; component:string; reliable:boolean }
export interface CreateWasmEndpointInput { module_id:string; slug:string; export:string; component:string; reliable?:boolean }
export interface InvokeWasmInput { player_id:string; entity_id:string; inputs?:number[] }
export interface StateResponse<T> { data:T }
export type WorldListResponse=StateResponse<World[]>; export type WorldResponse=StateResponse<World>; export type RoomListResponse=StateResponse<Room[]>; export type RoomResponse=StateResponse<Room>; export type JoinResponse=StateResponse<JoinTicket>; export type StatePatchResponse=StateResponse<StatePatch>;
/** Static process advertisement; does not check persistence, matches, gateways or realtime readiness. */
export type StateHealthData = import("./contracts.types.js").StateProcessHealthResponse["data"];
export type StateHealthResponse = import("./contracts.types.js").StateProcessHealthResponse;
export interface JoinRoomInput { user_id: string; resume?: boolean }
export interface LeaveRoomInput { player_id: string; ticket?: string }
export type LeaveRoomResponse = StateResponse<boolean>;
export interface UpdateRoomInput { name?: string | null; capacity?: number | null; status?: RoomStatus | null }
export type StateBooleanResponse = StateResponse<boolean>;
export type WasmModuleListResponse = StateResponse<WasmModuleInfo[]>;
export type WasmModuleResponse = StateResponse<WasmModuleInfo>;
export type WasmEndpointListResponse = StateResponse<WasmEndpoint[]>;
export type WasmEndpointResponse = StateResponse<WasmEndpoint>;
/** JSON values are intentionally schema-authored: property defaults, component values and input maps have no fixed Rust DTO. */
export type StateDynamicValue = JsonValue;
