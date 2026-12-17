import { TaskBoard } from "./board.js";
import {CommunityApi} from "./community.js";
import {TaskIntegrationsApi} from './integrations.js';
import {SpaceRewardsApi} from './space-rewards.js';
import { RewardsApi } from "./campaigns.js";
import { FeedbackApi } from './feedback.js';
import {TaskOfflineOperations} from './offline.js';
import { TaskWorkspaceOperations } from "./workspace.js";
import { TaskCollaborationOperations } from "./collaboration.js";
import { ServiceApi, type Identifier, type RequestOptions } from "@faiber/sdk-core";
import type * as T from "./types.js";

const versionOptions = <TData>(version: number, options?: RequestOptions<TData>): RequestOptions<TData> => ({
  ...options,
  headers: { ...options?.headers, "If-Match": String(version) },
});

/** Typed client for every authenticated route mounted by Faiber Tasks. */
import { TaskOperations } from "./operations.js";
export class TaskApi extends ServiceApi {
  readonly board = new TaskBoard(this.client);
  readonly community = new CommunityApi(this.client);
  readonly integrations=new TaskIntegrationsApi(this.client);
  readonly spaceRewards = new SpaceRewardsApi(this.client);
  readonly rewards = new RewardsApi(this.client);
  readonly offline = new TaskOfflineOperations(this.client);
  readonly feedback = new FeedbackApi(this.client);
  readonly collaboration = new TaskCollaborationOperations(this.client);
  readonly workspaceAssistant = new TaskWorkspaceOperations(this.client);
    readonly operations = new TaskOperations(this.client);
  /** Read authorized project checklist snapshots atomically; requires access:use and work_item.read. */
  projectChecklists(id: Identifier, options?: RequestOptions) { return this.client.get<T.TaskListResponse<T.ChecklistSnapshot>>(`/api/v1/projects/${encodeURIComponent(id)}/checklists`, undefined, options); }
  /** Read a checklist and task version in one snapshot; 403/404 for inaccessible tasks. */
  checklist(id: Identifier, options?: RequestOptions) { return this.client.get<T.TaskResponse<T.ChecklistSnapshot>>(`/api/v1/work-items/${encodeURIComponent(id)}/checklist`, undefined, options); }
  /** Replace up to 200 unique UUID steps; requires work_item.update and task If-Match version. 409 on concurrent changes. */
  replaceChecklist(id: Identifier, version: number, data: T.ChecklistInput, options?: RequestOptions<T.ChecklistInput>) { return this.client.put<T.TaskResponse<T.ChecklistResult>, T.ChecklistInput>(`/api/v1/work-items/${encodeURIComponent(id)}/checklist`, data, versionOptions(version, options)); }
  /** List active project grants; requires access:use and project.read. */
  projectMembers(id: Identifier, options?: RequestOptions) { return this.client.get<T.TaskListResponse<T.ProjectMember>>(`/api/v1/projects/${encodeURIComponent(id)}/members`, undefined, options); }
  /** Revoke a project grant with project.members.manage; owner and personal-project removal are forbidden. */
  removeProjectMember(id: Identifier, userId: Identifier, options?: RequestOptions) { return this.client.delete<T.TaskResponse<T.RemovalResult>>(`/api/v1/projects/${encodeURIComponent(id)}/members/${encodeURIComponent(userId)}`, options); }
  /** Read only the authenticated user's reminder on an accessible task; null means never configured. */
  reminder(id: Identifier, options?: RequestOptions) { return this.client.get<T.TaskResponse<T.Reminder|null>>(`/api/v1/work-items/${encodeURIComponent(id)}/reminder`, undefined, options); }
  /** Save a personal reminder with work_item.read and reminder.save_own. Use version 0 for first creation, then the returned version; 409 indicates conflict. */
  saveReminder(id: Identifier, version: number, data: T.ReminderInput, options?: RequestOptions<T.ReminderInput>) { return this.client.put<T.TaskResponse<T.Reminder>,T.ReminderInput>(`/api/v1/work-items/${encodeURIComponent(id)}/reminder`, data, versionOptions(version, options)); }
  /** Cancel future deliveries with work_item.read, reminder.delete_own and the reminder's If-Match version. Previously queued notifications remain in Messenger. */
  removeReminder(id: Identifier, version: number, options?: RequestOptions) { return this.client.delete<T.TaskResponse<T.RemovalResult>>(`/api/v1/work-items/${encodeURIComponent(id)}/reminder`, versionOptions(version, options)); }

  /** Gets sandbox-local active plans and expiry dates for up to 100 comma-separated user IDs.
   * Requires a verified sandbox admin role and task:access:use. Preserves the full Axios response.
   * @param query User IDs to resolve; unknown accounts are omitted.
   * @param options Cancellation, timeout, headers and other Axios options.
   * @throws AxiosError on invalid IDs, forbidden access or an unavailable service.
   */
  adminUserPlans(query:T.AdminUserPlansQuery,options?:RequestOptions){
    return this.client.get<T.TaskResponse<T.AdminUserPlansData>>('/api/v1/plans/admin/users',query,options);
  }
  /** Gets confirmed purchases and daily income in toman, grouped by Tehran date.
   * Requires a verified sandbox admin role and task:access:use; only 2Done exposes this report.
   * @param query Inclusive YYYY-MM-DD range of at most 366 days, optional paid-plan filter and page.
   * @param options Cancellation, timeout, headers and other Axios options.
   * @returns Full Axios response with totals, zero-filled daily points and 20 purchases per page.
   * @throws AxiosError on invalid dates or plans, forbidden access or an unavailable service.
   */
  incomeReport(query:T.IncomeReportQuery,options?:RequestOptions){
    return this.client.get<T.TaskResponse<T.IncomeReportData>>('/api/v1/plans/admin/income',query,options);
  }
  /** Gets the active sandbox workspace; requires the configured global Task permission and scoped access. */
  workspace(options?: RequestOptions) {
    return this.client.get<T.TaskResponse<T.WorkspaceSummary>>("/api/v1/workspace", undefined, options);
  }

  /** Resolves effective Task-owned capabilities for a workspace/team/project/work-item scope. */
  effectiveAccess(query?: T.EffectiveAccessQuery, options?: RequestOptions) {
    return this.client.get<T.TaskResponse<T.EffectiveAccess>>("/api/v1/access/effective", query, options);
  }

  /** Lists only projects visible to the authenticated actor. */
  listProjects(query?: T.ProjectQuery, options?: RequestOptions) {
    return this.client.get<T.TaskListResponse<T.Project>>("/api/v1/projects", query, options);
  }

  /** Creates a project after global and workspace/team-scope authorization. */
  createProject(data: T.CreateProjectInput, options?: RequestOptions<T.CreateProjectInput>) {
    return this.client.post<T.TaskResponse<T.Project>, T.CreateProjectInput>("/api/v1/projects", data, options);
  }

  /** Creates or returns the authenticated user's private Task project. */
  ensurePersonalProject(options?: RequestOptions) {
    return this.client.post<T.TaskResponse<T.Project>>("/api/v1/projects/personal", undefined, options);
  }

  /** Creates a general shared project with a project-scoped owner grant. */
  createSharedProject(data: T.CreateSharedProjectInput, options?: RequestOptions<T.CreateSharedProjectInput>) {
    return this.client.post<T.TaskResponse<T.Project>, T.CreateSharedProjectInput>("/api/v1/projects/shared", data, options);
  }

  /** Gets one authorized project and preserves its ETag in the complete Axios response. */
  getProject(id: Identifier, options?: RequestOptions) {
    return this.client.get<T.TaskResponse<T.Project>>(`/api/v1/projects/${encodeURIComponent(id)}`, undefined, options);
  }

  /** Updates one project using the current optimistic version as `If-Match`. */
  updateProject(id: Identifier, version: number, data: T.UpdateProjectInput, options?: RequestOptions<T.UpdateProjectInput>) {
    return this.client.patch<T.TaskResponse<T.Project>, T.UpdateProjectInput>(
      `/api/v1/projects/${encodeURIComponent(id)}`,
      data,
      versionOptions(version, options),
    );
  }

  /** Grants a Task access profile; requires the local `project.members.manage` capability. */
  grantProjectAccess(id: Identifier, data: T.GrantProjectAccessInput, options?: RequestOptions<T.GrantProjectAccessInput>) {
    return this.client.post<T.TaskResponse<T.GrantProjectAccessResult>, T.GrantProjectAccessInput>(
      `/api/v1/projects/${encodeURIComponent(id)}/grants`,
      data,
      options,
    );
  }

  /** Lists only work items visible through Task-owned scope grants. */
  listWorkItems(query?: T.WorkItemQuery, options?: RequestOptions) {
    return this.client.get<T.TaskListResponse<T.WorkItem>>("/api/v1/work-items", query, options);
  }

  /** Creates an idempotent work item; retries must reuse `idempotencyKey`. */
  createWorkItem(data: T.CreateWorkItemInput, idempotencyKey: string, options?: RequestOptions<T.CreateWorkItemInput>) {
    return this.client.post<T.TaskResponse<T.WorkItem>, T.CreateWorkItemInput>("/api/v1/work-items", data, {
      ...options,
      headers: { ...options?.headers, "Idempotency-Key": idempotencyKey },
    });
  }

  /** Gets one authorized work item and preserves its ETag. */
  getWorkItem(id: Identifier, options?: RequestOptions) {
    return this.client.get<T.TaskResponse<T.WorkItem>>(`/api/v1/work-items/${encodeURIComponent(id)}`, undefined, options);
  }

  /** Updates one work item using the current optimistic version as `If-Match`. */
  updateWorkItem(id: Identifier, version: number, data: T.UpdateWorkItemInput, options?: RequestOptions<T.UpdateWorkItemInput>) {
    return this.client.patch<T.TaskResponse<T.WorkItem>, T.UpdateWorkItemInput>(
      `/api/v1/work-items/${encodeURIComponent(id)}`,
      data,
      versionOptions(version, options),
    );
  }

  /** Applies a policy-checked workflow transition with optimistic concurrency. */
  transitionWorkItem(id: Identifier, version: number, data: T.TransitionWorkItemInput, options?: RequestOptions<T.TransitionWorkItemInput>) {
    return this.client.post<T.TaskResponse<T.WorkItem>, T.TransitionWorkItemInput>(
      `/api/v1/work-items/${encodeURIComponent(id)}/transition`,
      data,
      versionOptions(version, options),
    );
  }

  /** Adds a typed comment to an authorized work item. */
  createComment(workItemId: Identifier, data: T.CreateCommentInput, options?: RequestOptions<T.CreateCommentInput>) {
    return this.client.post<T.TaskResponse<T.Comment>, T.CreateCommentInput>(
      `/api/v1/work-items/${encodeURIComponent(workItemId)}/comments`,
      data,
      options,
    );
  }

  /**
   * Replace the body of a comment authored by the authenticated user. Requires
   * task:access:use and comment.update_own. Pass the comment's current version.
   * Attached files are kept. Returns the updated comment and ETag, or 409 on conflict.
   * Request options support cancellation and other Axios settings.
   */
  updateComment(workItemId: Identifier, commentId: Identifier, version: number, data: T.UpdateCommentInput, options?: RequestOptions<T.UpdateCommentInput>) {
    return this.client.patch<T.TaskResponse<T.Comment>, T.UpdateCommentInput>(
      `/api/v1/work-items/${encodeURIComponent(workItemId)}/comments/${encodeURIComponent(commentId)}`,
      data,
      versionOptions(version, options),
    );
  }

  /**
   * Delete an owned comment and remove its attachments from chat. Requires
   * task:access:use, comment.delete_own, and the comment's current version.
   * Returns the Axios response with HTTP 204, or 409 if the active comment changed.
   * Request options support cancellation and other Axios settings.
   */
  deleteComment(workItemId: Identifier, commentId: Identifier, version: number, options?: RequestOptions) {
    return this.client.delete<void>(
      `/api/v1/work-items/${encodeURIComponent(workItemId)}/comments/${encodeURIComponent(commentId)}`,
      versionOptions(version, options),
    );
  }

  /** Creates a sprint in an authorized team/project scope. */
  createSprint(data: T.CreateSprintInput, options?: RequestOptions<T.CreateSprintInput>) {
    return this.client.post<T.TaskResponse<T.Sprint>, T.CreateSprintInput>("/api/v1/sprints", data, options);
  }

  /** Starts an authorized sprint and returns the new ETag/version. */
  startSprint(id: Identifier, options?: RequestOptions) {
    return this.client.post<T.TaskResponse<T.Sprint>>(`/api/v1/sprints/${encodeURIComponent(id)}/start`, undefined, options);
  }

  /** Completes an authorized sprint and returns the new ETag/version. */
  completeSprint(id: Identifier, options?: RequestOptions) {
    return this.client.post<T.TaskResponse<T.Sprint>>(`/api/v1/sprints/${encodeURIComponent(id)}/complete`, undefined, options);
  }

  /** Gets scoped delivery totals for one project. */
  reportSummary(projectId: string, options?: RequestOptions) {
    return this.client.get<T.TaskResponse<T.ReportSummary>>("/api/v1/reports/summary", { project_id: projectId }, options);
  }

  /** Creates an agent-authored proposal without applying its mutation. */
  createAgentProposal(data: T.AgentProposalInput, options?: RequestOptions<T.AgentProposalInput>) {
    return this.client.post<T.TaskResponse<T.AgentProposal>, T.AgentProposalInput>("/api/v1/agent-proposals", data, options);
  }

  /** Marks a pending agent proposal approved after a distinct actor with `agent.approve` reviews it. The stored payload is not executed. */
  approveAgentProposal(id: Identifier, options?: RequestOptions) {
    return this.client.post<T.TaskResponse<T.ApprovedAgentProposal>>(
      `/api/v1/agent-proposals/${encodeURIComponent(id)}/approve`,
      undefined,
      options,
    );
  }

  /** Opens the authenticated Task invalidation SSE stream. */
  openEvents(options?: RequestOptions) {
    return this.client.request<T.TaskEventStreamBody>({
      ...options,
      method: "GET",
      url: "/api/v1/events",
      responseType: "stream",
      adapter: options?.adapter ?? "fetch",
    });
  }
}

export * from "./types.js";
export * from "./wire.types.js";
export * from "./collaboration.js";
export * from "@faiber/sdk-core";
export * from "./operations.js";
export * from "./operations.types.js";

export * from "./workspace.js";
export * from './offline.js';

export * from "./feedback.js";

export * from "./campaigns.js";

export * from './space-rewards.js';

export * from './integrations.js';

export * from "./bridge-contracts.js";

export * from "./community.js";

export * from "./marketplace.js";

export * from "./board.js";
