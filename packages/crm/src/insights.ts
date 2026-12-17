export type SalesReportScope = "workspace" | "mine";
export type SalesMeasure = "leads" | "deals" | "won" | "lost" | "completed" | "activities";
export interface SalesForecast {
    pipeline_id: string | null;
    stage_id: string | null;
    total: number;
    /** Amounts are exact decimals. Unrecognized units contribute a count only. */
    currency: string | null;
    amount: string | null;
    weighted: string | null;
}
export interface SalesInsights {
    scope: SalesReportScope;
    intervals: number;
    as_of: string;
    buckets: {bucket: number; kind: SalesMeasure; total: number}[];
    forecast: SalesForecast[];
    tasks: {open: number; overdue: number; next_day: number; unscheduled: number};
}
export interface SalesInsightsResponse {
    data: SalesInsights;
    meta: {request_id: string};
}
