import type { CrmApi, CrmLeadRecord, CrmHealthResponse, CrmOfficeLeadResponse, CrmBoardResponse, CrmReportCatalogResponse, CrmActivityReminderCreateInput, CrmTaskStatusInput, CrmTaskCreateInput } from '@faiber/faiber-crm';
declare const api: CrmApi;
declare const lead: CrmLeadRecord;
const title: string = lead.title;
declare const health: CrmHealthResponse;
const version: string = health.data.version;
// @ts-expect-error Health uses the raw legacy status/message/data envelope.
health.meta;
declare const office: CrmOfficeLeadResponse;
const officeTitle: string | null | undefined = office.data?.title;
declare const board: CrmBoardResponse;
const probability: number = board.data.columns[0]!.stage.probability;
const entity: string = board.data.pipeline.entity_type;
declare const catalog: CrmReportCatalogResponse;
const metricVersion: number = catalog.data.metrics[0]!.version;
const keys: string[] = catalog.data.reports[0]!.metric_keys;
const valid: CrmActivityReminderCreateInput = { activity: { activity_type: 'call' }, reminder: { title: 'Call again', priority: 'high' } };
// @ts-expect-error Handler accepts only the documented priority values.
const invalidPriority: CrmTaskCreateInput = { title: 'Task', priority: 'highest' };
// @ts-expect-error Handler accepts completed, not done.
const invalidStatus: CrmTaskStatusInput = { version: 1, status: 'done' };
async function consume() {
  const response = await api.listLeads();
  const record: CrmLeadRecord | undefined = response.data.data.items[0];
  const deleted = await api.deleteLeadReminders('lead');
  const count: number = deleted.data.data.deleted;
  return { record, count };
}
void [title, version, officeTitle, probability, entity, metricVersion, keys, valid, invalidPriority, invalidStatus, consume];
async function stats() {
  const daily = await api.getDailyStats();
  const count: number | undefined = daily.data.data.workflows[0]?.lead_count;
  const leads = await api.getLeadStats();
  const total: number | undefined = leads.data.data.workflows[0]?.total;
  return { count, total };
}
void stats;

async function enrichedReads() {
  const page = await api.listLightLeads();
  const lead = page.data.data.items[0]!;
  const course: string | undefined = lead.course?.name;
  const duration: string | null | undefined = lead.course?.duration;
  const term: string | undefined = lead.term?.title;
  const session: number | undefined = lead.classroom?.current_session;
  const owner: string | null | undefined = lead.owner?.user_id;
  const creator: string | null | undefined = lead.creator?.user_id;
  const detail = await api.operations.apiLeadGet('id');
  const sameCourse: string | undefined = detail.data.data.course?.name;
  const tasks = await api.operations.apiTasksGet();
  const assignee: string | null | undefined = tasks.data.data.items[0]?.assignee?.user_id;
  // @ts-expect-error An LMS course projection is not an untyped JSON bag.
  const invalid: number = lead.course?.name;
  return { course, duration, term, session, owner, creator, sameCourse, assignee, invalid };
}
void enrichedReads;

async function leadCounts() {
  const full: import('@faiber/faiber-crm').CrmLeadPage = (await api.listLeads({ limit: 10 })).data.data;
  const light: import('@faiber/faiber-ts-sdk').CrmService.CrmLeadPage = (await api.listLightLeads()).data.data;
  const nodes = (await api.listWorkflowNodes('workflow')).data.data;
  const counts: number[] = [
    full.total_count, full.total_pages, light.total_count, light.total_pages,
    (await api.operations.apiLeadsGet()).data.data.total_count,
    (await api.operations.apiLightLeadsGet()).data.data.total_pages,
    nodes[0]!.lead_count, (await api.listAllWorkflowNodes()).data.data[0]!.lead_count,
    (await api.getWorkflowNode('node')).data.data.lead_count,
    (await api.getWorkflowNode('workflow', 'node')).data.data.lead_count,
  ];
  const stageCount: number | undefined = (await api.listPipelines()).data.data[0]!.stages[0]!.lead_count;
  const boardCount: number | undefined = (await api.getBoard('lead', 'workflow')).data.data.columns[0]!.stage.lead_count;
  // @ts-expect-error Other cursor lists do not advertise lead totals.
  const taskTotal: number = (await api.listTasks()).data.data.total_count;
  // @ts-expect-error Node mutations do not return the lead count projection.
  const mutationCount: number = (await api.updateWorkflowNode('node', { priority: 1 })).data.data.lead_count;
  return { counts, stageCount, boardCount, taskTotal, mutationCount };
}
void leadCounts;
