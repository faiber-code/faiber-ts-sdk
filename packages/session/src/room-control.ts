import {ServiceApi, type ApiEnvelope, type Identifier, type QueryParams, type RequestOptions} from "@faiber/sdk-core";
import type {RoomRoomsIndexGetResponseDataRooms} from "./operations.types.js";

export type RoomStage = "scheduled" | "live" | "ended" | "replay";
/** ISO calendar boundaries of the previous and current periods, in order. */
export interface AttendanceQuery {
    edges: readonly string[];
}
export interface AttendanceInterval {
    from: string;
    before: string;
    rooms: number;
    finished: number;
    /** Distinct profiles in this interval. Do not sum across intervals. */
    people: number;
    /** Total connected time after merging a person's simultaneous connections. */
    seconds: number;
    gaps: number;
}
export interface RoomActivity {
    captured_at: string;
    room: {id:string;name:string} | null;
    live: {rooms:number;capacity:number;people:number;connections:number};
    previous: AttendanceInterval;
    current: AttendanceInterval;
    buckets: AttendanceInterval[];
}
function boundaries(query: AttendanceQuery) {
    const {edges}=query;
    if(!Array.isArray(edges) || edges.length<3 || edges.length>65 || edges.length%2===0) {
        throw new RangeError("Provide two consecutive periods with an equal number of intervals");
    }
    const stamps=Array.from(edges,(edge:unknown)=>{
        if(typeof edge !== "string" || !/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.\d{1,3})?(?:Z|[+-]\d\d:\d\d)$/.test(edge))throw new RangeError("Expected RFC3339 timestamps");
        return Date.parse(edge);
    });
    if(stamps.some((at,i)=>!Number.isFinite(at)||at<0||at>=253402300800000||i>0&&(at-stamps[i-1]!<900000 || at-stamps[i-1]!>2851200000))
        || stamps[stamps.length-1]!-stamps[0]!>69120000000)throw new RangeError("Invalid attendance intervals");
    return {edges:edges.join(",")};
}
export interface RoomMonitorQuery extends QueryParams {
    stage?: RoomStage | "all";
    page_number?: number;
    page_size?: number;
    search?: string;
    starts_from?: string;
    starts_before?: string;
    custom_only?: boolean;
}
export interface RoomParticipantsQuery extends QueryParams {
    participant_page?: number;
    participant_size?: number;
    participant_search?: string;
}
export interface MonitoredRoom extends RoomRoomsIndexGetResponseDataRooms {
    stage: RoomStage;
    revision: string;
    standalone: boolean;
    plannable: boolean;
    started_at: string | null;
    scheduled_ends_at: string | null;
    updated_at: string | null;
    lms_classroom_session_id: string | null;
    drm_mixed_media_id: string | null;
    drm_manifest_version: number | null;
    present: number;
    registered: number;
    can_end: boolean;
    can_moderate: boolean;
    can_monitor: boolean;
}
export interface MonitoredParticipant {
    profile_id: string;
    name: string | null;
    present: boolean;
    muted_until: string | null;
    self: boolean;
}
export interface RoomMonitorPage {
    rooms: MonitoredRoom[];
    total: number;
    counts: Record<RoomStage | "all", number>;
    page_number: number;
    page_size: number;
    scoped: true;
    classrooms_unavailable?: boolean;
}
export interface RoomMonitorDetail {
    room: MonitoredRoom & {participants?: MonitoredParticipant[]; participant_count?: number};
    scoped: true;
    classrooms_unavailable: boolean;
}
export interface RoomPlanInput {
    request_id: string;
    name: string;
    capacity: number;
    /** RFC 3339 including the offset. */
    starts_at: string;
}
export type CreateRoomPlan = RoomPlanInput & {users?: string[]} & (
    {duration_seconds: number; drm_mixed_media_id?: never; manifest_version?: never} |
    {drm_mixed_media_id: string; manifest_version: number; duration_seconds?: never}
);
export interface ChangeRoomPlan extends RoomPlanInput {add_users?: string[]; remove_users?: string[]}
export type RoomPlanReceipt = ApiEnvelope<{id: string}>;

function reviewed<D>(revision: string, options?: RequestOptions<D>): RequestOptions<D> {
    if (!/^[0-9]{1,10}$/.test(revision)) throw new RangeError("A room revision is required");
    return {...options, headers: {...options?.headers, "If-Match": '"'+revision+'"'}};
}
const path = (id: Identifier) => "/api/v1/rooms/"+encodeURIComponent(id)+"/operations";

/** Read-only monitoring is independent of participant entry, media tokens and admission.
 * Requires room:read, room:read_all or room:read_own. Standalone and LMS ownership
 * are evaluated by the service. Missing classroom verification is explicitly reported.
 */
export interface ClassroomReadiness {
    configured:boolean;
    providerVerified:boolean;
    reason:"missing_credentials"|"credential_verified"|"verification_unavailable";
    checkedAt:string;
}
export class RoomControl extends ServiceApi {
    /** Aggregated project attendance. Requires room:read_analytics, no roster. */
    activity(query: AttendanceQuery, options?: RequestOptions) {
        return this.client.get<ApiEnvelope<RoomActivity>>("/api/v1/rooms/analytics/activity",boundaries(query),options);
    }
    /** Requires room:read_analytics and full room:read or room:read_all. */
    roomActivity(id: string, query: AttendanceQuery, options?: RequestOptions) {
        if(typeof id!=="string"||!/^([a-f0-9]{8})-([a-f0-9]{4}-){3}[a-f0-9]{12}$/i.test(id)||/^0[-0]+$/.test(id))throw new RangeError("Room UUID required");
        return this.client.get<ApiEnvelope<RoomActivity>>("/api/v1/rooms/"+id+"/analytics/activity",boundaries(query),options);
    }

    /** Requires session:config:read. Performs a signed list check without joining or starting a room. */
    inspectConnection(options?:RequestOptions) {
        return this.client.post<ApiEnvelope<ClassroomReadiness>>("/api/v1/config/livekit/setup-check",undefined,options);
    }
    list(params?: RoomMonitorQuery, options?: RequestOptions) {
        return this.client.get<ApiEnvelope<RoomMonitorPage>>("/api/v1/rooms/operations",params,options);
    }
    /** Participants require room:monitor or room:monitor_own in addition to room read. */
    detail(id: Identifier, params?: RoomParticipantsQuery, options?: RequestOptions) {
        return this.client.get<ApiEnvelope<RoomMonitorDetail>>(path(id),params,options);
    }
    /** Use one request_id per intent. Retry with exactly the same payload. Protected media also requires DRM composition read. */
    schedule(data: CreateRoomPlan, options?: RequestOptions<CreateRoomPlan>) {
        return this.client.post<RoomPlanReceipt,CreateRoomPlan>("/api/v1/rooms/operations",data,options);
    }
    /** Changes are conditional on the inspected revision. Only a future, unstarted custom room can be edited. */
    revise(id: Identifier, revision: string, data: ChangeRoomPlan, options?: RequestOptions<ChangeRoomPlan>) {
        return this.client.patch<RoomPlanReceipt,ChangeRoomPlan>(path(id),data,reviewed(revision,options));
    }
    /** Reuse the same request ID on a retry after an interrupted response. */
    remove(id: Identifier, revision: string, requestId: string, options?: RequestOptions) {
        return this.client.request<RoomPlanReceipt>({...reviewed(revision,options),method:"DELETE",url:path(id),params:{request_id:requestId}});
    }
    /** Requires room:moderate or room:moderate_own. Room update never implies moderation. */
    mute(room: Identifier, profile: Identifier, muted: boolean, options?: RequestOptions<{muted:boolean}>) {
        return this.client.put<ApiEnvelope<{profile_id:string;muted_until:string|null}>,{muted:boolean}>(
          "/api/v1/rooms/"+encodeURIComponent(room)+"/participants/"+encodeURIComponent(profile)+"/mute",{muted},options
        );
    }
}
