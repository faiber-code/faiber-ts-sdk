import type { ActivityReport, ApiEnvelope } from "@faiber/sdk-core";
export * from "./wire.types.js";
export type { DrmPage as DrmMediaPageGeneric } from "./wire.types.js";
export type DrmMediaPage = import("./wire.types.js").DrmPage<import("./wire.types.js").DrmMediaRecord>;

/** Structural LMS session reference; a linked composition is independent of room type/schedule. */
export interface ClassroomSessionCompositionReference {
    media?: { drm_mixed_media_id: string | null };
    course_session?: { drm_mixed_media_id: string | null } | null;
}
/** Latest published composition manifest, including its versioned document. */
export type CompositionPreviewResponse = import("./wire.types.js").DrmMixedMediaManifest;

export type DrmMetric = "files" | "compositions" | "manifests" | "jobs" | "failed_jobs";
export type DrmActivity = ActivityReport<DrmMetric>;
export type DrmActivityResponse = ApiEnvelope<DrmActivity>;


/** Direct counts on a single snapshot. Descendants are counted in their own folders. */
export type DrmMediaFolder = Pick<import("./wire.types.js").DrmFolder,"id"|"name"|"parent_id"> & {
  revision:string;
  files:number;
  children:number;
  pending:number;
};
export type DrmMediaTag = Pick<import("./wire.types.js").DrmTag,"id"|"name"> & {
  revision:string;
  files:number;
};
export interface DrmMediaOrganization {
  files:number;
  unfiled:number;
  untagged:number;
  folders:DrmMediaFolder[];
  tags:DrmMediaTag[];
}
