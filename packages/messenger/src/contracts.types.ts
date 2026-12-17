/** Wire models reviewed against the pinned service handlers and repositories. */
import type { ApiEnvelope } from '@faiber/sdk-core';
export interface ChannelReadiness { configured: boolean; providerVerified: boolean }
export interface MessengerProviderCheck extends ChannelReadiness { id: number; channel: string; revision?: string; enabled?: boolean; provider: 'Ghasedak' | 'Armaghan' | 'Kavenegar' | 'Melipayamak' | 'SmsIr' | 'IpPanel' | 'Pusher' | 'Firebase' | 'Smtp'; reason: 'secure_transport_required' | 'missing_credentials' | 'manual_provider_verification_required' | 'credential_verified' | 'provider_rejected' }
export interface MessengerSetupCheck extends ChannelReadiness { channels: Record<string, ChannelReadiness>; providers: MessengerProviderCheck[]; checkedAt: string }
export type MessengerSetupResponse = ApiEnvelope<MessengerSetupCheck>;
export interface WebsiteOtpReadiness { ready: boolean }

