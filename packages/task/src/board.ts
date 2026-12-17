import { ServiceApi, type Identifier, type RequestOptions } from "@faiber/sdk-core";
import type { CreateProjectInput, Project, GrantProjectAccessInput, GrantProjectAccessResult, RemovalResult, CommentPage, TaskResponse, WorkItem } from "./types.js";
import type { WorkItemActivity } from "./wire.types.js";
import type { StageCategory } from "./collaboration.js";

export type TaskPriority = "low" | "medium" | "high" | "urgent";
export type TaskFocus = "all" | "open" | "late" | "next" | "unplanned";
export type TaskBasis = "created" | "completed" | "due";
export type TaskSort = "due" | "rank" | "priority" | "recent";
export type TaskWindow =
  | {basis: TaskBasis; from: string; before: string}
  | {basis?: never; from?: never; before?: never};
export type TaskSearch = TaskWindow & {
  project_id?: string;
  parent_id?: string;
  mine?: boolean;
  q?: string;
  focus?: TaskFocus;
  priority?: TaskPriority;
  sort?: TaskSort;
  size?: number;
} & (
  | {board: true; page?: 1; lane?: never}
  | {board?: false; page?: number; lane?: string}
);

export interface TaskPreview extends Pick<WorkItem,
   "id" | "project_id" | "key" | "title" | "item_type" | "status" | "stage_id" |
   "priority" | "owner_id" | "start_at" | "due_at" | "completed_at" | "created_at" | "updated_at" | "version"> {
  category: StageCategory;
  late: boolean;
  steps: number;
  checked: number;
}
export interface TaskResults {
  project_id: string | null;
  mine: boolean;
  board: boolean;
  page: number;
  size: number;
  as_of: string;
  counts: Record<TaskFocus, number>;
  total: number;
  lanes: {lane: string; total: number}[];
  items: TaskPreview[];
}
export interface TaskStatistics {
  project_id: string;
  mine: boolean;
  intervals: number;
  can_list: boolean;
  buckets: {bucket: number; basis: TaskBasis; total: number}[];
}

export interface TaskProjectOptions {
 project_id: string;
 profiles: {key:string; name: Record<string,string>; actions:string[]}[];
 members: {user_id:string; profile_key:string; name:Record<string,string>; expires_at:string|null; may_assign:boolean; revision:string|null}[];
}
const projectPath=(id:Identifier)=>"/api/v1/projects/"+encodeURIComponent(id);
const membershipVersion=(v:string)=>{
 if(!/^(?:new|[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}:[1-9][0-9]*)$/i.test(v))throw Error("Invalid membership revision");
 return '"'+v+'"';
};
const itemPath = (id: Identifier) => "/api/v1/work-items/" + encodeURIComponent(id);

/** Requires task:access:use. Each operation is additionally scoped inside Tasks. */
export class TaskBoard extends ServiceApi {
  /** Send a UUID once per project creation. Repeat the identical request after an uncertain result. */
  createProject(data:CreateProjectInput,requestId:string,options?:RequestOptions<CreateProjectInput>){
    return this.client.post<TaskResponse<Project>,CreateProjectInput>("/api/v1/projects",data,{...options,headers:{...options?.headers,"Idempotency-Key":requestId}});
  }
  /** Direct project grants and assignable permission sets. Requires project.read and project.members.manage. */
  accessOptions(id:Identifier,options?:RequestOptions) {
    return this.client.get<TaskResponse<TaskProjectOptions>>(projectPath(id)+"/access-options",undefined,options);
  }
  /** Replace one reviewed grant, or pass "new" for first assignment. Conflicts return HTTP 409. */
  assignMember(id:Identifier,revision:string,data:GrantProjectAccessInput,options?:RequestOptions<GrantProjectAccessInput>){
    return this.client.post<TaskResponse<GrantProjectAccessResult>,GrantProjectAccessInput>(projectPath(id)+"/grants",data,{...options,headers:{...options?.headers,"If-Match":membershipVersion(revision)}});
  }
  /** Remove a reviewed direct grant. Inherited access is unaffected. */
  removeMember(id:Identifier,user:Identifier,revision:string,options?:RequestOptions){
    if(revision==="new")throw Error("A current membership revision is required");
    return this.client.delete<TaskResponse<RemovalResult>>(projectPath(id)+"/members/"+encodeURIComponent(user),{...options,headers:{...options?.headers,"If-Match":membershipVersion(revision)}});
  }
  /** Return visible tasks, counts before focus and lane counts after focus from one snapshot.
   * For a single project, lane is a stage key. Across projects it is a stage category.
   * A board includes 1–10 previews per lane. A list includes up to 100 rows per page.
   * Time windows are half open. Search terms stay in the request body.
   */
  search(input: TaskSearch = {}, options?: RequestOptions<TaskSearch>) {
    return this.client.post<TaskResponse<TaskResults>, TaskSearch>("/api/v1/work-board/search", input, options);
  }
  /** Report permission is distinct from task visibility. Use 2–101 increasing RFC3339 timestamps.
   * Omitted buckets are zero. Only offer drill-down when can_list is true.
   */
  statistics(project: Identifier, edges: readonly string[], mine = false, options?: RequestOptions) {
    return this.client.get<TaskResponse<TaskStatistics>>(
      "/api/v1/work-board/" + encodeURIComponent(project) + "/statistics",
      {edges: edges.join(","), mine}, options,
    );
  }
  /** Return up to 50 authorized changes, newest first. */
  activity(id: Identifier, offset = 0, options?: RequestOptions) {
    return this.client.get<TaskResponse<WorkItemActivity[]>>(itemPath(id) + "/activity", {offset}, options);
  }
  /** Read an authorized discussion page, starting with the newest. Pass next_cursor as before. */
  comments(id: Identifier, before?: string, options?: RequestOptions) {
    return this.client.get<TaskResponse<CommentPage>>(itemPath(id) + "/comments/page", before ? {before} : undefined, options);
  }
  /** Delete as the task reporter with work_item.delete. HTTP 204, or 409 if changed or still a parent. */
  remove(id: Identifier, version: number, options?: RequestOptions) {
    return this.client.delete<void>(itemPath(id), {...options, headers: {...options?.headers, "If-Match": String(version)}});
  }
}
