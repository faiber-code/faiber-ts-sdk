import { ServiceApi, type RequestOptions } from "@faiber/sdk-core";
import type { CrmApiResponse } from "./types.js";
import type { CrmAiMode } from "./contracts.types.js";
import type { ApiUpdateWorkspacePatchResponse } from "./operations.types.js";
import { command, dateWindow, instant, validId } from "./commands.js";
const path = "/api/v1/automation/monitor/";
const settings = "/api/v1/workspace/settings";
const actions = ["waiting", "success", "attention", "cancelled"] as const;
export type MonitorOutcome = (typeof actions)[number];
export type MonitorKind = "jobs" | "deliveries";
export type MonitorStatus =
  | "queued"
  | "pending"
  | "running"
  | "delivering"
  | "succeeded"
  | "delivered"
  | "failed"
  | "dead_letter"
  | "cancelled";
export type MonitorCategory = "delivery" | "insight" | "background";
export type MonitorIssue =
  | "policy_changed"
  | "report_unavailable"
  | "provider_unavailable"
  | "request_rejected"
  | "outcome_unknown"
  | "cancelled_by_user"
  | "unavailable";
export interface MonitorPage {
  kind: MonitorKind;
  limit?: number;
  cursor?: string;
  outcome?: MonitorOutcome;
  from?: string;
  before?: string;
}
export interface MonitorFilter extends MonitorPage {
  subscription_id?: string;
}
export interface MonitorIndexRow {
  id: string;
  at: string;
  category: MonitorCategory;
  status: MonitorStatus;
  summary: null;
}
export interface JobSummary {
  attempts: number;
  max_attempts: number;
}
export interface DeliverySummary {
  attempts: number;
  name: string;
  subscription_id: string;
  event: string | null;
}
type Row = Omit<MonitorIndexRow, "category" | "summary">;
export type MonitorJob = Row & {
  category: "insight" | "background";
  summary: JobSummary;
};
export type MonitorDelivery = Row & {
  category: "delivery";
  summary: DeliverySummary;
};
export type MonitorRow = MonitorJob | MonitorDelivery;
export type MonitorDetail =
  | (MonitorJob & {
      detail: {
        revision: string;
        report_id?: string | null;
        updated_at: string;
        next_attempt_at: string | null;
        reason: MonitorIssue | null;
      };
    })
  | (MonitorDelivery & {
      detail: {
        response_status: number | null;
        delivered_at: string | null;
        next_attempt_at: string | null;
        is_active: boolean;
      };
    });
export interface MonitorBucket extends Record<MonitorOutcome, number> {
  total: number;
  from: string;
  before: string;
}
export interface MonitorDestination {
  id: string;
  name: string;
  is_active: boolean;
  revision: string;
  updated_at: string;
}
export interface MonitorPreferences {
  name: string;
  locale: string;
  timezone: string;
  currency: string;
  agentic_enabled: boolean;
  ai_mode: CrmAiMode;
  version: number;
}
export interface MonitorSettings extends MonitorPreferences {
  owner_ready: boolean;
}
export interface MonitorRevision {
  revision: string;
}
export interface MonitorUpdate extends MonitorRevision {
  is_active: boolean;
}
export interface MonitorReceipt {
  id: string;
  operation: "updated";
  is_active: boolean;
}
export interface CancellationReceipt {
  id: string;
  operation: "cancelled";
}
type Page<T> = CrmApiResponse<{ items: T[]; next_cursor: string | null }>;
function scope(kind: MonitorKind, subscription?: string) {
  if (
    (kind !== "jobs" && kind !== "deliveries") ||
    (kind === "jobs" && subscription !== undefined)
  )
    throw new TypeError("Select jobs or a delivery destination");
  return {
    kind,
    ...(subscription === undefined
      ? {}
      : { subscription_id: validId(subscription) }),
  };
}
function params(q: MonitorFilter, read: boolean) {
  const { kind, subscription_id, limit, cursor, from, before, outcome } = q;
  if (!read && subscription_id !== undefined)
    throw new TypeError("A destination filter requires read access");
  if (
    limit !== undefined &&
    (!Number.isInteger(limit) || limit < 1 || limit > 100)
  )
    throw new RangeError("Expected 1 to 100 records");
  if (
    outcome !== undefined &&
    (!actions.includes(outcome) ||
      (kind === "deliveries" && outcome === "cancelled"))
  )
    throw new TypeError("Invalid status group");
  if (
    (from === undefined) !== (before === undefined) ||
    (from !== undefined &&
      before !== undefined &&
      instant(from) >= instant(before))
  )
    throw new RangeError("Specify a half-open date range");
  return {
    ...scope(kind, subscription_id),
    ...(cursor === undefined ? {} : { cursor: validId(cursor) }),
    ...(limit === undefined ? {} : { limit }),
    ...(from === undefined ? {} : { from, before }),
    ...(outcome === undefined ? {} : { outcome }),
  };
}
function tag(value: string) {
  if (typeof value !== "string" || !/^[a-f0-9]{64}$/.test(value))
    throw new TypeError("Expected a status revision");
  return value;
}

/** Separate projections for operators who can list, inspect or measure CRM work. */
export class CrmAutomationMonitor extends ServiceApi {
  settings(options?: RequestOptions) {
    return this.client.get<CrmApiResponse<MonitorSettings>>(
      settings,
      undefined,
      options,
    );
  }
  save(
    input: MonitorPreferences,
    key: string,
    options?: RequestOptions<MonitorPreferences>,
  ) {
    const {
      name,
      timezone,
      locale,
      ai_mode,
      agentic_enabled,
      currency,
      version,
    } = input;
    if (
      !name.trim() ||
      [...name].length > 180 ||
      /[\u0000-\u001f]/.test(name) ||
      !Number.isSafeInteger(version) ||
      version < 1 ||
      typeof agentic_enabled !== "boolean" ||
      !/^[a-z]{2,8}(-[a-z0-9]{1,8})*$/i.test(locale) ||
      locale.length > 35 ||
      !/^[A-Z]{3}$/.test(currency) ||
      !timezone.trim() ||
      timezone.length > 80 ||
      !["off", "approval_required", "bounded_auto", "advisory"].includes(
        ai_mode,
      )
    )
      throw new RangeError("Invalid CRM preferences");
    return this.client.patch<
      ApiUpdateWorkspacePatchResponse,
      MonitorPreferences
    >(
      settings,
      {
        name: name.trim(),
        locale,
        timezone,
        currency,
        ai_mode,
        agentic_enabled,
        version,
      },
      command(key, null, options),
    );
  }
  list(q: MonitorPage, options?: RequestOptions) {
    return this.client.get<Page<MonitorIndexRow>>(
      path + "list",
      params(q, false),
      options,
    );
  }
  records(q: MonitorFilter, options?: RequestOptions) {
    return this.client.get<Page<MonitorRow>>(
      path + "records",
      params(q, true),
      options,
    );
  }
  detail(kind: MonitorKind, id: string, options?: RequestOptions) {
    return this.client.get<CrmApiResponse<MonitorDetail>>(
      path + "records/" + validId(id),
      scope(kind),
      options,
    );
  }
  statistics(
    q: {
      kind: MonitorKind;
      edges: readonly string[];
      subscription_id?: string;
    },
    options?: RequestOptions,
  ) {
    return this.client.get<CrmApiResponse<MonitorBucket[]>>(
      path + "statistics",
      { ...scope(q.kind, q.subscription_id), edges: dateWindow(q.edges) },
      options,
    );
  }
  subscriptions(options?: RequestOptions) {
    return this.client.get<CrmApiResponse<MonitorDestination[]>>(
      path + "subscriptions",
      undefined,
      options,
    );
  }
  setActive(
    id: string,
    { revision, is_active }: MonitorUpdate,
    key: string,
    options?: RequestOptions<MonitorUpdate>,
  ) {
    if (typeof is_active !== "boolean")
      throw new TypeError("Expected a subscription status");
    return this.client.patch<CrmApiResponse<MonitorReceipt>, MonitorUpdate>(
      path + "subscriptions/" + validId(id),
      { revision: tag(revision), is_active },
      command(key, null, options),
    );
  }
  cancel(
    id: string,
    revision: string,
    key: string,
    options?: RequestOptions<MonitorRevision>,
  ) {
    return this.client.post<
      CrmApiResponse<CancellationReceipt>,
      MonitorRevision
    >(
      path + "jobs/" + validId(id) + "/cancel",
      { revision: tag(revision) },
      command(key, null, options),
    );
  }
}
