import {ServiceApi, type ApiEnvelope, type RequestOptions} from "@faiber/sdk-core";

export type StatementKind = "Deposit" | "Withdraw" | "Refund";
export interface BankListFilters {
    page?: number;
    size?: number;
    /** Entry ID fragment or exact unsigned decimal amount. */
    q?: string;
    kind?: StatementKind;
    /** Inclusive start and exclusive end. Always pass the pair with explicit offsets. */
    from?: string;
    before?: string;
    posted?: boolean;
}
export interface StatementFilters extends BankListFilters {profile_id?: string; bank_id?: string}
export interface StatementRow {
    id: string;
    amount: string;
    kind: StatementKind | null;
    created_at: string | null;
    posted: boolean;
}
export interface StatementEntry extends StatementRow {profile_id: string; bank_id: string}
export interface StatementPage<T> {items: T[]; total: number}
export interface BankStatement extends StatementPage<StatementEntry> {
    /** All matching posted rows across the entire range, before pagination. */
    posted: Record<StatementKind,string> & {count: number};
    /** Project-wide current value, independent of filters. Null until configured. */
    bank_value_sum: string | null;
}

const root = "/api/v1/bank-transactions/";
function id(value: string) {
    if (typeof value !== "string" || !/^[a-f\d]{8}-(?:[a-f\d]{4}-){3}[a-f\d]{12}$/i.test(value) || !/[a-f1-9]/i.test(value))
        throw new RangeError("Invalid bank record reference");
    return value;
}
function validate(input: StatementFilters, list: boolean) {
    const {size=25,page=1,q,kind,posted,from,before,profile_id,bank_id} = input;
    if (!Number.isSafeInteger(size) || size < 1 || size > 100 || !Number.isSafeInteger(page) || page < 1 || page > 4294967295 ||
        (q !== undefined && (typeof q !== "string" || !(/^(?=.*[a-f0-9])[a-f0-9-]{1,36}$/i.test(q) || /^\d{1,48}(?:\.\d{1,28})?$/.test(q)))) ||
        (kind !== undefined && !["Deposit","Withdraw","Refund"].includes(kind)) ||
        (posted !== undefined && typeof posted !== "boolean")) throw new RangeError("Invalid bank statement filters");
    if (from !== undefined || before !== undefined) {
        const timestamp = (s?:string) => typeof s === "string" && /^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.\d+)?(?:Z|[+-]\d\d:\d\d)$/.test(s) ? Date.parse(s) : NaN;
        if (!(timestamp(from)<timestamp(before))) throw new RangeError("Expected a complete bank statement interval");
    }
    for (const ref of [profile_id, bank_id]) if (ref !== undefined) {
        if (list) throw new RangeError("Account filters require full bank read permission");
        id(ref);
    }
}

/** Read-only ledger. No provider metadata or implicit profile lookups. */
export class AssetStatementApi extends ServiceApi {
    /** Requires asset:bank_transaction:list. Includes neither accounts nor summaries. */
    list(filters: BankListFilters={}, options?: RequestOptions<BankListFilters>) {
        validate(filters,true);
        return this.client.post<ApiEnvelope<StatementPage<StatementRow>>,BankListFilters>(root+"list", filters, options);
    }
    /** Requires asset:bank_transaction:read. Includes exact totals and account references. */
    search(filters: StatementFilters={}, options?: RequestOptions<StatementFilters>) {
        validate(filters,false);
        return this.client.post<ApiEnvelope<BankStatement>,StatementFilters>(root+"search", filters, options);
    }
    /** Requires asset:bank_transaction:read. Returns only one non-deleted entry. */
    show(entryId: string, options?: RequestOptions) {
        return this.client.get<ApiEnvelope<StatementEntry>>(root+id(entryId),undefined,options);
    }
}
