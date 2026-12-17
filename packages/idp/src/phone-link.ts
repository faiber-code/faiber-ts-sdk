import type {ApiEnvelope} from "@faiber/sdk-core";

/** The signed-in account may have no phone, or an unverified legacy phone. */
export interface PhoneLinkStatus {
  phone: string | null;
  verified: boolean;
}
export interface PhoneLinkSendInput { phone: string }
export interface PhoneLinkConfirmInput { code: string }
export interface PhoneLinkDispatched { sent: true }
export interface PhoneLinkVerified { phone: string; verified: true }
export type PhoneLinkStatusResponse = ApiEnvelope<PhoneLinkStatus>;
export type PhoneLinkSendResponse = ApiEnvelope<PhoneLinkDispatched>;
export type PhoneLinkConfirmResponse = ApiEnvelope<PhoneLinkVerified>;

/** Optional display metadata sent only by the trusted Manage launch service. */
export interface ManageMemberProfile { display_name?: string | null; email?: string | null }
export interface ManageIdentityGrant { user_id: string; token: string }
export type ManageIdentityGrantResponse = ApiEnvelope<ManageIdentityGrant>;
/** Trusted support gateway only. Never persist or log this credential. */
export interface SupportSessionGrant { access_token: string; expires_in: number }
export interface SupportSessionResponse { data: SupportSessionGrant }
