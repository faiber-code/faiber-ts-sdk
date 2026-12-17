import { ServiceApi, type RequestOptions } from "@faiber/sdk-core";
import type { LearningResponse } from "./activity.js";

export type RegisterMark = "present" | "late" | "absent" | "excused";
export type RegisterStatus = RegisterMark | "unmarked";
export interface RegisterFilter {
    page?: number;
    size?: number;
    status?: RegisterStatus;
}
export interface RegisterRow {
    user_id: string;
    first_name?: string | Record<string,string> | null;
    last_name?: string | Record<string,string> | null;
    status: RegisterStatus;
    source: "manual" | "session" | "playback" | "legacy" | null;
    online: boolean;
    attended_seconds: number | null;
    absence_reason: string | null;
}
export interface ClassroomRegister {
    id: string;
    classroom_id: string;
    classroom_name: string;
    name: string | null;
    starts_at: string | null;
    ends_at: string | null;
    state: "open" | "scheduled" | "cancelled" | "closed";
    revision: string;
    total: number;
    summary: Record<RegisterStatus | "total",number>;
    items: RegisterRow[];
    can_mark: boolean;
    economy_enabled: boolean;
}
export interface RegisterChange {
    user_id: string;
    status: RegisterMark;
    online: boolean;
    absence_reason?: string | null;
}
export interface RegisterBatch {
    request_id: string;
    confirm_economy?: boolean;
    items: RegisterChange[];
}
export interface RegisterConfirmation {
    session_id: string;
    changed: number;
    replayed: boolean;
}
const uuid = (id:string) => /^[\da-f]{8}(-[\da-f]{4}){3}-[\da-f]{12}$/i.test(id);
function path(sessionId:string) {
    if (!uuid(sessionId)) throw new TypeError("Invalid classroom session identifier");
    return "/api/v1/classrooms/sessions/"+sessionId+"/register";
}
export class ClassroomRegisters extends ServiceApi {
    /** All pages share a revision. The summary describes the complete session. */
    get(sessionId:string, {page,size,status}:RegisterFilter = {}, options?:RequestOptions) {
        return this.client.get<LearningResponse<ClassroomRegister>>(path(sessionId), {page,size,status}, options);
    }
    /** A retry must reuse the revision, request ID and exact reviewed changes. */
    save(sessionId:string, revision:string, batch:RegisterBatch, options?:RequestOptions<RegisterBatch>) {
        if (!/^[\da-f]{64}$/.test(revision) || !uuid(batch.request_id)) throw new TypeError("Invalid register revision or request ID");
        if (!batch.items.length || batch.items.length>100 || new Set(batch.items.map(c=>c.user_id.toLowerCase())).size!==batch.items.length)
            throw new RangeError("Choose 1 to 100 distinct learners");
        const items=batch.items.map(({user_id,status,online,absence_reason})=>{
            if (!uuid(user_id) || !["present","late","absent","excused"].includes(status) || typeof online!=="boolean")
                throw new TypeError("Invalid attendance mark");
            return {user_id,status,online,...(absence_reason===undefined?{}:{absence_reason})};
        });
        return this.client.patch<LearningResponse<RegisterConfirmation>,RegisterBatch>(path(sessionId),
            {request_id:batch.request_id,...(batch.confirm_economy===undefined?{}:{confirm_economy:batch.confirm_economy}),items},
            {...options,headers:{...options?.headers,"If-Match":'"'+revision+'"'}});
    }
}
