/** Sparse activity counts. An absent bucket is zero only for a successful report. */
export interface ActivityReport<Metric extends string> {
  intervals: number;
  buckets: Array<{ metric: Metric; bucket: number; total: number }>;
}

/** Send exact [start,end) calendar boundaries. Local midnights can be 23 or 25 hours apart. */
export function activityEdges(edges: readonly (string | Date)[]): string {
  if (!Array.isArray(edges) || edges.length < 2 || edges.length > 101) {
    throw new RangeError("Activity reports require 2 to 101 boundaries");
  }
  let previous = -Infinity;
  let first = 0;
  return Array.from(edges, (value, index) => {
    if (typeof value === "string") {
      const match = /^(\d{4}-\d{2}-\d{2})T(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d{1,3})?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)$/.exec(value);
      if (!match?.[1] || !Number.isFinite(Date.parse(match[1])) ||
          new Date(match[1]).toISOString().slice(0, 10) !== match[1]) {
        throw new RangeError("Use full ISO date-times with a time zone");
      }
    } else if (!(value instanceof Date)) {
      throw new TypeError("Expected an ISO date-time or Date");
    }
    const at = typeof value === "string" ? new Date(value) : value;
    const time = at.valueOf();
    if (index === 0) first = time;
    if (!Number.isFinite(time) || at.getUTCFullYear() < 1 || at.getUTCFullYear() > 9999 ||
        time <= previous || time - first > 800 * 86400000) {
      throw new RangeError("Expected increasing boundaries within 800 days");
    }
    previous = time;
    return at.toISOString();
  }).join(",");
}
