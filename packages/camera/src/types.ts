export type UUID = string;
/** RFC 3339 timestamp with offset. */
export type Timestamp = string;
/** Optimistic concurrency token from index, config, or a successful write. */
export type Revision = number;
export interface Success<T> { status: "success"; data: T }
export type CameraFailure =
  | "unauthorized" | "denied" | "missing" | "conflict" | "unavailable"
  | "content_type" | "revision" | "invalid_record" | "invalid_source"
  | "invalid_model" | "invalid_rule" | "invalid_pipeline" | "invalid_hook"
  | "invalid_layout" | "invalid_frame" | "invalid_status" | "invalid_timestamp"
  | "invalid_observation" | "source_dependency" | "module_dependency"
  | "pipeline_dependency" | "model_dependency" | "invalid_settings";
export interface ErrorResponse { status: "error"; error: CameraFailure }
export interface CameraHealth { service: "infera-camera"; status: "healthy" }
export interface OpenApiParameter {
  name: string; in: "path"; required: true; schema: { type: "string" };
}
export interface OpenApiOperation {
  parameters: OpenApiParameter[];
  responses: { "200": { description: string } };
  "x-permissions": string[];
}
export interface CameraOpenApi {
  openapi: "3.0.3";
  info: { title: string; version: string };
  paths: Record<string, Record<string, OpenApiOperation>>;
}
export interface FlowField { name: string; field_type: string; required: boolean; description: string }
export interface FlowEvent { event_name: string; payload_fields: FlowField[] }
export interface FlowCatalog { queue: string; events: FlowEvent[] }
export type ScopedAction =
  | "list" | "read" | "monitor" | "events" | "alerts" | "audit" | "view"
  | "acknowledge" | "pipeline" | "source" | "layout" | "rule";
export type Action = `${ScopedAction}_${"own"|"all"}` | "install_all";
export type BuiltinAdapter = "motion" | "hog" | "haar" | "ocr" | "qr" | "line" | "quality";
export type OnnxAdapter = "yolo8" | "yolo8_seg" | "density" | "yunet" | "sface";
export type Adapter = BuiltinAdapter | OnnxAdapter;
export type SourceKind = "rtsp" | "http" | "ip" | "file" | "usb";
export type Comparison = "gte" | "lte" | "eq";
export type Severity = "info" | "warning" | "critical";
export type Delivery = "local" | "pending" | "sent" | "failed";
export interface Identity {
  organization_id: UUID;
  user_id: string;
  /** IDP action names without the camera prefix. */
  permissions: Action[];
  adapters: Adapter[];
  notifications: boolean;
}
export interface Summary { id: UUID; name: string; enabled: boolean }
export interface Change { revision: Revision }
export interface Directory extends Change {
  owned?: OwnedResources;
  modules: Adapter[];
  sources: Summary[];
  models: Summary[];
  pipelines: Summary[];
  rules: Summary[];
  layouts: Summary[];
}
/** Local alias only. Never supply a URL or camera credentials. */
export interface Source extends Summary { node: string; alias: string; kind: SourceKind }
export interface ModelSpec {
  alias: string;
  adapter: Adapter;
  /** Empty for built-ins, otherwise a SHA-256 hexadecimal digest. */
  sha256: string;
  /** Value in [0, 1], interpreted by the selected adapter. */
  threshold: number;
  /** Class names in model order for YOLO, fas and/or eng for OCR, otherwise empty. */
  labels: string[];
}
export interface Model extends Summary, ModelSpec {}
/** Normalized [x, y] in image coordinates, measured from top left. */
export type Point = [number, number];
export interface Zone { name: string; points: Point[] }
export interface Line { name: string; points: [Point, Point]; label: string }
export type IsoWeekday = 1 | 2 | 3 | 4 | 5 | 6 | 7;
export interface Schedule {
  timezone: string;
  days: IsoWeekday[];
  /** Local HH:mm, inclusive. */
  start: string;
  /** Local HH:mm, exclusive. Earlier times span midnight. */
  end: string;
}
export interface Sampling {
  source_id: UUID;
  fps: number;
  zones: Zone[];
  lines: Line[];
  preview: boolean;
}
export interface Pipeline extends Summary, Sampling {
  /** Ordered model UUIDs. SFace requires a preceding YuNet detector. */
  models: UUID[];
  schedule: Schedule | null;
}
export interface Rule extends Summary {
  pipeline_id: UUID; label: string; zone: string | null; op: Comparison;
  count: number; cooldown: number; severity: Severity; notify: boolean;
}
export interface Layout extends Summary { sources: UUID[]; columns: number }
export interface Configuration {
  modules: Adapter[]; sources: Source[]; models: Model[];
  pipelines: Pipeline[]; rules: Rule[]; layouts: Layout[];
}
export interface OwnedResources { sources: UUID[]; pipelines: UUID[]; layouts: UUID[]; rules: UUID[] }
export interface Snapshot extends Change { owned?: OwnedResources; config: Configuration; nodes: string[] }
export type Resource = "modules" | "sources" | "models" | "pipelines" | "rules" | "layouts";
export interface AuditEntry {
  rev: Revision; actor: string; changed: Timestamp; resource: Resource;
  record_key: string; action: "save" | "remove";
}
export interface Assignment extends Sampling {
  id: UUID;
  alias: string;
  models: ModelSpec[];
  schedule?: Schedule;
}
export interface NodeConfig extends Change { pipelines: Assignment[] }
export type PipelineState = "running" | "offline" | "error" | "scheduled";
export interface PipelineStatus { id: UUID; status: PipelineState; error: string | null }
export interface Heartbeat extends Change { queued: number; pipelines: PipelineStatus[] }
export interface NodeStatus { node: string; seen: Timestamp; online: boolean; report: Heartbeat }
export interface Detection {
  label: string;
  score: number;
  /** Normalized [x, y, width, height]. */
  box: [number, number, number, number];
  track_id?: number | null;
  polygon?: Point[] | null;
  /** Only the text and qr classes can carry an opted-in decoded payload. */
  text?: string | null;
}
export type Counts = Record<string, number>;
export interface Observation extends Change {
  id: UUID;
  source_id: UUID;
  pipeline_id: UUID;
  captured_at: Timestamp;
  counts: Counts;
  zones: Record<string, Counts>;
  objects: Detection[];
}
export interface AlertDetails {
  id: UUID; event_id: UUID; source_id: UUID; rule_id: UUID;
  name: string; severity: Severity; label: string; count: number;
  zone: string | null; captured_at: Timestamp;
}
export interface Alert {
  owned?: boolean;
  id: UUID; source_id: UUID; created: Timestamp; details: AlertDetails;
  acknowledged: Timestamp | null; actor: string | null; delivery: Delivery; attempts: number;
}
export interface Acknowledgement { id: UUID }
export interface Accepted { accepted: true }
export interface EventReceipt extends Accepted { duplicate: boolean; alerts: UUID[] }
export interface HistoryFilter { source_id?: UUID; before?: Timestamp; limit?: number }
export interface EventFilter extends HistoryFilter { label?: string }
export interface AlertFilter extends HistoryFilter { open?: boolean }
/** Browser ArrayBuffer or Node Buffer (a Uint8Array). */
export type JpegResponse = ArrayBuffer | Uint8Array;
/** Raw JPEG bytes only. No multipart or base64 encoding. */
export type JpegInput = ArrayBuffer | Blob;
