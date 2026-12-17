import {ServiceApi, type RequestOptions, type QueryParams} from "@faiber/sdk-core";
import type {World, UpdateWorldInput, Room, UpdateRoomInput, StateResponse, WasmEndpoint, WasmModuleInfo, JoinRoomInput, JoinResponse} from "./types.js";

export interface WorldCapabilities {
    durable: boolean;
    private_rooms: boolean;
    games: boolean;
}
export interface ManagedGame {
    titleEn: string;
    titleFa: string;
    summaryEn: string;
    summaryFa: string;
    mode: string;
    minPlayers: number;
    maxPlayers: number;
    rounds: number;
    rulesetRevision: number;
}
export interface WorldDigest extends Pick<World,"name"|"id"|"slug"|"managed"|"updated_at"> {
    room_count: number;
    player_count: number;
    capacity: number;
    open_count: number;
    definition: ManagedGame|null;
}
export interface StateWorldIndex {settings:WorldCapabilities; worlds:WorldDigest[]}

export interface RoomDigest extends Pick<Room,"name"|"id"|"world_id"|"status"|"capacity"|"instance"|"created_at"> {
    visibility:"public"|"invite_only";
    player_count:number;
    editable:boolean;
    revision:string;
}
export interface StateWorldDetail {
    schema_in_use:boolean;
    settings:WorldCapabilities;
    world:World;
    revision:string;
    definition:ManagedGame|null;
    rooms:RoomDigest[];
    modules:WasmModuleInfo[];
    endpoints:WasmEndpoint[];
}
export interface StateRoomDetail {
    settings:WorldCapabilities;
    world:Pick<World,"id"|"name">;
    rooms:{id:string;name:string;visibility:RoomDigest["visibility"];portal_id:string|null}[];
    room:RoomDigest & {
        players?:{id:string;user_id:string;joined_at:string}[];
        saved_players?:number;
        allowed_users?:string[];
        guests?:{user_id:string;expires_at:string}[];
    };
}

export interface GameEntryRules {entryCoins:number;burnPercent:number;enabled:boolean}
export interface GameEntry extends GameEntryRules {
    gameId:string;revision:string;mode:string|null;titleEn:string|null;titleFa:string|null;rulesetRevision:number;
}
export interface GameSessionQuery extends QueryParams {
    page?:number; page_size?:number; game_id?:string; status?:string; settlement_status?:string;
    paid?:boolean; user_id?:string; session_id?:string; from?:string; until?:string;
}
export interface GameSessionDigest {
    id:string;gameId:string;difficulty:string;status:string;paid:boolean;round:number;totalRounds:number;
    score:number;settlementStatus:string;eventCount:number;memberCount:number;createdAt:string;finishedAt:string|null;
}
export interface GamePlayerResult {
    userId:string;score:number;ready:boolean;forfeited:boolean;joinedAt:string;
}
export interface GameSessionDetail extends GameSessionDigest {
    ownerId:string;members:GamePlayerResult[];attempts:number;hints:number;version:number;
    sequence:number;entryCoins:number;burnPercent:number;
}
export interface GameReportSummary {
    sessions:number;active:number;finished:number;paid:number;pendingSettlements:number;
    breakdown:(Pick<GameSessionDigest,"gameId"|"status"|"paid"|"settlementStatus">&{count:number})[];
}
export interface GameReportBucket {start:string;started:number;finished:number;paid:number;cancelled:number}
export interface GameReportPage<T> {items:T[];page:number;pageSize:number;total:number;pages:number}
export interface GameEventQuery extends QueryParams {page?:number;page_size?:number;kind?:string;user_id?:string}
export interface GameEventDigest {id:string;userId:string;sequence:number;kind:string;createdAt:string}

const path=(key:string)=>"/api/v1/"+key;
const id=(value:string)=>encodeURIComponent(value);
const games=path("game-operations/");
const sessions=games+"sessions";
function reviewed<D>(revision:string,options?:RequestOptions<D>,isPrice=false):RequestOptions<D>{
    if(!(isPrice?/^\d{1,10}$/:/^[\da-f]{64}$/i).test(revision))throw new RangeError("Invalid reviewed revision");
    return {...options,headers:{...options?.headers,"If-Match":'"'+revision+'"'}};
}

/** For operators with explicit State grants. All methods return the full Axios response.
 * Review the latest detail before editing or deleting. A stale revision fails with 412.
 */
export class WorldControl extends ServiceApi {
    list(options?:RequestOptions){
        return this.client.get<StateResponse<StateWorldIndex>>(path("world-operations"),undefined,options);
    }
    world(key:string,options?:RequestOptions){
        return this.client.get<StateResponse<StateWorldDetail>>(path("world-operations/")+id(key),undefined,options);
    }
    /** Player identities require state:room:monitor. Private invites also require state:manage. */
    room(key:string,options?:RequestOptions){
        return this.client.get<StateResponse<StateRoomDetail>>(path("room-operations/")+id(key),undefined,options);
    }
    reviseWorld(key:string,revision:string,data:UpdateWorldInput,options?:RequestOptions<UpdateWorldInput>){
        return this.client.put<StateResponse<World>,UpdateWorldInput>(path("worlds/")+id(key),data,reviewed(revision,options));
    }
    reviseRoom(key:string,revision:string,data:UpdateRoomInput,options?:RequestOptions<UpdateRoomInput>){
        return this.client.put<StateResponse<Room>,UpdateRoomInput>(path("rooms/")+id(key),data,reviewed(revision,options));
    }
    /** The world must have no rooms, modules or endpoints. Requires state:world:delete. */
    removeWorld(key:string,revision:string,options?:RequestOptions){
        return this.client.delete<StateResponse<boolean>>(path("worlds/")+id(key),reviewed(revision,options));
    }
    /** Requires state:room:delete. The server checks occupancy and incoming portals. */
    removeRoom(key:string,revision:string,options?:RequestOptions){
        return this.client.delete<StateResponse<boolean>>(path("rooms/")+id(key),reviewed(revision,options));
    }
    joinRoom(key:string,data:JoinRoomInput,options?:RequestOptions<JoinRoomInput>){
        return this.client.post<JoinResponse,JoinRoomInput>(path("rooms/")+id(key)+"/join",data,options);
    }
    leaveRoom(key:string,data:{player_id:string;ticket?:string},options?:RequestOptions<{player_id:string;ticket?:string}>){
        return this.client.post<StateResponse<boolean>,typeof data>(path("rooms/")+id(key)+"/leave",data,options);
    }
    /** Requires state:game_session:report. Totals are all-time. */
    summary(options?:RequestOptions){
        return this.client.get<StateResponse<GameReportSummary>>(games+"summary",undefined,options);
    }
    /** Supply ascending RFC 3339 boundaries. Each bucket excludes its upper boundary. */
    statistics(edges:readonly string[],gameId?:string,options?:RequestOptions){
        return this.client.get<StateResponse<{buckets:GameReportBucket[]}>>(games+"statistics",{edges:edges.join(","),game_id:gameId},options);
    }
    /** Requires state:game_session:list. Filtering by a player additionally requires state:game_session:read. */
    sessions(params?:GameSessionQuery,options?:RequestOptions){
        return this.client.get<StateResponse<GameReportPage<GameSessionDigest>>>(sessions,params,options);
    }
    /** Requires state:game_session:read. Never contains answers or pending move data. */
    session(key:string,options?:RequestOptions){
        return this.client.get<StateResponse<GameSessionDetail>>(sessions+"/"+id(key),undefined,options);
    }
    events(key:string,params?:GameEventQuery,options?:RequestOptions){
        return this.client.get<StateResponse<GameReportPage<GameEventDigest>>>(sessions+"/"+id(key)+"/events",params,options);
    }
    entries(options?:RequestOptions) {
        return this.client.get<StateResponse<GameEntry[]>>(games+"worlds",undefined,options);
    }
    /** Requires state:game_economy:update. Paid invitations or queued players can block repricing with a 409. */
    changeEntry(gameId:string,revision:string,data:GameEntryRules,options?:RequestOptions<GameEntryRules>){
        return this.client.patch<StateResponse<GameEntry>,GameEntryRules>(games+"worlds/"+id(gameId)+"/economy",data,reviewed(revision,options,true));
    }
}
