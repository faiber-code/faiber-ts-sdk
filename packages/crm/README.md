# @faiber/faiber-crm

Typed CRM workspaces, pipelines, leads, deals, companies, contacts, teams, tasks, activities, marketing, reports and automation reads.

```bash
npm install @faiber/faiber-crm
```

```ts
import { FaiberClient, MemoryTokenProvider } from "@faiber/sdk-core";
import { CrmApi } from "@faiber/faiber-crm";

const client = new FaiberClient("crm", {
  domains: { crm: process.env.FAIBER_CRM_URL! },
  tokenProvider: new MemoryTokenProvider(),
  axios: { timeout: 15_000, withCredentials: true },
});
const api = new CrmApi(client);
const response = await api.listLeads({ q: "Acme", limit: 25 });
const leads = response.data.data.items;
const nextCursor = response.data.data.next_cursor;

// Use a distinct key for each intended mutation. A duplicate key returns 409.
const created = await api.createLead(
  { title: "Acme renewal", estimated_value: 50000, currency: "IRR" },
  { headers: { "Idempotency-Key": crypto.randomUUID() } },
);
await api.updateLead(created.data.data.id,
  { version: created.data.data.version, score: 80 },
  { headers: { "Idempotency-Key": crypto.randomUUID() } },
);
```

The IDP token provider forwards Bearer authorization. Use `withCredentials` for secure HttpOnly cookie sessions where supported. Keep browser tokens in memory. Each operation documents its required permissions. The server checks grants independently of role names.

The package exposes 129 mounted HTTP operations through `api.operations`, including singular/plural workflow compatibility routes, health/readiness and the two explicit API not-found boundaries. Concise methods on `api` cover common workflows. Source coverage does not certify native execution or gateway policy. The separate `/mcp` summary-evidence mount uses the RMCP protocol and signed summary-run grants; it is not a typed REST business operation in this package. Static dashboard assets use the server's frontend fallback.

Most business routes return `{ data, meta: { request_id } }`. Health, readiness and Office lookup use `{ status, message, data }`; readiness returns HTTP 503 when database or broker is unavailable. `listLeads`, `listLightLeads`, and `getLead` return nullable `profile`, `creator`, `owner`, `course`, `classroom`, and `term` summaries. `listTasks` returns nullable `profile`, `creator`, and `assignee`. Create/update and board responses retain their bare record contracts. Missing links, upstream data or LMS read permissions produce null summaries without removing CRM records. Workflow and node lists return arrays and include inactive, nondeleted entries.

## Lead counts and pagination

`listWorkflowNodes`, `listAllWorkflowNodes` and both `getWorkflowNode` forms return `lead_count` for each node, including zero. The count includes all visible leads across statuses. `listPipelines` includes the same field on lead stages. Deal stages omit it. Lead boards return at most 1,000 cards, while `column.count` and `column.stage.lead_count` cover all visible leads in the stage.

`listLeads` and `listLightLeads` return a `CrmLeadPage` inside `response.data.data`. Both totals cover the complete filtered result before applying the cursor. With 51 matches and a limit of 25, all three pages report `total_count = 51` and `total_pages = 3`. Both fields are zero for no matches. The limit defaults to 50 and is clamped to 1–100.

```ts
const filters = { stage_id: "8a65ec95-2ccb-49e4-afb5-48a5c125b935", statuses: "open,working", limit: 25 };
const { data: { data: page } } = await api.listLightLeads(filters);
console.log(page.total_count, page.total_pages);
if (page.next_cursor !== null) {
  const next = await api.listLightLeads({ ...filters, cursor: page.next_cursor });
  console.log(next.data.data.items);
}
```

Keep filters and sort unchanged when following the UUID cursor. Use a comma-separated string for `statuses`. The updated CRM service restricts `crm:lead:read` and `crm:lead:read_own` to the caller’s leads. Workflow membership never grants access to other owners’ leads. Only `crm:lead:read_all` or `crm:admin` grants that access within visible workflows. These counts and access rules require the matching CRM server revision. Older servers can omit the new fields.

## Mutations

Mutations that document `Idempotency-Key` require a nonempty header up to 128 characters. Keys identify submissions and duplicate submissions return 409; they do not replay successful responses. Company/contact/lead/deal updates, stage/assignment updates, task status, team deletion and pipeline/workspace patches use a version. Workflow updates accept version but do not enforce it, and node updates have no version field. Ordinary optional patch nulls preserve values. Workflow `team_id`, `hint`, `actions` and node `sla_minutes`, `actions` distinguish omitted values from explicit nulls, which clear fields. Record assignment replaces both owner/team; omitted IDs clear them.

Deletion payloads differ by route: most return `{id,deleted:true}`, compatibility `DELETE /workflow-node/{id}` returns `true`, team-member removal returns the deactivated member, and lead-reminder deletion returns `{lead_id,deleted:number}`. Team deletion also detaches active records and workflow assignments. Use the route-specific named types.

Extensible JSON is intentional where the Rust model stores arbitrary values: workspace `settings`; company `address`/`custom_data`; contact `consent`/`custom_data`; lead/deal `custom_data`; pipeline acquire flags/actions; node actions; activity/campaign metadata; audit history event data; durable-job results; report AI interpretation and deterministic summaries; legacy Office flags/assignee IDs/meta. Profile first/last names are optional remote JSON values. These fields remain JSON-safe rather than implying a fixed schema. Workflow action definitions themselves are concrete exported objects with internal/external kinds.

All calls preserve complete Axios responses, including headers, status and request context. Final request options support timeouts, interceptors, adapters, credentials and `AbortSignal`. Axios rejects authentication (401), permission (403), missing record (404), version/idempotency conflict (409), validation (422), readiness (503) and transport failures by default.

```ts
try {
  await api.getOverview(undefined, { signal: AbortSignal.timeout(5_000) });
} catch (error) {
  // Axios errors retain response.status and the backend error body.
}
```

The API not-found diagnostics `operations.routerApiNotFoundAny(method)` and `operations.routerApiPathNotFoundAny("obsolete/items", method)` return structured 404 without modifying CRM data. HEAD has no body and CORS can answer OPTIONS with empty 200. For deliberate diagnostics, supply `validateStatus` and check for a body. Wildcard diagnostics reject registered API paths, traversal, percent escapes, query/fragment syntax and backslashes locally. CONNECT requires an explicit tunnel-capable Axios adapter.

Use [@faiber/faiber-ts-sdk](https://www.npmjs.com/package/@faiber/faiber-ts-sdk) to configure multiple Faiber services together.

## Embedded lead information

```ts
const { data: { data: page } } = await api.listLightLeads({ limit: 25 });
for (const lead of page.items) {
  console.log(lead.profile?.first_name, lead.creator?.phone);
  console.log(lead.course?.name, lead.classroom?.name, lead.term?.title);
  console.log(lead.classroom?.current_session, lead.classroom?.total_sessions);
}
```

Use the returned objects directly; do not overwrite `profile` with `null` or issue one profile/LMS request per lead. `term` is the LMS course category, and course duration is a nullable string. The backend resolves both UUID and legacy numeric LMS links in metadata. Course and classroom summaries additionally require the caller's `lms:course:read` and `lms:classroom:read` permissions; a CRM admin permission does not replace these LMS grants. Existing bearer/cookie authentication, cancellation signals and Axios response metadata apply unchanged.

Exported types include `CrmLead`, `CrmProfileSummary`, `CrmCourseSummary`, `CrmClassroomSummary`, `CrmTermSummary`, and `CrmTaskView`. `CrmLeadRecord` and `CrmTask` remain the bare mutation models. Through the full SDK, use the same methods on `faiber.crm` and types under `CrmService`.
