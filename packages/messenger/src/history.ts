import { ServiceApi, type ApiEnvelope, type RequestOptions } from "@faiber/sdk-core";
import type { IranianSmsProvider, MessengerChannel, MessengerNotificationStatus } from "./types.js";

export interface DeliveryHistoryFilter {
    page?: number;
    size?: number;
    channel?: MessengerChannel;
    state?: "waiting" | "scheduled" | "started" | "sent" | "delivered" | "opened" | "failed";
    /** Inclusive event time. Pass RFC 3339 with an explicit offset. */
    from?: string;
    /** Exclusive event time. */
    before?: string;
}
export interface DeliveryHistorySearch extends DeliveryHistoryFilter {
    /** Literal recipient / service substring or exact decimal record ID. Never sent in a URL. */
    q?: string;
    /** Requires message:campaign:read as well. */
    campaign_id?: string;
}
export interface DeliveryHistoryRow {
    id: string;
    channel: MessengerChannel;
    status: MessengerNotificationStatus;
    delivered: boolean;
    opened: boolean;
    event_at: string | null;
}
export interface DeliveryHistoryPage {
    page: number;
    size: number;
    total: number;
    items: DeliveryHistoryRow[];
}
export interface DeliveryHistoryEntry extends Omit<DeliveryHistoryRow, "event_at"> {
    created_at: string;
    read_at: string | null;
    sent_at: string | null;
    failed_at: string | null;
    scheduled_at: string | null;
    service_name: string;
    recipient: string;
    campaign_id: string | null;
    template_id: string | null;
    receipts: { service_id: string; provider: IranianSmsProvider }[];
    uncertain: boolean;
}
const path = "/api/v1/deliveries";
export class DeliveryHistoryApi extends ServiceApi {
    /** Metadata only. Requires message:notification:list. */
    list(filter: DeliveryHistoryFilter = {}, options?: RequestOptions) {
        const { page, size, state, channel, from, before } = filter;
        return this.client.get<ApiEnvelope<DeliveryHistoryPage>>(path, { page, size, state, channel, from, before }, options);
    }
    /** Requires message:notification:read. Search fields stay in the request body. */
    search(input: DeliveryHistorySearch, options?: RequestOptions<DeliveryHistorySearch>) {
        return this.client.post<ApiEnvelope<DeliveryHistoryPage>, DeliveryHistorySearch>(path + "/search", input, options);
    }
    /** Requires message:notification:read. No codes, provider messages or raw attempts. */
    show(id: string, options?: RequestOptions) {
        if (!/^[1-9]\d{0,18}$/.test(id)) throw new RangeError("Invalid delivery ID");
        return this.client.get<ApiEnvelope<DeliveryHistoryEntry>>(path + "/" + id, undefined, options);
    }
}
