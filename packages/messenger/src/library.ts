import { ServiceApi, type ApiEnvelope, type RequestOptions } from "@faiber/sdk-core";
import type { MessengerChannel, MessageTemplate, TemplateContent, CreateMessageTemplateInput, UpdateMessageTemplateInput, MessengerEmptyResponse } from "./types.js";

export interface TemplateDirectoryEntry {
    id: number;
    name: string;
    fa_name: string;
    methods: MessengerChannel[];
}
export interface TemplateReview {
    template: MessageTemplate;
    contents: TemplateContent[];
    pending: number;
    revision: string;
}
/** PATCH merges these public settings. A null value removes the individual key. */
export type MessageContentSettings = {
    subject?: string | null;
    title?: string | null;
    from?: string | null;
    template_name?: string | null;
    webotp_request_binding?: boolean | null;
    kavenegar_template?: string | null;
    melipayamak_body_id?: string | null;
    smsir_template_id?: string | null;
    smsir_parameter?: string | null;
    ippanel_pattern_code?: string | null;
    ippanel_parameter?: string | null;
};
export type TemplateVariant = { channel: MessengerChannel; text: string; options?: MessageContentSettings };
export type VariantPatch = Partial<Omit<TemplateVariant, "channel">>;
export interface NewMessageTemplate {
    template: CreateMessageTemplateInput;
    content: TemplateVariant;
}

const root = "/api/v1/templates", directory = "/api/v1/template-directory";
function key(id: number) {
    if (!Number.isSafeInteger(id) || id < 1) throw new RangeError("Invalid template ID");
    return String(id);
}
function checked<D>(revision: string, options?: RequestOptions<D>): RequestOptions<D> {
    if (!/^[0-9a-f]{64}$/.test(revision)) throw new TypeError("Invalid template revision");
    return { ...options, headers: { ...options?.headers, "If-Match": '"' + revision + '"' } };
}

/** A review revision covers metadata and all active channel variants. */
export class TemplateLibraryApi extends ServiceApi {
    /** message:template:list. Labels and method names only. */
    list(options?: RequestOptions) {
        return this.client.get<ApiEnvelope<TemplateDirectoryEntry[]>>(directory, undefined, options);
    }
    /** message:template:read. Metadata only, for callers who can also open a review. */
    catalog(options?: RequestOptions) {
        return this.client.post<ApiEnvelope<TemplateDirectoryEntry[]>>(directory, {}, options);
    }
    /** Requires message:template:read. Pending deliveries block changes until processed. */
    review(id: number, options?: RequestOptions) {
        return this.client.get<ApiEnvelope<TemplateReview>>(root + "/" + key(id) + "/review", undefined, options);
    }
    /** Atomic creation with message:template:create and message:template:create_content. */
    create(input: NewMessageTemplate, options?: RequestOptions<NewMessageTemplate>) {
        return this.client.post<ApiEnvelope<MessageTemplate>, NewMessageTemplate>(root + "/with-content", input, options);
    }
    revise(id: number, revision: string, input: UpdateMessageTemplateInput, options?: RequestOptions<UpdateMessageTemplateInput>) {
        return this.client.patch<ApiEnvelope<MessageTemplate>, UpdateMessageTemplateInput>(root + "/" + key(id), input, checked(revision, options));
    }
    add(id: number, revision: string, input: TemplateVariant, options?: RequestOptions<TemplateVariant>) {
        return this.client.post<ApiEnvelope<TemplateContent>, TemplateVariant>(root + "/" + key(id) + "/contents", input, checked(revision, options));
    }
    edit(contentId: number, revision: string, input: VariantPatch, options?: RequestOptions<VariantPatch>) {
        return this.client.patch<ApiEnvelope<TemplateContent>, VariantPatch>(root + "/contents/" + key(contentId), input, checked(revision, options));
    }
    removeVariant(contentId: number, revision: string, options?: RequestOptions) {
        return this.client.delete<ApiEnvelope<{deleted: true}>>(root + "/contents/" + key(contentId), checked(revision, options));
    }
    remove(id: number, revision: string, options?: RequestOptions) {
        return this.client.delete<MessengerEmptyResponse>(root + "/" + key(id), checked(revision, options));
    }
}
