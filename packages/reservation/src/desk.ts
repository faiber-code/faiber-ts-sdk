import { ServiceApi, type RequestOptions } from "@faiber/sdk-core";
import type { ReservationSuccess } from "./contracts.types.js";
export type BookingStatus = "pending" | "confirmed" | "cancelled" | "completed";
export type BookingBasis = "created" | "start";
export interface BookingScope {
  provider_id?: number;
  service_id?: number;
  basis?: BookingBasis;
}
export interface BookingFilter extends BookingScope {
  /** Inclusive lower and exclusive upper bound, ISO 8601 with time zone. */
  from?: string;
  before?: string;
  status?: BookingStatus;
  search?: string;
  descending?: boolean;
  page?: number;
  size?: number;
}
export type BookingSearch = BookingFilter &
  ({ summary: true; user_id?: never } | { summary?: false; user_id?: string });
export interface BookingPage<T> {
  total: number;
  items: T[];
}
export interface BookingInterval {
  id: number;
  starts_at: string;
  ends_at: string;
  service_id: number;
  service: string;
  provider_id: number;
  provider: string;
}
export interface BookingRow extends BookingInterval {
  created_at: string;
  status: BookingStatus;
  time_slot_id: number;
  user_id?: string;
}
export interface BookingQueue extends BookingPage<BookingRow> {
  counts: Record<"all" | BookingStatus, number>;
}
export interface BookingDetail extends BookingRow {
  revision: string;
  updated_at: string;
  notes: string | null;
  user_id: string;
  history: Array<{
    event_id: number;
    event:
      | "created"
      | "confirmed"
      | "cancelled"
      | "moved"
      | "completed"
      | "edited";
    created_at: string;
    slot_id: number;
    starts_at: string;
    ends_at: string;
    provider: string;
    previous_slot_id: number | null;
    previous_start: string | null;
    previous_provider: string | null;
  }>;
}
export interface BookingReport {
  intervals: number;
  as_of: string;
  basis: BookingBasis;
  buckets: Array<{
    bucket: number;
    status: BookingStatus;
    total: number;
    minutes: number;
  }>;
}
export type BookingCatalogQuery = {
  active?: boolean;
  search?: string;
  page?: number;
  size?: number;
} & (
  | { kind: "provider"; service_id?: number }
  | { kind: "service"; service_id?: never }
);
export interface BookingLabel {
  id: number;
  name: string;
  is_active: boolean;
}
export interface BookingAvailability {
  service_id: number;
  provider_id?: number;
  from: string;
  before: string;
  page?: number;
  size?: number;
}
export interface BookingOffer extends BookingInterval {
  remaining: number;
  revision: string;
}
export interface OpeningQuery {
  /** Eight consecutive local midnights, each including its UTC offset. */
  edges: readonly string[];
  provider_id?: number;
  service_id?: number;
  day?: number;
  page?: number;
  size?: number;
}
export interface OpeningChoice extends BookingOffer {
  day: number;
  /** Zero-based position in this provider's daily offers for this service. */
  day_index: number;
}
export interface OpeningWeek extends BookingPage<OpeningChoice> {
  days: number[];
  selected_total: number;
  service: { id: number; name: string } | null;
  provider: { id: number; name: string } | null;
}
export interface OpeningDetail extends BookingOffer {
  unclaimed: number;
  movable: number;
  capacity: number;
  /** Different from the individual revision used when claiming a seat. */
  change_revision: string;
}
export interface OpeningReceipt {
  affected: number;
  id: number | null;
}
export interface BookingRequest {
  request_id: string;
}
export interface BookingCreate extends BookingRequest {
  time_slot_id: number;
  user_id: string;
  notes?: string | null;
}
export interface BookingMove extends BookingRequest {
  time_slot_id: number;
  slot_revision: string;
}
export type BookingEdit = BookingRequest &
  (
    | { status: "confirmed" | "completed"; notes?: string }
    | { notes: string; status?: never }
  );
export interface BookingReceipt {
  id: number;
  event_id: number;
  replayed: boolean;
}
export type BookingWeekday =
  | "monday"
  | "tuesday"
  | "wednesday"
  | "thursday"
  | "friday"
  | "saturday"
  | "sunday";
export interface BookingHours {
  day_of_week: BookingWeekday;
  start_time: string;
  end_time: string;
  is_active: boolean;
}
export interface ProviderHours extends BookingRequest {
  schedules: BookingHours[];
}
export interface ProviderPlan extends BookingLabel {
  revision: string;
  capacity: number;
  schedules: Array<BookingHours & { id: number }>;
  /** Null when the operator cannot read provider/service links. */
  services: Array<
    BookingLabel & { duration_minutes: number; buffer_minutes: number }
  > | null;
}
export interface ProviderLink extends BookingRequest {
  service_id: number;
  name: string;
}
export interface ProviderDates extends BookingRequest {
  service_id: number;
  from_date: string;
  to_date: string;
}
export interface ProviderForecast {
  provider_id: number;
  service_id: number;
  revision: string;
  slots: number;
  days: Array<{
    date: string;
    first: string;
    last: string;
    starts: number;
    slots: number;
    existing: number;
  }>;
}
export interface ProviderReceipt {
  provider_id: number;
  operation: "hours" | "generate" | "link" | "unlink";
  changed: number;
  replayed: boolean;
}

export type BookingResource = "providers" | "services";
export interface BookingDirectoryQuery {
  page?: number;
  size?: number;
  active?: boolean;
  search?: string;
}
export interface ProviderRecord {
  name: string;
  capacity: number;
  is_active: boolean;
  bio: string | null;
  user_id: string | null;
  avatar_url: string | null;
}
export interface ServiceRecord {
  name: string;
  duration_minutes: number;
  buffer_minutes: number;
  is_active: boolean;
  description: string | null;
  image_url: string | null;
}
export type BookingRecord<R extends BookingResource> = R extends "providers"
  ? ProviderRecord
  : ServiceRecord;
export type BookingEntry<R extends BookingResource> = BookingRecord<R> & {
  id: number;
  created_at: string;
  revision: string;
  unused: boolean;
};
export type BookingSummary<R extends BookingResource> = {
  id: number;
  name: string;
  revision: string;
  is_active: boolean;
} & (R extends "providers"
  ? { capacity: number }
  : { duration_minutes: number; buffer_minutes: number });
export type BookingDirectory<R extends BookingResource> = BookingPage<
  BookingSummary<R>
> & { counts: { active: number; paused: number } };
export interface BookingRecordRequest<R extends BookingResource>
  extends BookingRequest {
  record: BookingRecord<R>;
}
export interface BookingToggle extends BookingRequest {
  is_active: boolean;
}
export interface BookingRecordReceipt {
  id: number;
  resource: BookingResource;
  operation: "create" | "replace" | "toggle" | "remove";
  replayed: boolean;
}

function directory(kind: BookingResource, key?: number) {
  if (kind !== "providers" && kind !== "services")
    throw new TypeError("Unknown booking resource");
  return root + "/directory/" + kind + (key === undefined ? "" : "/" + id(key));
}
function validateRecord<R extends BookingResource>(
  kind: R,
  input: BookingRecordRequest<R>,
) {
  actor(input.request_id);
  const record = input.record;
  if (
    typeof record.name !== "string" ||
    !record.name.trim() ||
    Array.from(record.name.trim()).length > 200 ||
    typeof record.is_active !== "boolean"
  )
    throw new TypeError("Expected name and active status");
  if (kind === "providers" && "capacity" in record) {
    if (record.user_id != null) actor(record.user_id);
    if (
      !Number.isInteger(record.capacity) ||
      record.capacity < 1 ||
      record.capacity > 1000
    )
      throw new RangeError("Invalid provider capacity");
  } else if (kind === "services" && "duration_minutes" in record) {
    if (
      !Number.isInteger(record.duration_minutes) ||
      record.duration_minutes < 5 ||
      record.duration_minutes > 480 ||
      !Number.isInteger(record.buffer_minutes) ||
      record.buffer_minutes < 0 ||
      record.buffer_minutes > 120
    )
      throw new RangeError("Invalid service duration or buffer");
  } else throw new TypeError("Unexpected booking resource");
}
const root = "/api/v1/booking-desk";
function id(n: number) {
  if (!Number.isSafeInteger(n) || n <= 0)
    throw new RangeError("Invalid booking identifier");
  return n;
}
function proof(value: string) {
  if (!/^[a-f0-9]{64}$/.test(value))
    throw new TypeError("Invalid booking revision");
  return value;
}
function actor(value: string) {
  if (
    !/^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(value) ||
    /^0{8}(-0{4}){3}-0{12}$/.test(value)
  )
    throw new TypeError("Invalid request or account ID");
  return value;
}
function reviewed<T extends BookingRequest>(
  input: T,
  tag: string,
  options?: RequestOptions<T>,
): RequestOptions<T> {
  actor(input.request_id);
  return {
    ...options,
    headers: { ...options?.headers, "If-Match": '"' + proof(tag) + '"' },
  };
}
function instant(value: string) {
  if (
    !/(?:Z|[+-]\d\d:\d\d)$/i.test(value) ||
    !Number.isFinite(Date.parse(value))
  )
    throw new TypeError("Expected an ISO time with a zone");
  return Date.parse(value);
}
function range(from?: string, before?: string) {
  const a = from === undefined ? -Infinity : instant(from),
    b = before === undefined ? Infinity : instant(before);
  if (a >= b) throw new RangeError("Time bounds must be in increasing order");
}
function filters({
  provider_id,
  service_id,
  from,
  before,
  status,
  search,
  basis,
  descending,
  page,
  size,
}: BookingFilter) {
  range(from, before);
  return Object.fromEntries(
    Object.entries({
      provider_id,
      service_id,
      from,
      before,
      status,
      search,
      basis,
      descending,
      page,
      size,
    }).filter(([, v]) => v !== undefined),
  ) as BookingFilter;
}
function availability({
  service_id,
  provider_id,
  from,
  before,
  page,
  size,
}: BookingAvailability) {
  if (instant(before) - instant(from) > 35 * 86400000)
    throw new RangeError("Choose at most 35 days");
  range(from, before);
  return { service_id: id(service_id), provider_id, from, before, page, size };
}
function dates({ service_id, request_id, from_date, to_date }: ProviderDates) {
  if (
    ![from_date, to_date].every(
      (d) =>
        /^\d{4}-\d\d-\d\d$/.test(d) &&
        new Date(d).toISOString().slice(0, 10) === d,
    ) ||
    from_date > to_date ||
    Date.parse(to_date) - Date.parse(from_date) > 365 * 86400000
  )
    throw new RangeError("Invalid UTC date range");
  return {
    service_id: id(service_id),
    request_id: actor(request_id),
    from_date,
    to_date,
  };
}
function plan(provider: number) {
  return root + "/planning/" + id(provider);
}
/** Permission-checked scheduling, account search and optimistic concurrency.
 * Reuse the original request ID, body and revision after an uncertain result. */
export class BookingDesk extends ServiceApi {
  /** Display labels only. Requires reservation:reservation:list. */
  list(input: BookingFilter = {}, options?: RequestOptions) {
    return this.client.get<ReservationSuccess<BookingQueue>>(
      root,
      { ...filters(input) },
      options,
    );
  }
  /** Full reader search keeps account identifiers out of the URL. */
  search(input: BookingSearch = {}, options?: RequestOptions<BookingSearch>) {
    if (input.summary && input.user_id !== undefined)
      throw new TypeError("Account filters require full results");
    const body: BookingSearch = input.summary
      ? { ...filters(input), summary: true }
      : {
          ...filters(input),
          ...(input.user_id === undefined
            ? {}
            : { user_id: actor(input.user_id) }),
        };
    return this.client.post<ReservationSuccess<BookingQueue>, BookingSearch>(
      root + "/search",
      body,
      options,
    );
  }
  detail(booking: number, options?: RequestOptions) {
    return this.client.get<ReservationSuccess<BookingDetail>>(
      root + "/" + id(booking),
      undefined,
      options,
    );
  }
  statistics(
    edges: readonly string[],
    { provider_id, service_id, basis }: BookingScope = {},
    options?: RequestOptions,
  ) {
    if (
      edges.length < 2 ||
      edges.length > 101 ||
      !edges.every(
        (e, i) => instant(e) > (i ? instant(edges[i - 1]!) : -Infinity),
      ) ||
      instant(edges[edges.length - 1]!) - instant(edges[0]!) > 800 * 86400000
    )
      throw new RangeError("Invalid booking report boundaries");
    return this.client.get<ReservationSuccess<BookingReport>>(
      root + "/statistics",
      { edges: edges.join(","), provider_id, service_id, basis },
      options,
    );
  }
  catalog(input: BookingCatalogQuery, options?: RequestOptions) {
    const { kind, active, search, page, size } = input;
    return this.client.get<ReservationSuccess<BookingPage<BookingLabel>>>(
      root + "/catalog",
      {
        kind,
        active,
        search,
        page,
        size,
        service_id: kind === "provider" ? input.service_id : undefined,
      },
      options,
    );
  }
  slots(input: BookingAvailability, options?: RequestOptions) {
    return this.client.get<ReservationSuccess<BookingPage<BookingOffer>>>(
      root + "/slots",
      availability(input),
      options,
    );
  }
  /** Count times across services. Never add up seats from overlapping offers. */
  availability(
    { edges, provider_id, service_id, day, page, size }: OpeningQuery,
    options?: RequestOptions,
  ) {
    if (
      edges.length !== 8 ||
      !Array.from(edges).every((e, i) => {
        const current = instant(e);
        if (!i) return true;
        const hours = (current - instant(edges[i - 1]!)) / 3600000;
        return hours >= 20 && hours <= 28;
      }) ||
      (day !== undefined && (!Number.isInteger(day) || day < 0 || day > 6)) ||
      (page !== undefined && id(page) > 4294967295) ||
      (size !== undefined && id(size) > 100)
    )
      throw new RangeError("Invalid availability week");
    return this.client.get<ReservationSuccess<OpeningWeek>>(
      root + "/availability",
      {
        edges: edges.join(","),
        provider_id: provider_id === undefined ? undefined : id(provider_id),
        service_id: service_id === undefined ? undefined : id(service_id),
        day,
        page,
        size,
      },
      options,
    );
  }
  opening(slot: number, options?: RequestOptions) {
    return this.client.get<ReservationSuccess<OpeningDetail>>(
      root + "/availability/" + id(slot),
      undefined,
      options,
    );
  }
  /** Preserve duration and all historical seats. Requires a reviewed change_revision. */
  moveOpening(
    slot: number,
    tag: string,
    starts_at: string,
    options?: RequestOptions<{ starts_at: string }>,
  ) {
    instant(starts_at);
    return this.client.patch<ReservationSuccess<OpeningReceipt>, { starts_at: string }>(
      root + "/availability/" + id(slot),
      { starts_at },
      {
        ...options,
        headers: { ...options?.headers, "If-Match": '"' + proof(tag) + '"' },
      },
    );
  }
  withdrawOpening(slot: number, tag: string, options?: RequestOptions) {
    return this.client.delete<ReservationSuccess<OpeningReceipt>>(
      root + "/availability/" + id(slot),
      {
        ...options,
        headers: { ...options?.headers, "If-Match": '"' + proof(tag) + '"' },
      },
    );
  }
  alternatives(
    booking: number,
    input: BookingAvailability,
    options?: RequestOptions,
  ) {
    return this.client.get<ReservationSuccess<BookingPage<BookingOffer>>>(
      root + "/" + id(booking) + "/alternatives",
      availability(input),
      options,
    );
  }
  create(
    slotRevision: string,
    input: BookingCreate,
    options?: RequestOptions<BookingCreate>,
  ) {
    const { request_id, user_id, time_slot_id, notes } = input;
    return this.client.post<ReservationSuccess<BookingReceipt>, BookingCreate>(
      root,
      {
        request_id,
        user_id: actor(user_id),
        time_slot_id: id(time_slot_id),
        ...(notes === undefined ? {} : { notes }),
      },
      reviewed(input, slotRevision, options),
    );
  }
  revise(
    booking: number,
    revision: string,
    input: BookingEdit,
    options?: RequestOptions<BookingEdit>,
  ) {
    if (
      (input.status !== undefined &&
        input.status !== "completed" &&
        input.status !== "confirmed") ||
      (input.status === undefined && typeof input.notes !== "string")
    )
      throw new TypeError("Invalid status or empty edit");
    return this.client.patch<ReservationSuccess<BookingReceipt>, BookingEdit>(
      root + "/" + id(booking),
      input,
      reviewed(input, revision, options),
    );
  }
  move(
    booking: number,
    revision: string,
    input: BookingMove,
    options?: RequestOptions<BookingMove>,
  ) {
    id(input.time_slot_id);
    proof(input.slot_revision);
    return this.client.post<ReservationSuccess<BookingReceipt>, BookingMove>(
      root + "/" + id(booking) + "/move",
      input,
      reviewed(input, revision, options),
    );
  }
  cancel(
    booking: number,
    revision: string,
    input: BookingRequest,
    options?: RequestOptions<BookingRequest>,
  ) {
    return this.client.post<ReservationSuccess<BookingReceipt>, BookingRequest>(
      root + "/" + id(booking) + "/cancel",
      { request_id: input.request_id },
      reviewed(input, revision, options),
    );
  }
  planning(provider: number, options?: RequestOptions) {
    return this.client.get<ReservationSuccess<ProviderPlan>>(
      plan(provider),
      undefined,
      options,
    );
  }
  hours(
    provider: number,
    revision: string,
    input: ProviderHours,
    options?: RequestOptions<ProviderHours>,
  ) {
    return this.client.put<ReservationSuccess<ProviderReceipt>, ProviderHours>(
      plan(provider),
      input,
      reviewed(input, revision, options),
    );
  }
  link(
    provider: number,
    revision: string,
    input: ProviderLink,
    options?: RequestOptions<ProviderLink>,
  ) {
    id(input.service_id);
    return this.client.post<ReservationSuccess<ProviderReceipt>, ProviderLink>(
      plan(provider) + "/link",
      input,
      reviewed(input, revision, options),
    );
  }
  unlink(
    provider: number,
    revision: string,
    input: ProviderLink,
    options?: RequestOptions<ProviderLink>,
  ) {
    id(input.service_id);
    return this.client.post<ReservationSuccess<ProviderReceipt>, ProviderLink>(
      plan(provider) + "/unlink",
      input,
      reviewed(input, revision, options),
    );
  }
  /** Preview and generate require the exact same input including request_id. */
  preview(
    provider: number,
    input: ProviderDates,
    options?: RequestOptions<ProviderDates>,
  ) {
    return this.client.post<
      ReservationSuccess<ProviderForecast>,
      ProviderDates
    >(plan(provider) + "/preview", dates(input), options);
  }
  generate(
    provider: number,
    revision: string,
    input: ProviderDates,
    options?: RequestOptions<ProviderDates>,
  ) {
    return this.client.post<ReservationSuccess<ProviderReceipt>, ProviderDates>(
      plan(provider) + "/generate",
      dates(input),
      reviewed(input, revision, options),
    );
  }
  /** Catalog labels include the version for reviewing active-state changes. */
  directory<R extends BookingResource>(
    kind: R,
    { search, active, page, size }: BookingDirectoryQuery = {},
    options?: RequestOptions,
  ) {
    return this.client.get<ReservationSuccess<BookingDirectory<R>>>(
      directory(kind),
      { search, active, page, size },
      options,
    );
  }
  entry<R extends BookingResource>(
    kind: R,
    key: number,
    options?: RequestOptions,
  ) {
    return this.client.get<ReservationSuccess<BookingEntry<R>>>(
      directory(kind, key),
      undefined,
      options,
    );
  }
  add<R extends BookingResource>(
    kind: R,
    input: BookingRecordRequest<R>,
    options?: RequestOptions<BookingRecordRequest<R>>,
  ) {
    validateRecord(kind, input);
    return this.client.post<
      ReservationSuccess<BookingRecordReceipt>,
      BookingRecordRequest<R>
    >(directory(kind), input, options);
  }
  /** Complete replacement. Explicit null clears a description, image or account. */
  replace<R extends BookingResource>(
    kind: R,
    key: number,
    revision: string,
    input: BookingRecordRequest<R>,
    options?: RequestOptions<BookingRecordRequest<R>>,
  ) {
    validateRecord(kind, input);
    return this.client.put<
      ReservationSuccess<BookingRecordReceipt>,
      BookingRecordRequest<R>
    >(directory(kind, key), input, reviewed(input, revision, options));
  }
  toggle(
    kind: BookingResource,
    key: number,
    revision: string,
    input: BookingToggle,
    options?: RequestOptions<BookingToggle>,
  ) {
    if (typeof input.is_active !== "boolean")
      throw new TypeError("Active must be boolean");
    return this.client.patch<
      ReservationSuccess<BookingRecordReceipt>,
      BookingToggle
    >(
      directory(kind, key),
      { request_id: input.request_id, is_active: input.is_active },
      reviewed(input, revision, options),
    );
  }
  /** Remove unreferenced records only. Use toggle to pause an in-use service. */
  remove(
    kind: BookingResource,
    key: number,
    revision: string,
    input: BookingRequest,
    options?: RequestOptions<BookingRequest>,
  ) {
    return this.client.post<
      ReservationSuccess<BookingRecordReceipt>,
      BookingRequest
    >(
      directory(kind, key) + "/remove",
      { request_id: input.request_id },
      reviewed(input, revision, options),
    );
  }
}
