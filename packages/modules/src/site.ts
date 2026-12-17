import { ServiceApi, type RequestOptions } from "@faiber/sdk-core";

/** Every field is public when released. Internal settings are never returned by publicProfile(). */
export interface SiteProfile {
  title: string;
  origin: string;
  description: string;
  logo_url: string;
  cover_url: string;
  email: string;
  phone: string;
  address: string;
  about_url: string;
  support_url: string;
  privacy_url: string;
  terms_url: string;
  shipping_url: string;
  returns_url: string;
  /** Verification link only. Do not pass in pasted markup. */
  enamad_url: string;
}
export interface SiteDraft {
  details: SiteProfile;
  /** Operator-recorded progress. The platform does not certify issuance. */
  seal_progress: "preparing" | "applied" | "provided" | "skipped";
}
export interface SiteSettings {
  draft: SiteDraft | null;
  live: SiteProfile | null;
  defaults: {
    title: string;
    locales: string[];
    timezone: string;
    currency: string;
  };
  etag: string;
  changed_at: string;
  published_at: string | null;
  version: number | null;
}
export interface SiteReleaseSummary {
  version: number;
  title: string | null;
  origin: string | null;
  actor: string;
  published_at: string;
  withdrawn: boolean;
}
export interface SitePublishInput {
  confirm_origin: string;
  reviewed_seal?: boolean;
}
export type SiteInput = {
  details: Partial<SiteProfile> & { title: string };
  seal_progress: SiteDraft["seal_progress"];
};
const base = "/api/v1/manage/site";
function tag<D>(
  revision: string,
  options?: RequestOptions<D>,
): RequestOptions<D> {
  if (!/^[a-f\d]{8}-(?:[a-f\d]{4}-){3}[a-f\d]{12}$/i.test(revision))
    throw new TypeError("Review the current site first.");
  return {
    ...options,
    headers: { ...options?.headers, "If-Match": '"' + revision + '"' },
  };
}
function numberOf(version: number) {
  if (!Number.isSafeInteger(version) || version < 1)
    throw new RangeError("Invalid publication version.");
  return version;
}
export class SiteApi extends ServiceApi {
  /** Published site information only. Returns 404 before first publication or after withdrawal. */
  publicProfile(options?: RequestOptions) {
    return this.client.get<SiteProfile>(
      "/api/v1/public/site",
      undefined,
      options,
    );
  }
  /** Requires modules:settings:read. Includes private progress, the draft and the current public version. */
  read(options?: RequestOptions) {
    return this.client.get<SiteSettings>(base, undefined, options);
  }
  /** Replace the reviewed private draft, leaving the published profile and other settings unchanged. Requires settings:write and settings:read. */
  save(revision: string, body: SiteInput, options?: RequestOptions<SiteInput>) {
    return this.client.put<SiteSettings, SiteInput>(
      base,
      body,
      tag(revision, options),
    );
  }
  /** Requires settings:publish and settings:read. Confirm the exact approved origin and acknowledge any official seal link. */
  publish(
    revision: string,
    body: SitePublishInput,
    options?: RequestOptions<SitePublishInput>,
  ) {
    return this.client.post<SiteSettings, SitePublishInput>(
      base + "/publish",
      body,
      tag(revision, options),
    );
  }
  /** Remove the public profile and retain its private draft. Requires settings:publish and settings:read. */
  withdraw(revision: string, options?: RequestOptions) {
    return this.client.post<SiteSettings>(
      base + "/withdraw",
      undefined,
      tag(revision, options),
    );
  }
  /** Twenty releases at a time, newest first. Pass the last version as before for the next page. */
  history(before?: number, options?: RequestOptions) {
    return this.client.get<{ items: SiteReleaseSummary[]; more: boolean }>(
      base + "/revisions",
      before === undefined ? undefined : { before: numberOf(before) },
      options,
    );
  }
  version(version: number, options?: RequestOptions) {
    return this.client.get<SiteProfile>(
      base + "/revisions/" + numberOf(version),
      undefined,
      options,
    );
  }
  /** Restore as an unpublished draft. No public changes happen until the separate publish step. */
  restore(revision: string, version: number, options?: RequestOptions) {
    return this.client.post<SiteSettings>(
      base + "/revisions/" + numberOf(version) + "/restore",
      undefined,
      tag(revision, options),
    );
  }
}
