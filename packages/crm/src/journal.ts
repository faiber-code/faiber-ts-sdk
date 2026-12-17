import { ServiceApi, type RequestOptions } from "@faiber/sdk-core";
import type { CrmApiResponse } from "./types.js";
const kinds = [
  "call",
  "email",
  "meeting",
  "demo",
  "message",
  "note",
  "stage_change",
  "assignment",
  "system",
] as const;
const directions = ["inbound", "outbound", "internal"] as const;
const links = ["lead", "deal", "contact", "company", "none"] as const;
export type SalesActivityKind = (typeof kinds)[number];
export type SalesActivityDirection = (typeof directions)[number];
export type SalesActivityLink = (typeof links)[number];
export interface SalesActivityFilters {
  kind?: SalesActivityKind;
  link?: SalesActivityLink;
  record_id?: string;
  direction?: SalesActivityDirection;
  mine?: boolean;
  from?: string;
  before?: string;
}
export interface SalesActivitySearch extends SalesActivityFilters {
  query?: string;
}
export interface SalesActivityPage<F = SalesActivitySearch> {
  filters?: F;
  cursor?: string;
  limit?: number;
}
export interface SalesActivityIndexRow {
  id: string;
  kind: SalesActivityKind;
  direction: SalesActivityDirection | null;
  mine: boolean;
  at: string;
  links: Partial<
    Record<Exclude<SalesActivityLink, "none">, { id: string; name: string }>
  >;
}
export interface SalesActivityRow extends SalesActivityIndexRow {
  subject: string | null;
}
export interface SalesActivityDetail extends SalesActivityRow {
  duration_seconds: number | null;
  outcome: string | null;
  body: string | null;
  from_stage: string | null;
  to_stage: string | null;
}
export interface SalesActivitySummaryInput {
  edges: readonly string[];
  filters?: Omit<SalesActivitySearch, "from" | "before">;
}
export interface SalesActivityBucket {
  from: string;
  before: string;
  total: number;
  inbound: number;
  outbound: number;
  stage_changes: number;
}
export interface SalesActivityResults<T> {
  items: T[];
  next_cursor: string | null;
}
type Page<T> = CrmApiResponse<SalesActivityResults<T>>;
const base = "/api/v1/activities/";
function id(value: string) {
  if (
    !/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i.test(value) ||
    /^0{8}(-0{4}){3}-0{12}$/.test(value)
  )
    throw new TypeError("Expected an activity ID");
  return value;
}
function instant(value: string) {
  const t = Date.parse(value);
  if (
    !Number.isFinite(t) ||
    t < 0 ||
    t >= 253402300800000 ||
    !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d{1,9})?(Z|[+-]\d\d:\d\d)$/.test(
      value,
    )
  )
    throw new TypeError("Expected an RFC3339 timestamp");
  return t;
}
function filters(
  {
    kind,
    link,
    record_id,
    direction,
    mine,
    from,
    before,
    query,
  }: SalesActivitySearch = {},
  privateText = true,
  window = true,
) {
  if (
    (kind !== undefined && !kinds.includes(kind)) ||
    (link !== undefined && !links.includes(link)) ||
    (record_id !== undefined && (!link || link === "none")) ||
    (direction !== undefined && !directions.includes(direction)) ||
    (mine !== undefined && typeof mine !== "boolean") ||
    (query !== undefined &&
      (!privateText ||
        typeof query !== "string" ||
        [...query].length > 160 ||
        /[\u0000-\u001f]/.test(query))) ||
    (!window && (from !== undefined || before !== undefined))
  )
    throw new TypeError("Invalid activity filters");
  const low = from === undefined ? -Infinity : instant(from),
    high = before === undefined ? Infinity : instant(before);
  if (low >= high) throw new RangeError("Invalid activity window");
  return {
    ...(kind === undefined ? {} : { kind }),
    ...(link === undefined ? {} : { link }),
    ...(record_id === undefined ? {} : { record_id: id(record_id) }),
    ...(direction === undefined ? {} : { direction }),
    ...(mine === undefined ? {} : { mine }),
    ...(from === undefined ? {} : { from }),
    ...(before === undefined ? {} : { before }),
    ...(query?.trim() ? { query: query.trim() } : {}),
  };
}
function input(
  { filters: where, cursor, limit }: SalesActivityPage,
  read: boolean,
) {
  if (
    limit !== undefined &&
    (!Number.isInteger(limit) || limit < 1 || limit > 100)
  )
    throw new RangeError("Invalid activity count");
  return {
    filters: filters(where, read),
    ...(cursor === undefined ? {} : { cursor: id(cursor) }),
    ...(limit === undefined ? {} : { limit }),
  };
}
/** The activity index omits notes, outcomes and subjects. Search terms
 * on the read endpoint travel in a request body, never in the URL. */
export class CrmActivityJournal extends ServiceApi {
  list(
    page: SalesActivityPage<SalesActivityFilters> = {},
    options?: RequestOptions<SalesActivityPage<SalesActivityFilters>>,
  ) {
    return this.client.post<
      Page<SalesActivityIndexRow>,
      SalesActivityPage<SalesActivityFilters>
    >(base + "index", input(page, false), options);
  }
  search(
    page: SalesActivityPage = {},
    options?: RequestOptions<SalesActivityPage>,
  ) {
    return this.client.post<Page<SalesActivityRow>, SalesActivityPage>(
      base + "search",
      input(page, true),
      options,
    );
  }
  read(key: string, options?: RequestOptions) {
    return this.client.get<CrmApiResponse<SalesActivityDetail>>(
      base + id(key),
      undefined,
      options,
    );
  }
  /** Requires activity:statistics. Subject filtering also requires activity:read.
   * Each bucket includes the lower boundary and excludes the upper boundary. */
  statistics(
    { edges, filters: where }: SalesActivitySummaryInput,
    options?: RequestOptions<SalesActivitySummaryInput>,
  ) {
    if (
      !Array.isArray(edges) ||
      edges.length < 2 ||
      edges.length > 101 ||
      edges.map(instant).some((n, i, a) => i > 0 && n <= a[i - 1]!)
    )
      throw new RangeError("Expected 2–101 increasing activity boundaries");
    return this.client.post<
      CrmApiResponse<SalesActivityBucket[]>,
      SalesActivitySummaryInput
    >(
      base + "statistics",
      { filters: filters(where, true, false), edges: [...edges] },
      options,
    );
  }
}
