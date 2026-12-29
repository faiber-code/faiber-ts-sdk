# @faiber/faiber-camera

Control Camera modules, source aliases, model versions, pipelines, schedules, monitoring layouts and alert rules. Read observations, active previews and audit history. A separate set of node operations supports on-premises workers.

```sh
npm install @faiber/faiber-camera @faiber/sdk-core
```

## Read activity

```ts
import { FaiberClient } from "@faiber/sdk-core";
import { CameraApi, type EventFilter } from "@faiber/faiber-camera";

const camera = new CameraApi(new FaiberClient("camera", {
  domains: { camera: "https://camera.your-project.example" },
  authMode: "cookie",
  axios: { withCredentials: true, timeout: 15_000 },
}));
const api = camera.operations;
const controller = new AbortController();
const options = { signal: controller.signal };
const filters: EventFilter = { label: "person", limit: 25 };
const response = await api.events(filters, options);
for (const sample of response.data.data) {
  console.log(sample.source_id, sample.captured_at, sample.counts.person);
}
```

Use a secure HttpOnly cookie session from an authorized origin or supply a `tokenProvider` that keeps the user Bearer token in memory. Every operation goes through FaiberClient and accepts Axios options. Keep credentials out of persistent browser storage and request logs.

`identity()` accepts any camera action permission and returns the available grants. `index()` requires `camera:list_own` or `camera:list_all` and returns record summaries. `config()` needs `camera:read_own` or `camera:read_all` for full detail. Node status, preview images, observations, alerts, acknowledgements and audit history require separate `monitor`, `view`, `events`, `alerts`, `acknowledge` and `audit` actions under the same prefix. For instance, call `api.alerts({ open: true })` and `api.acknowledge(alertId)`.

The event and alert feeds return newest entries first. Filter using `source_id`, `before` (exclusive RFC 3339 timestamp) and `limit`. Events also accept `label`, and alerts accept `open`. Use the timestamp of the last returned item as the next boundary. Rows at the same timestamp are excluded by that boundary. Counts are per sample, so adding pedestrian counts over time overstates unique visitors.

## Edit configuration safely

```ts
const { config, revision } = (await api.config(options)).data.data;
const first = config.sources.find(source => source.enabled);
if (!first) throw new Error("No enabled camera source");

const layoutId = crypto.randomUUID();
const saved = await api.saveLayout(layoutId, {
  id: layoutId,
  name: "Receiving dock",
  enabled: true,
  columns: 1,
  sources: [first.id],
}, revision, options);

console.log(saved.status, saved.data.data.revision);
```

Configuration writes set `If-Match` from the revision argument. Start with `index()` or `config()`, then use the returned revision for the next write. On a conflict, refresh and reconcile the changed configuration before submitting again. For a record replacement, the path and body UUIDs must match. Removal methods take the UUID and revision. Module installation uses an adapter name, for example `api.installModule("ocr", revision)`. Removing a referenced dependency fails validation.

Use `camera:install_all` for modules and model records. Use `camera:source_own` or `camera:source_all`, `camera:pipeline_own` or `camera:pipeline_all`, `camera:rule_own` or `camera:rule_all` and `camera:layout_own` or `camera:layout_all` for the corresponding records. Model definitions refer to operator-approved aliases. The worker must already have the exact ONNX files, digests and OCR language packs. Configure model labels as ordered YOLO classes, OCR languages such as `["fas", "eng"]`, or an empty array for other adapters. A pipeline uses ordered model UUIDs, optional polygon zones and directed lines, and an optional IANA time-zone schedule. Set `lines` and `zones` to empty arrays when unused and `schedule` to null for continuous operation.

`api.preview(sourceId)` returns JPEG bytes directly in `response.data`. Enable previews both on the pipeline and at its node. HTTP 404 also covers missing or expired frames. In browsers, release object URLs when a view closes.

## Worker integration

Run `edgeConfig`, `edgeHeartbeat`, `edgeEvent` and `edgePreview` on a separate server-side CameraApi with its own FaiberClient and a node-only Bearer token supplied from a secret manager through a token provider. Never put a node credential in a browser. The service restricts it to the assigned sources. Node actions use a different credential from the operator session.

Use the current assignment revision, stable event UUIDs for retries, normalized coordinates and UTC timestamps. The service only evaluates timely, current-revision samples for alerts. Call `edgePreview(sourceId, jpegBytes, captureRevision)` with an ArrayBuffer or Blob up to 128 KiB. The server rejects stale frames with HTTP 409. No camera URLs, passwords, gallery subjects or face embeddings belong in events.

## Failure handling

All calls preserve the full Axios response. Cancel a pending wait with `controller.abort()`. A mutation may have succeeded before cancellation. Inspect `AxiosError.response` for authentication (401), denied scope (403), unavailable record (404), stale revision (409), invalid data (422) or dependency failure (503). Transport failures can lack a response. Read the current revision before retrying uncertain writes.

For several services in one app, see the [complete Faiber TypeScript SDK](https://www.npmjs.com/package/@faiber/faiber-ts-sdk).

## Permission scopes

The service records the IDP user who creates a source, pipeline, rule or layout. A later update preserves that creator. Each action needs its own grant. For example, `camera:read_all` with `camera:source_own` lets an operator read every source and edit only their own. Shared modules and models require `camera:install_all` for changes.

Use the `owned` arrays returned by `index()` and `config()` together with the grants in `identity()` to decide which records to offer for editing. With own scope, all source and pipeline references must also belong to the operator. Configurations include only the models used by visible pipelines and relevant nodes. For new sources, get the provisioned node name and alias from the site operator.

Previews, events, alerts and acknowledgements follow source ownership. Each alert's `owned` field indicates whether the caller owns its source. With `camera:monitor_own`, shared node queue depth appears as zero. With `camera:audit_own`, history includes the caller’s changes only.
