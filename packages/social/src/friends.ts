import { ServiceApi, type ApiEnvelope, type Identifier, type QueryParams, type RequestOptions } from "@faiber/sdk-core";

export type SocialAvailability = "online" | "away" | "dnd" | "invisible";
export type SocialVisibleAvailability = Exclude<SocialAvailability, "invisible"> | "offline";
export interface SocialPresence {
  status: SocialAvailability;
  discoverable: boolean;
}
export interface SocialPresenceUpdate {
  status?: SocialAvailability;
  discoverable?: boolean;
}
export interface SocialContactsQuery extends QueryParams {
  page?: number;
  view?: "friends" | "requests" | "incoming" | "blocked";
}
export interface SocialContact {
  user_id: string;
  relation: "available" | "friend" | "incoming" | "outgoing" | "blocked";
  request_id: string | null;
  requested_at: string | null;
  availability: SocialVisibleAvailability | null;
}
export interface SocialContactsPage {
  entries: SocialContact[];
  has_more: boolean;
}
export interface SocialDiscoverCandidates {
  user_ids: string[];
  /** Return accepted friends regardless of their search discoverability preference. */
  friends_only?: boolean;
}
export interface SocialFriendChange {
  action: "request" | "accept" | "reject" | "cancel" | "remove" | "block" | "unblock";
  request_id?: string;
}
export type SocialPresenceResponse = ApiEnvelope<SocialPresence>;
export type SocialContactsResponse = ApiEnvelope<SocialContactsPage>;
export type SocialFriendDiscoveryResponse = ApiEnvelope<SocialContact[]>;
export type SocialFriendChangeResponse = ApiEnvelope<null>;

/** Tenant-scoped social availability and mutual relationships. Requires social:friends:manage_own. */
export class SocialFriendsApi extends ServiceApi {
  /** Returns 20 contacts per page and a has_more flag. The blocked view only lists the caller's own blocks. */
  list(query?: SocialContactsQuery, options?: RequestOptions) {
    return this.client.get<SocialContactsResponse>("/api/v1/friends", query, options);
  }
  /** Reads the authenticated user's persistent availability and discoverability preferences. */
  presence(options?: RequestOptions) {
    return this.client.get<SocialPresenceResponse>("/api/v1/friends/me", undefined, options);
  }
  /** Updates supplied preferences. Invisible is reported to friends as offline. */
  updatePresence(input: SocialPresenceUpdate, options?: RequestOptions<SocialPresenceUpdate>) {
    return this.client.patch<SocialPresenceResponse, SocialPresenceUpdate>("/api/v1/friends/me", input, options);
  }
  /** Refreshes the caller's last-seen time without changing saved preferences. */
  heartbeat(options?: RequestOptions) {
    return this.client.request<SocialFriendChangeResponse>({ ...options, method: "POST", url: "/api/v1/friends/heartbeat" });
  }
  /** Filters up to 25 candidate profile IDs by discoverability, organization membership and bilateral blocks. */
  discover(input: SocialDiscoverCandidates, options?: RequestOptions<SocialDiscoverCandidates>) {
    return this.client.post<SocialFriendDiscoveryResponse, SocialDiscoverCandidates>("/api/v1/friends/discovery", input, options);
  }
  /** Applies a relationship action. Supply the original request UUID for request retries and lifecycle actions. Blocks close the active relationship. */
  change(target: Identifier, input: SocialFriendChange, options?: RequestOptions<SocialFriendChange>) {
    return this.client.post<SocialFriendChangeResponse, SocialFriendChange>(
      `/api/v1/friends/${encodeURIComponent(target)}`, input, options);
  }
}
