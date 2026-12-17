import type { RequestOptions } from "@faiber/sdk-core";
export const validId = (id: string) => {
  if (
    !/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i.test(id) ||
    /^0{8}(-0{4}){3}-0{12}$/.test(id)
  )
    throw new TypeError("Expected a CRM identifier");
  return id;
};
export function command<T>(
  key: string,
  revision: string | null,
  options?: RequestOptions<T>,
) {
  if (
    typeof key !== "string" ||
    !key.trim() ||
    key.length > 128 ||
    /[\r\n]/.test(key)
  )
    throw new TypeError("Expected an operation key");
  if (revision !== null && !/^[a-f0-9]{64}$/.test(revision))
    throw new TypeError("Expected a valid CRM revision");
  return {
    ...options,
    headers: {
      ...options?.headers,
      "Idempotency-Key": key,
      ...(revision === null ? {} : { "If-Match": '"' + revision + '"' }),
    },
  };
}

export function instant(value: string) {
  const seconds = Date.parse(value);
  if (
    typeof value !== "string" ||
    !/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.\d{1,9})?(Z|[+-]\d\d:\d\d)$/.test(
      value,
    ) ||
    !Number.isFinite(seconds) ||
    seconds < 0
  )
    throw new RangeError("Expected an ISO instant");
  return seconds;
}

export function dateWindow(edges: readonly string[]) {
  const times = Array.from(edges, instant);
  if (
    times.length < 3 ||
    times.length > 101 ||
    times.length % 2 === 0 ||
    times.some((t, i) => i > 0 && t <= times[i - 1]!)
  )
    throw new RangeError("Expected ordered comparison and current periods");

  if (edges.some((v) => /\.\d{6}[1-9]|\.\d{7}[1-9]|\.\d{8}[1-9]/.test(v)))
    throw new RangeError("Sub-microsecond precision is unsupported");
  return edges.join(",");
}
