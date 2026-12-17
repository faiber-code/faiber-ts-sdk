import { ServiceApi, type RequestOptions } from "@faiber/sdk-core";
export type SearchHost = "product" | "post" | "category";
export type SearchScope = SearchHost | "editorial" | "library";
export type SearchIssue =
  | "missing"
  | "missing_title"
  | "missing_description"
  | "missing_url"
  | "duplicate_title"
  | "duplicate_url"
  | "multiple"
  | "broken"
  | "shared"
  | "unused";
export type SearchFilter = "attention" | "all" | "complete" | SearchIssue;
export type SearchAuditQuery = {
  scope: SearchScope;
  page?: number;
  per_page?: number;
  issue?: SearchFilter;
  active?: boolean;
  search?: string;
};
export interface SearchAuditItem {
  id: string;
  label: string;
  active: boolean;
  meta_id: string | null;
  meta_title: string | null;
  meta_url: string | null;
  link_count: number;
  refs: number | null;
  issues: SearchIssue[];
}
export interface SearchAudit {
  scope: SearchScope;
  page: number;
  per_page: number;
  total_items: number;
  totals: Record<"entries" | "complete" | SearchIssue, number>;
  items: SearchAuditItem[];
}
export type SearchSchema =
  | Record<string, unknown>
  | Record<string, unknown>[]
  | null;
export interface MetadataInput {
  /** Fresh UUID for creation. Reuse it for recovery of the identical request. */
  id: string;
  meta_title: string;
  meta_description: string;
  meta_url: string;
  meta_keyword: string;
  meta_ld: SearchSchema;
}
export interface MetadataRecord {
  id: string;
  meta_title: string | null;
  meta_description: string | null;
  meta_url: string | null;
  meta_keyword: string | null;
  meta_ld: unknown;
  updated_at: string | null;
}
export interface SearchEntry {
  scope: "library";
  id: string;
  revision: string;
  refs: number;
  record: MetadataRecord;
  /** Up to 25 visible owners. refs covers all affected records. */
  owners: {
    collection: SearchHost;
    id: string;
    label: string;
    link: string;
    active: boolean;
  }[];
}
export interface PageAppearance {
  scope: SearchHost;
  id: string;
  label: string;
  active: boolean;
  revision: string;
  links: { id: string; seo_id: string; record: MetadataRecord | null }[];
}
export type LinkCandidate = Pick<SearchEntry, "id" | "revision">;

const base = "/api/v1/manage/search-appearance";
function identifier(id: string) {
  if (!/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i.test(id))
    throw new TypeError("Invalid metadata or page identifier.");
  return id;
}
function tag<D>(
  revision: string,
  options?: RequestOptions<D>,
): RequestOptions<D> {
  if (!/^[a-f0-9]{64}$/.test(revision))
    throw new TypeError("Review the current search appearance first.");
  return {
    ...options,
    headers: { ...options?.headers, "If-Match": '"' + revision + '"' },
  };
}
function owner(scope: SearchHost, id: string) {
  if (!["product", "post", "category"].includes(scope))
    throw new TypeError("Unsupported page collection.");
  return base + "/" + scope + "/" + identifier(id);
}
function pick(input: LinkCandidate): LinkCandidate {
  tag(input.revision);
  return { id: identifier(input.id), revision: input.revision };
}
export class SearchAppearanceApi extends ServiceApi {
  /** Full matched coverage plus one page of labels. Requires seo_content:audit and the collection's read grant. */
  audit(params: SearchAuditQuery, options?: RequestOptions) {
    return this.client.get<SearchAudit>(base, params, options);
  }
  /** A private library item and its impact. Requires seo_content:read_private. */
  entry(id: string, options?: RequestOptions) {
    return this.client.get<SearchEntry>(
      base + "/library/" + identifier(id),
      undefined,
      options,
    );
  }
  /** Requires read_private and the host's read permission. */
  page(scope: SearchHost, id: string, options?: RequestOptions) {
    return this.client.get<PageAppearance>(
      owner(scope, id),
      undefined,
      options,
    );
  }
  /** Create an unassigned entry. Requires read_private and create. */
  create(entry: MetadataInput, options?: RequestOptions<MetadataInput>) {
    identifier(entry.id);
    return this.client.post<SearchEntry, MetadataInput>(base, entry, options);
  }
  /** Replaces reviewed fields. The revision also binds the set of linked pages. */
  revise(
    entry: MetadataInput,
    revision: string,
    options?: RequestOptions<MetadataInput>,
  ) {
    return this.client.patch<SearchEntry, MetadataInput>(
      base + "/library/" + identifier(entry.id),
      entry,
      tag(revision, options),
    );
  }
  /** Requires delete and read_private. Linked entries return 409. */
  remove(id: string, revision: string, options?: RequestOptions) {
    return this.client.delete<{ removed: string }>(
      base + "/library/" + identifier(id),
      tag(revision, options),
    );
  }
  /** Requires attach, read_private and host read. Only for a page with no links. */
  link(
    scope: SearchHost,
    id: string,
    pageRevision: string,
    input: LinkCandidate,
    options?: RequestOptions<LinkCandidate>,
  ) {
    return this.client.post<PageAppearance, LinkCandidate>(
      owner(scope, id) + "/link",
      pick(input),
      tag(pageRevision, options),
    );
  }
  /** Atomically replace all reviewed links. Requires attach and detach. */
  replace(
    scope: SearchHost,
    id: string,
    pageRevision: string,
    input: LinkCandidate,
    options?: RequestOptions<LinkCandidate>,
  ) {
    return this.client.put<PageAppearance, LinkCandidate>(
      owner(scope, id) + "/link",
      pick(input),
      tag(pageRevision, options),
    );
  }
  /** Remove the reviewed page's links, leaving the metadata library intact. */
  unlink(
    scope: SearchHost,
    id: string,
    pageRevision: string,
    options?: RequestOptions,
  ) {
    return this.client.delete<PageAppearance>(
      owner(scope, id) + "/link",
      tag(pageRevision, options),
    );
  }
}
