import { ServiceApi, type RequestOptions } from "@faiber/sdk-core";

export type FulfillmentStage =
  | "review"
  | "preparing"
  | "packed"
  | "dispatched"
  | "complete"
  | "cancelled";
export type OrderPaymentFilter =
  | "manual"
  | "quoted"
  | "reserved"
  | "awaiting_payment"
  | "paid"
  | "payment_failed"
  | "paid_review_required"
  | "cancelled"
  | "other";
export type BalanceLevel = "low" | "emptyStock" | "healthy" | "broken";
export type ReportStates = {
  orders: FulfillmentStage;
  products: "active" | "inactive";
  posts: "active" | "inactive";
  movements: "IN" | "OUT" | "ADJUST" | "other";
  submissions: "new" | "done" | "closed" | "other";
  editorial:
    | "published"
    | "review"
    | "draft"
    | "scheduled"
    | "archived"
    | "other";
};
export type CalendarReportKey = keyof ReportStates;
export type CalendarReport<T extends CalendarReportKey> = {
  report: T;
  basis: "created_at";
  intervals: number;
  /** Bins are half-open, zero based, and sparse. State is the current state. */
  buckets: Array<
    {
      bucket: number;
      count: number;
      state: ReportStates[T];
    } & (T extends "orders" ? { paid_orders: number; paid_irr: string } : {})
  >;
};

export interface InventoryReport {
  threshold: number;
  warehouses: number;
  placements: number;
  variants: number;
  levels: Record<BalanceLevel, number>;
  /** Decimal integer strings. Totals exclude inconsistent rows. */
  quantity: string;
  available: string;
  reserved: string;
}
type Page = { page?: number; per_page?: number };
export type OrderQueueFilters = Page & {
  stage?: FulfillmentStage;
  from?: string;
  before?: string;
};
export type OrderSearchFilters = OrderQueueFilters & {
  search?: string;
  buyer?: string;
  payment?: OrderPaymentFilter;
};
export interface OrderListEntry {
  id: string;
  stage: FulfillmentStage;
  created_at: string;
}
export interface OrderSearchEntry extends OrderListEntry {
  user_id: string;
  payment: OrderPaymentFilter;
  amount: string;
  quantity: string | null;
  recipient: string | null;
}
export interface OrderQueuePage<T extends OrderListEntry> {
  page_number: number;
  page_size: number;
  total_items: number;
  stages: Partial<Record<FulfillmentStage, number>>;
  items: T[];
}
export type StockIndexFilters = Page & {
  matrix?: boolean;
  warehouse_page?: number;
  search?: string;
  variant_id?: string;
  warehouse_id?: string;
  level?: BalanceLevel;
  threshold?: number;
};
export interface StockIndexEntry {
  id: string;
  warehouse_id: string;
  warehouse_name: string;
  variant_id: string;
  product_name: string | null;
  product_id: string | null;
  variant_name: string | null;
  level: BalanceLevel;
  priority: number;
  quantity: number;
  reserved: number;
  available: number;
}
export interface StockIndexPage {
  page_number: number;
  page_size: number;
  total_items: number;
  total_locations: number;
  warehouse_page: number;
  warehouse_page_size: number;
  locations: { id: string; name: string }[];
  /** Matrix slots identify variants. In list mode each slot is a placement. */
  rows: {
    slot: string;
    product_name: string | null;
    variant_name: string | null;
  }[];
  levels: Partial<Record<BalanceLevel, number>>;
  items: StockIndexEntry[];
}
const base = "/api/v1/manage";
const queue = base + "/order-queue";
function publicFilters({
  stage,
  from,
  before,
  page,
  per_page,
}: OrderQueueFilters): OrderQueueFilters {
  return {
    ...(stage !== undefined ? { stage } : {}),
    ...(from !== undefined ? { from } : {}),
    ...(before !== undefined ? { before } : {}),
    ...(page !== undefined ? { page } : {}),
    ...(per_page !== undefined ? { per_page } : {}),
  };
}
export class ModulesReportsApi extends ServiceApi {
  /** Requires the corresponding resource's statistics permission.
   * For orders only paid, non-cancelled storefront totals are in IRR. */
  activity<T extends CalendarReportKey>(
    key: T,
    edges: readonly string[],
    options?: RequestOptions,
  ) {
    if (
      ![
        "orders",
        "products",
        "posts",
        "movements",
        "editorial",
        "submissions",
      ].includes(key)
    )
      throw new TypeError("Unknown report.");
    const times = edges.map((edge) =>
      typeof edge === "string" &&
      /^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.\d+)?(?:Z|[+-]\d\d:\d\d)$/.test(edge)
        ? Date.parse(edge)
        : NaN,
    );
    if (
      times.length < 2 ||
      times.length > 101 ||
      times.some(
        (m, index) =>
          !Number.isFinite(m) || (index > 0 && m - times[index - 1]! < 60000),
      ) ||
      times[times.length - 1]! - times[0]! > 750 * 86400000
    )
      throw new RangeError("Invalid calendar boundaries.");
    return this.client.get<CalendarReport<T>>(
      base + "/reports/" + key,
      { edges: edges.join(",") },
      options,
    );
  }
  stockSummary(threshold = 5, options?: RequestOptions) {
    if (
      !Number.isSafeInteger(threshold) ||
      threshold < 0 ||
      threshold > 10_000_000
    )
      throw new RangeError("Invalid threshold.");
    return this.client.get<InventoryReport>(
      base + "/reports/inventory",
      { threshold },
      options,
    );
  }
  /** List-only metadata under order:list. No customer fields or private filters. */
  listOrders(filters: OrderQueueFilters = {}, options?: RequestOptions) {
    return this.client.get<OrderQueuePage<OrderListEntry>>(
      queue,
      publicFilters(filters),
      options,
    );
  }
  /** Requires order:read. Free-text searches stay in the request body. */
  searchOrders(
    filters: OrderSearchFilters = {},
    options?: RequestOptions<OrderSearchFilters>,
  ) {
    const { search, buyer, payment } = filters;
    return this.client.post<
      OrderQueuePage<OrderSearchEntry>,
      OrderSearchFilters
    >(
      queue,
      {
        ...publicFilters(filters),
        ...(search !== undefined ? { search } : {}),
        ...(buyer !== undefined ? { buyer } : {}),
        ...(payment !== undefined ? { payment } : {}),
      },
      options,
    );
  }
  /** Lightweight, recipient-free activity under order:read. */
  orderActivity(
    filters: OrderQueueFilters = {},
    options?: RequestOptions<OrderQueueFilters & { summary: true }>,
  ) {
    return this.client.post<
      OrderQueuePage<OrderListEntry>,
      OrderQueueFilters & { summary: true }
    >(queue, { ...publicFilters(filters), summary: true }, options);
  }
  /** Requires inventory:read. Product labels additionally require product:read. */
  stockIndex(
    filters: StockIndexFilters = {},
    options?: RequestOptions<StockIndexFilters>,
  ) {
    return this.client.post<StockIndexPage, StockIndexFilters>(
      base + "/stock-index",
      filters,
      options,
    );
  }
}
