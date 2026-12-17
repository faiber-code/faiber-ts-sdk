import { ServiceApi, type ApiEnvelope, type QueryParams, type RequestOptions } from "@faiber/sdk-core";

export type CampaignChannel = "email" | "sms" | "push_notification";
export interface CampaignContact {
    /** Delivery address, or a user UUID for push. */
    target: string;
    /** Include the confirmed account when available so subscription choices apply to both keys. */
    account_id?: string;
}
interface CampaignBase {
    name: string;
    channel: CampaignChannel;
    recipients: CampaignContact[];
    subject?: string;
    scheduled_at?: string;
}
export type CampaignDraft = CampaignBase & (
    { body: string; topic_id?: number; template_id?: never; params?: never } |
    { template_id: number; params: Record<string, string>; body?: never; topic_id?: never }
);
export interface CampaignPreview {
    subject: string; body: string; topic_id: number | null;
    accepted: number; duplicates: number; unsubscribed: number;
    review: string; scheduled_at: string | null;
}
export interface CampaignConfirmation {
    draft: CampaignDraft;
    review: string;
    request_id: string;
    recipient_consent_confirmed: true;
}
export interface CampaignReceipt { id: string; accepted: number; replayed: boolean }
export interface CampaignFilter extends QueryParams { channel?: CampaignChannel; page?: number; size?: number }
export interface CampaignSummary {
    id: string; name: string; channel: CampaignChannel;
    accepted: number; excluded: number; sent: number; delivered: number; opened: number; failed: number; suppressed: number;
    created_at: string; scheduled_at: string | null; released_at: string | null; cancelled_at: string | null;
}
export interface CampaignDetail extends CampaignSummary {
    subject: string; body: string; topic_id: number | null; template_id: number | null;
}
export interface CampaignPage { items: CampaignSummary[]; page: number; more: boolean }
export interface CampaignCancellation { expected_recipients: number }
export interface CampaignCancelled { id: string; cancelled: true }

const base = "/api/v1/campaigns";
/** Requires the reviewed campaigns extension to Messenger. No method retries or follows up a preview automatically. */
export class CampaignsApi extends ServiceApi {
    /** Requires message:campaign:list. List responses never contain recipient addresses or message bodies. */
    list(filter?: CampaignFilter, options?: RequestOptions) {
        return this.client.get<ApiEnvelope<CampaignPage>>(base, filter, options);
    }
    /** Requires message:campaign:read. Counts include pending, suppressed and provider outcomes separately. */
    show(id: string, options?: RequestOptions) {
        return this.client.get<ApiEnvelope<CampaignDetail>>(base + "/" + encodeURIComponent(id), undefined, options);
    }
    /** Requires message:campaign:preview and matching template/channel read permissions when used. No delivery side effects. */
    preview(input: CampaignDraft, options?: RequestOptions<CampaignDraft>) {
        return this.client.post<ApiEnvelope<CampaignPreview>, CampaignDraft>(base + "/preview", input, options);
    }
    /** Requires both message:campaign:send and message:campaign:preview. Retry only an unchanged confirmed request with its original request_id. */
    send(input: CampaignConfirmation, options?: RequestOptions<CampaignConfirmation>) {
        if (!input.review.trim() || !input.request_id.trim() || input.recipient_consent_confirmed !== true) throw new TypeError("Reviewed message and confirmation required");
        return this.client.post<ApiEnvelope<CampaignReceipt>, CampaignConfirmation>(base, input, options);
    }
    /** Requires message:campaign:cancel. Only pending future schedules may be cancelled. */
    cancel(id: string, input: CampaignCancellation, options?: RequestOptions<CampaignCancellation>) {
        return this.client.post<ApiEnvelope<CampaignCancelled>, CampaignCancellation>(base + "/" + encodeURIComponent(id) + "/cancel", input, options);
    }
}
