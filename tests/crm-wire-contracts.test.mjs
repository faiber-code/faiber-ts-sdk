import { test } from 'node:test';
import assert from 'node:assert/strict';
import { CrmApi } from '../packages/crm/dist/index.js';
import { FaiberClient, MemoryTokenProvider } from '../packages/core/dist/index.js';

// Compiled SDK transport fixtures. They do not run or certify the Rust backend.
function fixture() {
  const seen = []; const replies = new Map();
  const client = new FaiberClient('crm', {
    domains: { crm: 'https://crm.test' },
    tokenProvider: new MemoryTokenProvider({ accessToken: 'crm-wire-token' }),
    axios: { withCredentials: true, adapter: async config => {
      seen.push(config);
      return { data: replies.get(config.url) ?? { data: null, meta: { request_id: 'crm-fixture' } },
        status: 200, statusText: 'OK', headers: { 'x-request-id': 'crm-fixture' }, config };
    } },
  });
  return { api: new CrmApi(client), seen, replies };
}

test('CRM preserves JSON DELETE/version and compatibility deletion payload differences', async () => {
  const { api, seen, replies } = fixture();
  const headers = { 'Idempotency-Key': 'delete-team-1' }; const signal = new AbortController().signal;
  replies.set('/api/v1/teams/team%2Fid', { data: { id: 'team/id', deleted: true }, meta: { request_id: 'r1' } });
  const deleted = await api.deleteTeam('team/id', { version: 4 }, { headers, signal });
  assert.equal(seen[0].method, 'delete'); assert.equal(seen[0].url, '/api/v1/teams/team%2Fid');
  assert.deepEqual(JSON.parse(seen[0].data), { version: 4 });
  assert.equal(seen[0].headers.get('Idempotency-Key'), 'delete-team-1'); assert.equal(seen[0].signal, signal);
  assert.deepEqual(deleted.data.data, { id: 'team/id', deleted: true });
  replies.set('/api/v1/workflow-node/node', { data: true, meta: { request_id: 'r2' } });
  assert.equal((await api.deleteWorkflowNode('node')).data.data, true);
  replies.set('/api/v1/leads/lead/reminders', { data: { lead_id: 'lead', deleted: 3 }, meta: { request_id: 'r3' } });
  assert.equal((await api.deleteLeadReminders('lead')).data.data.deleted, 3);
  assert.ok(seen.every(config => config.headers.get('Authorization') === 'Bearer crm-wire-token' && config.withCredentials));
});

test('CRM keeps lead scalar filters and report period query on bodyless POST', async () => {
  const { api, seen } = fixture();
  const query = { statuses: 'new,working', profile_id: 'profile', active_from: '2026-10-01T00:00:00Z', sort: 'created_at_desc', limit: 10 };
  await api.listLightLeads(query);
  assert.deepEqual(seen[0].params, query);
  const period = { period_start: '2026-10-01T00:00:00Z', period_end: '2026-10-21T00:00:00Z' };
  await api.refreshReports(period, { headers: { 'Idempotency-Key': 'report-refresh-1' } });
  assert.equal(seen[1].method, 'post'); assert.deepEqual(seen[1].params, period); assert.equal(seen[1].data, undefined);
});

test('CRM null patch fields and nested reminder body retain wire semantics', async () => {
  const { api, seen } = fixture();
  await api.updateWorkflow('workflow', { team_id: null, hint: null, actions: null });
  assert.deepEqual(JSON.parse(seen[0].data), { team_id: null, hint: null, actions: null });
  await api.updateWorkflowNode('workflow', 'node', { sla_minutes: null, actions: null });
  assert.deepEqual(JSON.parse(seen[1].data), { sla_minutes: null, actions: null });
  const body = { activity: { activity_type: 'call', metadata: { nested: ['value'] } }, reminder: { title: 'Follow up', priority: 'high' } };
  await api.createActivityWithReminder(body, { headers: { 'Idempotency-Key': 'reminder-1' } });
  assert.deepEqual(JSON.parse(seen[2].data), body);
});

test('CRM raw health and nullable Office legacy payloads remain unwrapped', async () => {
  const { api, seen, replies } = fixture();
  const health = { status: 'success', message: 'Service running', data: { version: '1' } };
  replies.set('/health', health);
  assert.deepEqual((await api.operations.routerStatusRouteGetHealth()).data, health);
  const office = { status: 'success', message: 'Office lead lookup completed', data: null };
  replies.set('/api/v1/integration/office/leads/find', office);
  assert.deepEqual((await api.findOfficeLead({ profile_id: 'profile', foreign_key: 'external', flags: 'a,b' })).data, office);
  assert.deepEqual(seen[1].params, { profile_id: 'profile', foreign_key: 'external', flags: 'a,b' });
});

test('enriched lead and task reads preserve nested data with one authenticated request per call', async () => {
  const { api, seen, replies } = fixture();
  const person = { id: 'profile', user_id: 'user', first_name: { fa: 'نام', en: 'Name' }, phone: null };
  const lead = { id: 'lead', profile: person, creator: person, owner: person,
    course: { id: 'course', name: 'Course', duration: '12 weeks' },
    classroom: { id: 'classroom', current_session: 3, total_sessions: 12 },
    term: { id: 'term', title: 'Term' } };
  const page = { data: { items: [lead], next_cursor: null }, meta: { request_id: 'enriched' } };
  replies.set('/api/v1/leads', page);
  replies.set('/api/v1/leads/light', page);
  replies.set('/api/v1/leads/lead', { data: lead, meta: page.meta });
  const signal = new AbortController().signal;
  assert.deepEqual((await api.listLeads({}, { signal })).data, page);
  assert.deepEqual((await api.operations.apiLightLeadsGet({}, { signal })).data, page);
  assert.deepEqual((await api.getLead('lead', { signal })).data.data, lead);
  const task = { id: 'task', profile: null, creator: person, assignee: person };
  replies.set('/api/v1/tasks', { data: { items: [task], next_cursor: null }, meta: page.meta });
  assert.deepEqual((await api.listTasks({}, { signal })).data.data.items[0], task);
  assert.equal(seen.length, 4);
  assert.ok(seen.every(config => config.signal === signal && config.headers.get('Authorization') === 'Bearer crm-wire-token' && config.withCredentials));
  const missing = { ...lead, profile: null, course: null, classroom: null, term: null };
  replies.set('/api/v1/leads/lead', { data: missing, meta: page.meta });
  assert.deepEqual((await api.operations.apiLeadGet('lead')).data.data, missing);
});

test('CRM passes through scoped node counts and complete filtered page totals', async () => {
  const { api, replies, seen } = fixture();
  const meta = { request_id: 'lead-counts' };
  const nodes = [{ id: 'active', lead_count: 51 }, { id: 'empty', lead_count: 0 }];
  replies.set('/api/v1/workflows/w/nodes', { data: nodes, meta });
  replies.set('/api/v1/workflow-node', { data: nodes, meta });
  replies.set('/api/v1/workflow-node/empty', { data: nodes[1], meta });
  replies.set('/api/v1/workflows/w/nodes/active', { data: nodes[0], meta });
  replies.set('/api/v1/pipelines', { data: [{ id: 'w', stages: nodes }], meta });
  assert.deepEqual((await api.listWorkflowNodes('w')).data.data, nodes);
  assert.deepEqual((await api.listAllWorkflowNodes()).data.data, nodes);
  assert.equal((await api.getWorkflowNode('empty')).data.data.lead_count, 0);
  assert.equal((await api.getWorkflowNode('w','active')).data.data.lead_count, 51);
  assert.deepEqual((await api.listPipelines()).data.data[0].stages, nodes);
  const filters = { stage_id: 'active', sort: 'created_at_desc', limit: 25, cursor: 'last' };
  const page = { data: { items: [{ id: 'final' }], next_cursor: null, total_count: 51, total_pages: 3 }, meta };
  replies.set('/api/v1/leads', page);
  replies.set('/api/v1/leads/light', page);
  assert.deepEqual((await api.listLeads(filters)).data, page);
  assert.deepEqual((await api.listLightLeads(filters)).data, page);
  assert.equal(seen.length, 7);
  for (const config of seen.slice(-2)) assert.deepEqual(config.params, filters);
  assert.ok(seen.every(config => config.headers.get('Authorization') === 'Bearer crm-wire-token'));
});
