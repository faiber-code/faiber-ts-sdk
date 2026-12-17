import { dateWindow, instant } from "./commands.js";
import { ServiceApi, type RequestOptions } from "@faiber/sdk-core";
import type { CrmApiResponse } from "./types.js";
import { command, validId } from "./commands.js";
const path = "/api/v1/acquisition";
const states = ["draft", "active", "paused", "completed", "archived"] as const;
export type AcquisitionStatus = (typeof states)[number];
export interface AcquisitionSourceInput {
  name: string;
  slug: string;
  channel: string;
  is_active: boolean;
}
export interface AcquisitionCampaignInput {
  name: string;
  slug: string;
  source_id: string | null;
  status: AcquisitionStatus;
  starts_at: string | null;
  ends_at: string | null;
  /** Exact amounts in the indicated currency. No grouping or exponent. */
  budget: string | null;
  actual_cost: string | null;
  currency: string;
}
export type AcquisitionInput =
  | ({ kind: "source" } & AcquisitionSourceInput)
  | ({ kind: "campaign" } & AcquisitionCampaignInput);
export interface AcquisitionSource extends AcquisitionSourceInput {
  id: string;
  revision: string;
}
export interface AcquisitionCampaign extends AcquisitionCampaignInput {
  id: string;
  revision: string;
}
export interface AcquisitionCatalogue {
  sources: AcquisitionSource[];
  campaigns: AcquisitionCampaign[];
}
export interface AcquisitionFilters {
  source_id?: string;
  campaign_id?: string;
}
export interface AcquisitionCounts {
  id: string;
  total: number;
  qualified: number;
}
export interface AcquisitionBucket {
  from: string;
  before: string;
  total: number;
  attributed: number;
  qualified: number;
}
export interface AcquisitionStatistics {
  mine: boolean;
  buckets: AcquisitionBucket[];
  /** Without marketing read access, only the time buckets are returned. */
  sources: AcquisitionCounts[] | null;
  campaigns: AcquisitionCounts[] | null;
}
export interface AcquisitionReceipt {
  id: string;
  kind: AcquisitionInput["kind"];
  operation: "created" | "updated";
}
export interface LeadAttribution {
  version: number;
  source_id: string | null;
  campaign_id: string | null;
  clear: boolean;
}
export interface LeadAttributionReceipt extends Omit<LeadAttribution, "clear"> {
  id: string;
  kind: "lead";
  operation: "attributed";
}
type Receipt = CrmApiResponse<AcquisitionReceipt>;
function text(value: string, max: number) {
  if (
    typeof value !== "string" ||
    !value.trim() ||
    [...value].length > max ||
    /[\u0000-\u001f\u007f-\u009f]/.test(value)
  )
    throw new RangeError("Invalid acquisition label");
  return value.trim();
}
function amount(value: string | null) {
  if (
    value !== null &&
    (typeof value !== "string" || !/^\d{1,18}(?:\.\d{1,2})?$/.test(value))
  )
    throw new RangeError(
      "Expected a nonnegative amount with up to two decimals",
    );
  return value;
}
function optionalId(value: string | null) {
  return value === null ? null : validId(value);
}
function input(row: AcquisitionInput, create: boolean): AcquisitionInput {
  const { kind, slug } = row;
  const name = text(row.name, 180);
  if (
    typeof slug !== "string" ||
    !slug.trim() ||
    (create && !/^[a-z0-9][a-z0-9._-]{0,95}$/i.test(slug))
  )
    throw new RangeError("Expected a stable acquisition key");
  if (kind === "source") {
    if (typeof row.is_active !== "boolean")
      throw new TypeError("Expected a source status");
    return {
      kind,
      name,
      slug,
      channel: text(row.channel, 80),
      is_active: row.is_active,
    };
  }
  if (
    kind !== "campaign" ||
    !states.includes(row.status) ||
    !/^[A-Z]{3}$/.test(row.currency)
  )
    throw new RangeError("Invalid campaign status or currency");
  const { source_id, starts_at, ends_at, currency, status } = row;
  if (
    (starts_at === null ? -Infinity : instant(starts_at)) >=
    (ends_at === null ? Infinity : instant(ends_at))
  )
    throw new RangeError("End must follow start");
  return {
    kind,
    name,
    slug,
    status,
    source_id: optionalId(source_id),
    starts_at,
    ends_at,
    currency,
    budget: amount(row.budget),
    actual_cost: amount(row.actual_cost),
  };
}

/** Lead attribution is independent of message delivery. Mutations are replayable by the same actor with the same input and key. */
export class CrmAcquisition extends ServiceApi {
  catalogue(options?: RequestOptions) {
    return this.client.get<CrmApiResponse<AcquisitionCatalogue>>(
      path,
      undefined,
      options,
    );
  }
  /** Edges describe equal counts of comparison and current periods. Bounds are half-open. */
  statistics(
    edges: readonly string[],
    filters: AcquisitionFilters = {},
    options?: RequestOptions,
  ) {
    const { source_id, campaign_id } = filters;
    return this.client.get<CrmApiResponse<AcquisitionStatistics>>(
      path + "/statistics",
      {
        edges: dateWindow(edges),
        ...(source_id === undefined ? {} : { source_id: validId(source_id) }),
        ...(campaign_id === undefined
          ? {}
          : { campaign_id: validId(campaign_id) }),
      },
      options,
    );
  }
  create(
    row: AcquisitionInput,
    key: string,
    options?: RequestOptions<AcquisitionInput>,
  ) {
    return this.client.post<Receipt, AcquisitionInput>(
      path,
      input(row, true),
      command(key, null, options),
    );
  }
  revise(
    id: string,
    revision: string,
    row: AcquisitionInput,
    key: string,
    options?: RequestOptions<AcquisitionInput>,
  ) {
    return this.client.patch<Receipt, AcquisitionInput>(
      path + "/" + validId(id),
      input(row, false),
      command(key, revision, options),
    );
  }
  assign(
    id: string,
    { version, source_id, campaign_id, clear }: LeadAttribution,
    key: string,
    options?: RequestOptions<LeadAttribution>,
  ) {
    if (
      !Number.isSafeInteger(version) ||
      version < 1 ||
      clear !== (source_id === null && campaign_id === null)
    )
      throw new RangeError(
        "Expected a lead version and an explicit assignment or removal",
      );
    return this.client.patch<
      CrmApiResponse<LeadAttributionReceipt>,
      LeadAttribution
    >(
      "/api/v1/leads/" + validId(id) + "/attribution",
      {
        version,
        source_id: optionalId(source_id),
        campaign_id: optionalId(campaign_id),
        clear,
      },
      command(key, null, options),
    );
  }
}
