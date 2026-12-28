import {CrmAutomationMonitor} from "./monitor.js";
import {CrmAcquisition} from "./acquisition.js";
import {CrmActivityJournal} from "./journal.js";
import {CrmPipelineDesign} from "./design.js";
import {CrmTeamManagement} from "./teams.js";
import { ServiceApi, type Identifier, type RequestOptions } from "@faiber/sdk-core";
import { CrmOperations } from "./operations.js";
import {CustomerDirectoryApi,type CrmCompanyUpdateInput} from "./directory.js";
import type {SalesInsightsResponse,SalesReportScope} from "./insights.js";
import type {CrmReportPeriod, CrmReportHistoryQuery, CrmReportHistoryResponse} from "./types.js";
import type * as O from "./operations.types.js";

/** Current production CRM API mounted by `infera-crm` under `/api/v1`. */
export class CrmApi extends ServiceApi {
  readonly monitor = new CrmAutomationMonitor(this.client);
  readonly acquisition = new CrmAcquisition(this.client);
  readonly journal = new CrmActivityJournal(this.client);
  readonly design = new CrmPipelineDesign(this.client);
  readonly teams = new CrmTeamManagement(this.client);
  readonly directory = new CustomerDirectoryApi(this.client);
  readonly operations = new CrmOperations(this.client);

  /** Requires crm:report:read. Boundaries are ascending RFC3339 timestamps.
   * Each interval includes its start and excludes its end. Forecast is a
   * current snapshot. Stage IDs require crm:pipeline:read as well. */
  salesInsights(edges: readonly string[], scope: SalesReportScope = "workspace", options?: RequestOptions) {
    return this.client.get<SalesInsightsResponse>("/api/v1/sales-insights", {edges:edges.join(","),scope}, options);
  }
  context(options?: RequestOptions) { return this.operations.apiContextGet(options); }
  /** Lead stages include lead_count for the caller across all statuses. */
  listPipelines(options?: RequestOptions) { return this.operations.apiPipelinesGet(options); }
  /** Returns workflows visible through membership or explicit admin/read-all permission, ordered by priority. */
  listMemberWorkflows(options?: RequestOptions) { return this.operations.apiMemberWorkflowsGet(options); }
  /** Updates workflow name, priority, guidance, quota, flags, actions, and creation policy with optimistic locking. */
  updatePipeline(id: Identifier, data: O.ApiUpdatePipelinePatchInput, options?: RequestOptions<O.ApiUpdatePipelinePatchInput>) { return this.operations.apiUpdatePipelinePatch(id, data, options); }
  /** Returns authoritative per-workflow quota, completed-today, extra-task, and all-done values for the caller. */
  getDailyStats(options?: RequestOptions) { return this.operations.apiDailyStatsGet(options); }
  /** Returns server-calculated total, active, and inactive lead counts by workflow. */
  getLeadStats(options?: RequestOptions) { return this.operations.apiLeadStatsGet(options); }
  /** Lists all nondeleted workflows, including inactive entries, ordered by priority. */
  listWorkflows(params?: O.ApiListWorkflowsRouteGetApiV1WorkflowQuery, options?: RequestOptions) { return this.operations.apiListWorkflowsRouteGetApiV1Workflow(params, options); }
  /** Returns one workflow by ID. */
  getWorkflow(id: Identifier, options?: RequestOptions) { return this.operations.apiShowWorkflowRouteGetApiV1WorkflowId(id, options); }
  /** Creates a workflow. Requires `workflow:create`. */
  createWorkflow(data: O.ApiCreateWorkflowRoutePostApiV1WorkflowInput, options?: RequestOptions<O.ApiCreateWorkflowRoutePostApiV1WorkflowInput>) { return this.operations.apiCreateWorkflowRoutePostApiV1Workflow(data, options); }
  /** Updates every editable workflow field. Requires `workflow:update`. */
  updateWorkflow(id: Identifier, data: O.ApiUpdateWorkflowRoutePatchApiV1WorkflowIdInput, options?: RequestOptions<O.ApiUpdateWorkflowRoutePatchApiV1WorkflowIdInput>) { return this.operations.apiUpdateWorkflowRoutePatchApiV1WorkflowId(id, data, options); }
  /** Soft-deletes a workflow. Requires `workflow:delete`. */
  deleteWorkflow(id: Identifier, options?: RequestOptions) { return this.operations.apiDeleteWorkflowRouteDeleteApiV1WorkflowId(id, options); }
  /** Lists workspace nodes and each node’s visible lead_count. */
  listAllWorkflowNodes(params?: O.ApiListWorkflowNodesCompatRouteGetQuery, options?: RequestOptions) { return this.operations.apiListWorkflowNodesCompatRouteGet(params, options); }
  /** Lists workflow nodes with the visible lead_count for each, including zero. */
  listWorkflowNodes(workflowId: Identifier, params?: O.ApiListWorkflowNodesRouteGetQuery, options?: RequestOptions) { return this.operations.apiListWorkflowNodesRouteGet(workflowId, params, options); }
  /** Returns a workflow node and its visible lead_count. */
  getWorkflowNode(nodeId: Identifier, options?: RequestOptions): ReturnType<CrmOperations["apiShowWorkflowNodeCompatRouteGet"]>;
  getWorkflowNode(workflowId: Identifier, nodeId: Identifier, options?: RequestOptions): ReturnType<CrmOperations["apiShowWorkflowNodeRouteGet"]>;
  getWorkflowNode(workflowOrNodeId: Identifier, nodeIdOrOptions?: Identifier | RequestOptions, options?: RequestOptions) {
    return typeof nodeIdOrOptions === "string" || typeof nodeIdOrOptions === "number"
      ? this.operations.apiShowWorkflowNodeRouteGet(workflowOrNodeId, nodeIdOrOptions, options)
      : this.operations.apiShowWorkflowNodeCompatRouteGet(workflowOrNodeId, nodeIdOrOptions);
  }
  /** Adds a node to a workflow. Requires `workflow_node:create`. */
  createWorkflowNode(workflowId: Identifier, data: O.ApiCreateWorkflowNodeRoutePostApiV1WorkflowNodeIdInput, options?: RequestOptions<O.ApiCreateWorkflowNodeRoutePostApiV1WorkflowNodeIdInput>) { return this.operations.apiCreateWorkflowNodeRoutePostApiV1WorkflowNodeId(workflowId, data, options); }
  /** Adds a node through the nested plural route retained for existing integrations. */
  createWorkflowNodeInWorkflow(workflowId: Identifier, data: O.ApiCreateWorkflowNodeRoutePostApiV1WorkflowsWorkflowIdNodesInput, options?: RequestOptions<O.ApiCreateWorkflowNodeRoutePostApiV1WorkflowsWorkflowIdNodesInput>) { return this.operations.apiCreateWorkflowNodeRoutePostApiV1WorkflowsWorkflowIdNodes(workflowId, data, options); }
  /** Updates every editable workflow-node field. Requires `workflow_node:update`. */
  updateWorkflowNode(nodeId: Identifier, data: O.ApiUpdateWorkflowNodeCompatRoutePatchInput, options?: RequestOptions<O.ApiUpdateWorkflowNodeCompatRoutePatchInput>): ReturnType<CrmOperations["apiUpdateWorkflowNodeCompatRoutePatch"]>;
  updateWorkflowNode(workflowId: Identifier, nodeId: Identifier, data: O.ApiUpdateWorkflowNodeRoutePatchInput, options?: RequestOptions<O.ApiUpdateWorkflowNodeRoutePatchInput>): ReturnType<CrmOperations["apiUpdateWorkflowNodeRoutePatch"]>;
  updateWorkflowNode(workflowOrNodeId: Identifier, nodeIdOrData: Identifier | O.ApiUpdateWorkflowNodeCompatRoutePatchInput, dataOrOptions?: O.ApiUpdateWorkflowNodeRoutePatchInput | RequestOptions<O.ApiUpdateWorkflowNodeCompatRoutePatchInput>, options?: RequestOptions<O.ApiUpdateWorkflowNodeRoutePatchInput>) {
    return typeof nodeIdOrData === "string" || typeof nodeIdOrData === "number"
      ? this.operations.apiUpdateWorkflowNodeRoutePatch(workflowOrNodeId, nodeIdOrData, dataOrOptions as O.ApiUpdateWorkflowNodeRoutePatchInput, options)
      : this.operations.apiUpdateWorkflowNodeCompatRoutePatch(workflowOrNodeId, nodeIdOrData, dataOrOptions as RequestOptions<O.ApiUpdateWorkflowNodeCompatRoutePatchInput> | undefined);
  }
  /** Soft-deletes a workflow node. Requires `workflow_node:delete`. */
  deleteWorkflowNode(nodeId: Identifier, options?: RequestOptions): ReturnType<CrmOperations["apiDeleteWorkflowNodeCompatRouteDelete"]>;
  deleteWorkflowNode(workflowId: Identifier, nodeId: Identifier, options?: RequestOptions): ReturnType<CrmOperations["apiDeleteWorkflowNodeRouteDelete"]>;
  deleteWorkflowNode(workflowOrNodeId: Identifier, nodeIdOrOptions?: Identifier | RequestOptions, options?: RequestOptions) {
    return typeof nodeIdOrOptions === "string" || typeof nodeIdOrOptions === "number"
      ? this.operations.apiDeleteWorkflowNodeRouteDelete(workflowOrNodeId, nodeIdOrOptions, options)
      : this.operations.apiDeleteWorkflowNodeCompatRouteDelete(workflowOrNodeId, nodeIdOrOptions);
  }
  /** Looks up a nullable legacy Office lead; the handler has no local permission guard. */
  findOfficeLead(params: O.ApiFindOfficeLeadGetQuery, options?: RequestOptions) { return this.operations.apiFindOfficeLeadGet(params, options); }
  listTeams(options?: RequestOptions) { return this.operations.apiTeamsGet(options); }
  createTeam(data: O.ApiCreateTeamPostInput, options?: RequestOptions<O.ApiCreateTeamPostInput>) { return this.operations.apiCreateTeamPost(data, options); }
  getTeam(id: Identifier, options?: RequestOptions) { return this.operations.apiTeamGet(id, options); }
  addTeamMember(teamId: Identifier, data: O.ApiAddTeamMemberPostInput, options?: RequestOptions<O.ApiAddTeamMemberPostInput>) { return this.operations.apiAddTeamMemberPost(teamId, data, options); }
  /** Soft-deletes a team after optimistic version validation and detaches its active records. Requires `crm:team:delete`. */
  deleteTeam(id: Identifier, data: O.ApiDeleteTeamDeleteInput, options?: RequestOptions<O.ApiDeleteTeamDeleteInput>) { return this.operations.apiDeleteTeamDelete(id, data, options); }
  /** Deactivates a current team membership. Requires `crm:team:manage_members`. */
  removeTeamMember(teamId: Identifier, memberId: Identifier, options?: RequestOptions) { return this.operations.apiRemoveTeamMemberDelete(teamId, memberId, options); }

  /** Lists leads currently marked for SOS handling. Requires `crm:sos:read`. */
  listSosLeads(options?: RequestOptions) { return this.operations.apiListSosLeadsGet(options); }
  /** Marks a lead for SOS handling. Requires `crm:sos:create`. */
  addLeadToSos(leadId: Identifier, options?: RequestOptions) { return this.operations.apiAddLeadToSosPost(leadId, options); }
  /** Removes a lead from SOS without deleting the lead. Requires `crm:sos:delete`. */
  removeLeadFromSos(leadId: Identifier, options?: RequestOptions) { return this.operations.apiRemoveLeadFromSosDelete(leadId, options); }

  /** Lists team and user assignments for a workflow. Requires `crm:workflow_assignment:read`. */
  listWorkflowAssignments(workflowId: Identifier, options?: RequestOptions) { return this.operations.apiListWorkflowAssignmentsGet(workflowId, options); }
  /** Assigns exactly one team or user to a workflow. Requires `crm:workflow_assignment:manage`. */
  createWorkflowAssignment(workflowId: Identifier, data: O.ApiCreateWorkflowAssignmentPostInput, options?: RequestOptions<O.ApiCreateWorkflowAssignmentPostInput>) { return this.operations.apiCreateWorkflowAssignmentPost(workflowId, data, options); }
  assignTeamToWorkflow(workflowId: Identifier, teamId: Identifier, options?: RequestOptions<O.ApiCreateWorkflowAssignmentPostInput>) { return this.createWorkflowAssignment(workflowId, { team_id: String(teamId) }, options); }
  assignUserToWorkflow(workflowId: Identifier, userId: Identifier, options?: RequestOptions<O.ApiCreateWorkflowAssignmentPostInput>) { return this.createWorkflowAssignment(workflowId, { user_id: String(userId) }, options); }
  /** Removes a workflow assignment. Requires `crm:workflow_assignment:manage`. */
  deleteWorkflowAssignment(workflowId: Identifier, assignmentId: Identifier, options?: RequestOptions) { return this.operations.apiDeleteWorkflowAssignmentDelete(workflowId, assignmentId, options); }

  listCompanies(params?: O.ApiCompaniesGetQuery, options?: RequestOptions) { return this.operations.apiCompaniesGet(params, options); }
  createCompany(data: O.ApiCreateCompanyPostInput, options?: RequestOptions<O.ApiCreateCompanyPostInput>) { return this.operations.apiCreateCompanyPost(data, options); }
  getCompany(id: Identifier, options?: RequestOptions) { return this.operations.apiCompanyGet(id, options); }
  updateCompany(id: Identifier, data: CrmCompanyUpdateInput, options?: RequestOptions<O.ApiUpdateCompanyPatchInput>) { return this.operations.apiUpdateCompanyPatch(id, data, options); }

  listContacts(params?: O.ApiContactsGetQuery, options?: RequestOptions) { return this.operations.apiContactsGet(params, options); }
  createContact(data: O.ApiCreateContactPostInput, options?: RequestOptions<O.ApiCreateContactPostInput>) { return this.operations.apiCreateContactPost(data, options); }
  getContact(id: Identifier, options?: RequestOptions) { return this.operations.apiContactGet(id, options); }
  updateContact(id: Identifier, data: O.ApiUpdateContactPatchInput, options?: RequestOptions<O.ApiUpdateContactPatchInput>) { return this.operations.apiUpdateContactPatch(id, data, options); }

  /** Returns a CrmLeadPage. total_count and total_pages apply to all visible matches. */
  listLeads(params?: O.ApiLeadsGetQuery, options?: RequestOptions) { return this.operations.apiLeadsGet(params, options); }
  /** Same filters, enrichment and totals as listLeads. Continue with next_cursor until null. */
  listLightLeads(params?: O.ApiLightLeadsGetQuery, options?: RequestOptions) { return this.operations.apiLightLeadsGet(params, options); }
  createLead(data: O.ApiCreateLeadPostInput, options?: RequestOptions<O.ApiCreateLeadPostInput>) { return this.operations.apiCreateLeadPost(data, options); }
  getLead(id: Identifier, options?: RequestOptions) { return this.operations.apiLeadGet(id, options); }
  updateLead(id: Identifier, data: O.ApiUpdateLeadPatchInput, options?: RequestOptions<O.ApiUpdateLeadPatchInput>) { return this.operations.apiUpdateLeadPatch(id, data, options); }
  moveLeadStage(id: Identifier, data: O.ApiMoveLeadStagePatchInput, options?: RequestOptions<O.ApiMoveLeadStagePatchInput>) { return this.operations.apiMoveLeadStagePatch(id, data, options); }
  assignLead(id: Identifier, data: O.ApiAssignLeadPatchInput, options?: RequestOptions<O.ApiAssignLeadPatchInput>) { return this.operations.apiAssignLeadPatch(id, data, options); }
  /** Returns the immutable combined activity and audited transition history for a lead. */
  getLeadHistory(id: Identifier, options?: RequestOptions) { return this.operations.apiLeadHistoryGet(id, options); }
  /** Removes all current reminder tasks linked to a lead. */
  deleteLeadReminders(id: Identifier, options?: RequestOptions) { return this.operations.apiDeleteLeadRemindersDelete(id, options); }

  listDeals(params?: O.ApiDealsGetQuery, options?: RequestOptions) { return this.operations.apiDealsGet(params, options); }
  createDeal(data: O.ApiCreateDealPostInput, options?: RequestOptions<O.ApiCreateDealPostInput>) { return this.operations.apiCreateDealPost(data, options); }
  getDeal(id: Identifier, options?: RequestOptions) { return this.operations.apiDealGet(id, options); }
  updateDeal(id: Identifier, data: O.ApiUpdateDealPatchInput, options?: RequestOptions<O.ApiUpdateDealPatchInput>) { return this.operations.apiUpdateDealPatch(id, data, options); }
  moveDealStage(id: Identifier, data: O.ApiMoveDealStagePatchInput, options?: RequestOptions<O.ApiMoveDealStagePatchInput>) { return this.operations.apiMoveDealStagePatch(id, data, options); }
  assignDeal(id: Identifier, data: O.ApiAssignDealPatchInput, options?: RequestOptions<O.ApiAssignDealPatchInput>) { return this.operations.apiAssignDealPatch(id, data, options); }

  getBoard(entityType: "lead" | "deal", pipelineId: Identifier, options?: RequestOptions) { return this.operations.apiBoardGet(entityType, pipelineId, options); }
  listTasks(params?: O.ApiTasksGetQuery, options?: RequestOptions) { return this.operations.apiTasksGet(params, options); }
  createTask(data: O.ApiCreateTaskPostInput, options?: RequestOptions<O.ApiCreateTaskPostInput>) { return this.operations.apiCreateTaskPost(data, options); }
  updateTaskStatus(id: Identifier, data: O.ApiUpdateTaskStatusPatchInput, options?: RequestOptions<O.ApiUpdateTaskStatusPatchInput>) { return this.operations.apiUpdateTaskStatusPatch(id, data, options); }
  deleteTask(id: Identifier, options?: RequestOptions) { return this.operations.apiDeleteTaskDelete(id, options); }
  listActivities(params?: O.ApiActivitiesGetQuery, options?: RequestOptions) { return this.operations.apiActivitiesGet(params, options); }
  /** Lists worklogs visible to the current user. */
  listWorklogs(params?: O.ApiWorklogsGetQuery, options?: RequestOptions) { return this.operations.apiWorklogsGet(params, options); }
  createActivity(data: O.ApiCreateActivityPostInput, options?: RequestOptions<O.ApiCreateActivityPostInput>) { return this.operations.apiCreateActivityPost(data, options); }
  /** Atomically creates an activity and its reminder task under one idempotency key. */
  createActivityWithReminder(data: O.ApiCreateActivityWithReminderPostInput, options?: RequestOptions<O.ApiCreateActivityWithReminderPostInput>) { return this.operations.apiCreateActivityWithReminderPost(data, options); }
  listSources(options?: RequestOptions) { return this.operations.apiSourcesGet(options); }
  createSource(data: O.ApiCreateSourcePostInput, options?: RequestOptions<O.ApiCreateSourcePostInput>) { return this.operations.apiCreateSourcePost(data, options); }
  listCampaigns(options?: RequestOptions) { return this.operations.apiCampaignsGet(options); }
  createCampaign(data: O.ApiCreateCampaignPostInput, options?: RequestOptions<O.ApiCreateCampaignPostInput>) { return this.operations.apiCreateCampaignPost(data, options); }
  updateWorkspace(data: O.ApiUpdateWorkspacePatchInput, options?: RequestOptions<O.ApiUpdateWorkspacePatchInput>) { return this.operations.apiUpdateWorkspacePatch(data, options); }

  getOverview(params?: CrmReportPeriod, options?: RequestOptions) { return this.operations.apiOverviewGet(params, options); }
  refreshReports(params?: CrmReportPeriod, options?: RequestOptions) { return this.operations.apiRefreshReportsPost(params, options); }
  getReportCatalog(options?: RequestOptions) { return this.operations.apiReportCatalogGet(options); }
  /** Requires crm:report:list. Result entries carry no metric values or account identifiers. */
  listReportRuns(params: CrmReportHistoryQuery = {}, options?: RequestOptions) {
    const {cursor,limit,status} = params;
    if(limit!=null && (!Number.isInteger(limit)||limit<1||limit>100))throw new RangeError("Invalid report page size");
    return this.client.get<CrmReportHistoryResponse>("/api/v1/reports/runs",{cursor,limit,status},options);
  }
  getReportRun(id: Identifier, options?: RequestOptions) { return this.operations.apiReportRunGet(id, options); }
  requestAgenticInsight(id: Identifier, options?: RequestOptions) { return this.operations.apiRequestAgenticInsightPost(id, options); }
  listAutomationJobs(params?: O.ApiAutomationJobsGetQuery, options?: RequestOptions) { return this.operations.apiAutomationJobsGet(params, options); }
  listAutomationWebhooks(options?: RequestOptions) { return this.operations.apiAutomationWebhooksGet(options); }
}

export * from "./types.js";
export * from "./operations.js";
export * from "./operations.types.js";
export * from "@faiber/sdk-core";

export * from "./contracts.types.js";

export * from "./insights.js";

export * from "./directory.js";
export * from "./teams.js";
export * from "./design.js";

export * from "./journal.js";
export * from "./acquisition.js";
export * from "./monitor.js";
