// Generated from the Camera route review by packages/camera/generate.mjs.

export type HealthResponse = import("./types.js").Success<import("./types.js").CameraHealth>;

export type OpenApiResponse = import("./types.js").CameraOpenApi;

export type FlowResponse = import("./types.js").Success<import("./types.js").FlowCatalog>;

export type IdentityResponse = import("./types.js").Success<import("./types.js").Identity>;

export type IndexResponse = import("./types.js").Success<import("./types.js").Directory>;

export type ConfigResponse = import("./types.js").Success<import("./types.js").Snapshot>;

export type StatusResponse = import("./types.js").Success<import("./types.js").NodeStatus[]>;

export type AuditResponse = import("./types.js").Success<import("./types.js").AuditEntry[]>;

export type EventsQuery = import("./types.js").EventFilter;
export type EventsResponse = import("./types.js").Success<import("./types.js").Observation[]>;

export type AlertsQuery = import("./types.js").AlertFilter;
export type AlertsResponse = import("./types.js").Success<import("./types.js").Alert[]>;

export type PreviewResponse = import("./types.js").JpegResponse;

export type AcknowledgeResponse = import("./types.js").Success<import("./types.js").Acknowledgement>;

export type InstallModuleResponse = import("./types.js").Success<import("./types.js").Change>;

export type UninstallModuleResponse = import("./types.js").Success<import("./types.js").Change>;

export type SaveModelInput = import("./types.js").Model;
export type SaveModelResponse = import("./types.js").Success<import("./types.js").Change>;

export type RemoveModelResponse = import("./types.js").Success<import("./types.js").Change>;

export type SaveSourceInput = import("./types.js").Source;
export type SaveSourceResponse = import("./types.js").Success<import("./types.js").Change>;

export type RemoveSourceResponse = import("./types.js").Success<import("./types.js").Change>;

export type SavePipelineInput = import("./types.js").Pipeline;
export type SavePipelineResponse = import("./types.js").Success<import("./types.js").Change>;

export type RemovePipelineResponse = import("./types.js").Success<import("./types.js").Change>;

export type SaveRuleInput = import("./types.js").Rule;
export type SaveRuleResponse = import("./types.js").Success<import("./types.js").Change>;

export type RemoveRuleResponse = import("./types.js").Success<import("./types.js").Change>;

export type SaveLayoutInput = import("./types.js").Layout;
export type SaveLayoutResponse = import("./types.js").Success<import("./types.js").Change>;

export type RemoveLayoutResponse = import("./types.js").Success<import("./types.js").Change>;

export type EdgeConfigResponse = import("./types.js").Success<import("./types.js").NodeConfig>;

export type EdgeHeartbeatInput = import("./types.js").Heartbeat;
export type EdgeHeartbeatResponse = import("./types.js").Success<import("./types.js").Change>;

export type EdgeEventInput = import("./types.js").Observation;
export type EdgeEventResponse = import("./types.js").Success<import("./types.js").EventReceipt>;

export type EdgePreviewInput = import("./types.js").JpegInput;
export type EdgePreviewResponse = import("./types.js").Success<import("./types.js").Accepted>;
