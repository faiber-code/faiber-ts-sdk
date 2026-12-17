import { command, validId } from "./commands.js";
import { ServiceApi, type RequestOptions } from "@faiber/sdk-core";
import type { CrmApiResponse } from "./types.js";

export interface SalesStageInput {
  name: string;
  stage_type: "open" | "won" | "lost";
  /** Fraction from 0 to 1. Won must be 1, lost must be 0. */
  probability: number;
  sla_minutes: number | null;
  is_active: boolean;
}
export interface SalesStage extends SalesStageInput {
  id: string;
}
export interface SalesPipelineSettings {
  name: string;
  hint: string | null;
  daily_quota: number;
  is_active: boolean;
}
export interface SalesPipelineDesign extends SalesPipelineSettings {
  id: string;
  revision: string;
  entity_type: "lead" | "deal";
  is_default: boolean;
  stages: SalesStage[];
}
export interface SalesPipelineCreate
  extends Omit<SalesPipelineSettings, "is_active"> {
  entity_type: "lead" | "deal";
  stages: SalesStageInput[];
}
export interface SalesDesignReceipt {
  id: string;
  stage_id: string | null;
  operation:
    | "created"
    | "updated"
    | "archived"
    | "stage_added"
    | "stage_updated"
    | "stage_removed"
    | "reordered";
  replayed: boolean;
}
type Receipt = CrmApiResponse<SalesDesignReceipt>;
const base = "/api/v1/pipelines";
const path = (id: string) => base + "/" + validId(id);
function checkStage({
  name,
  stage_type,
  probability,
  sla_minutes,
  is_active,
}: SalesStageInput): SalesStageInput {
  if (
    !name.trim() ||
    typeof is_active !== "boolean" ||
    !["open", "won", "lost"].includes(stage_type) ||
    !Number.isFinite(probability) ||
    probability < 0 ||
    probability > 1 ||
    (stage_type === "won" && probability !== 1) ||
    (stage_type === "lost" && probability !== 0) ||
    (sla_minutes !== null &&
      (!Number.isInteger(sla_minutes) ||
        sla_minutes <= 0 ||
        sla_minutes > 2147483647))
  )
    throw new RangeError("Invalid stage settings");
  return { name, stage_type, probability, sla_minutes, is_active };
}
function settings({
  name,
  hint,
  daily_quota,
}: Omit<SalesPipelineSettings, "is_active">) {
  if (
    !name.trim() ||
    !Number.isInteger(daily_quota) ||
    daily_quota < 0 ||
    daily_quota > 2147483647
  )
    throw new RangeError("Invalid pipeline settings");
  return { name, hint, daily_quota };
}
/** Projections exclude customer details and executable workflow actions.
 * For uncertain results retry the exact input with the same key and revision.
 */
export class CrmPipelineDesign extends ServiceApi {
  list(options?: RequestOptions) {
    return this.client.get<CrmApiResponse<SalesPipelineDesign[]>>(
      base + "/design",
      undefined,
      options,
    );
  }
  read(id: string, options?: RequestOptions) {
    return this.client.get<CrmApiResponse<SalesPipelineDesign>>(
      path(id) + "/design",
      undefined,
      options,
    );
  }
  create(
    input: SalesPipelineCreate,
    key: string,
    options?: RequestOptions<SalesPipelineCreate>,
  ) {
    const stages = input.stages.map(checkStage);
    if (
      !["lead", "deal"].includes(input.entity_type) ||
      stages.length > 100 ||
      !stages.some((s) => s.is_active && s.stage_type === "open") ||
      new Set(stages.map((s) => s.name.trim().toLowerCase())).size !==
        stages.length
    )
      throw new RangeError(
        "Expected distinct stages including an active open stage",
      );
    return this.client.post<Receipt, SalesPipelineCreate>(
      base + "/design",
      { ...settings(input), entity_type: input.entity_type, stages },
      command(key, null, options),
    );
  }
  revise(
    id: string,
    tag: string,
    input: SalesPipelineSettings,
    key: string,
    options?: RequestOptions<SalesPipelineSettings>,
  ) {
    if (typeof input.is_active !== "boolean")
      throw new TypeError("Expected active status");
    return this.client.patch<Receipt, SalesPipelineSettings>(
      path(id) + "/design",
      { ...settings(input), is_active: input.is_active },
      command(key, tag, options),
    );
  }
  archive(id: string, tag: string, key: string, options?: RequestOptions) {
    return this.client.delete<Receipt>(
      path(id) + "/design",
      command(key, tag, options),
    );
  }
  add(
    id: string,
    tag: string,
    input: SalesStageInput,
    key: string,
    options?: RequestOptions<SalesStageInput>,
  ) {
    return this.client.post<Receipt, SalesStageInput>(
      path(id) + "/stages",
      checkStage(input),
      command(key, tag, options),
    );
  }
  edit(
    id: string,
    stage: string,
    tag: string,
    input: SalesStageInput,
    key: string,
    options?: RequestOptions<SalesStageInput>,
  ) {
    return this.client.patch<Receipt, SalesStageInput>(
      path(id) + "/stages/" + validId(stage),
      checkStage(input),
      command(key, tag, options),
    );
  }
  remove(
    id: string,
    stage: string,
    tag: string,
    key: string,
    options?: RequestOptions,
  ) {
    return this.client.delete<Receipt>(
      path(id) + "/stages/" + validId(stage),
      command(key, tag, options),
    );
  }
  order(
    id: string,
    tag: string,
    ids: readonly string[],
    key: string,
    options?: RequestOptions<{ stages: string[] }>,
  ) {
    const stages = Array.from(ids, validId);
    if (
      !stages.length ||
      new Set(stages.map((s) => s.toLowerCase())).size !== stages.length
    )
      throw new RangeError("Stage IDs must be unique");
    return this.client.patch<Receipt, { stages: string[] }>(
      path(id) + "/order",
      { stages },
      command(key, tag, options),
    );
  }
}
