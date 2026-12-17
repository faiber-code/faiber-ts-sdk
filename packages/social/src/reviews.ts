import { ServiceApi, type RequestOptions } from "@faiber/sdk-core";
import type { SocialResponse } from "./types.js";

export type ReviewLane = "pending" | "content" | "reports";
export type ReviewKind = "post" | "comment" | "report";
export type ReviewStatus = "pending" | "published" | "rejected" | "hidden" | "open" | "reviewing" | "resolved" | "dismissed";
export interface ReviewSearch {
  q?: string;
  kind?: ReviewKind;
  status?: ReviewStatus;
  page?: number;
  page_size?: number;
}
interface ReviewIdentity {
  id: string;
  kind: ReviewKind;
  status: ReviewStatus;
  headline: string | null;
  attachments: number;
  created_at: string;
}
export interface ReviewSummary extends ReviewIdentity {
  preview: string;
}
export interface ReviewPage {
  total: number;
  counts: Record<ReviewKind,number>;
  items: ReviewSummary[];
  page: number;
  page_size: number;
}
export interface ReviewDetail extends ReviewIdentity {
  body: string;
  visibility: "private" | "organization" | "public" | null;
  media: string[];
  revision: string;
  updated_at: string;
  target_kind: "post" | "comment" | null;
  target_id: string | null;
}
export type ReviewDecision = {
  request_id: string;
} & ({ action: "approve" | "resolve" | "dismiss"; reason?: string } | { action: "hide" | "reject"; reason: string });
export interface ReviewReceipt {
  target_type: ReviewKind;
  target_id: string;
  request_id: string;
  action: ReviewDecision["action"];
  status: Exclude<ReviewStatus,"pending" | "open" | "reviewing">;
  replayed: boolean;
}

const root = "/api/v1/admin/social/review";
function uuid(value:string) {
  if (typeof value !== "string" || !/^[a-f\d]{8}-(?:[a-f\d]{4}-){3}[a-f\d]{12}$/i.test(value) || /^0+-0+-0+-0+-0+$/.test(value))
    throw new RangeError("Expected a non-empty review UUID");
  return value;
}
function lanePath(lane:ReviewLane, kind?:ReviewKind) {
  if (!["pending","reports","content"].includes(lane) || (kind !== undefined &&
      (!["post","comment","report"].includes(kind) || (lane==="reports" && kind!=="report") || (lane==="content" && kind==="report"))))
    throw new RangeError("Unsupported review lane or item");
  return root + "/" + lane;
}
export class SocialReviews extends ServiceApi {
  /** Paged search. Pending is oldest first. Search terms stay in the request body. */
  search(lane: ReviewLane, filters: ReviewSearch = {}, options?: RequestOptions<ReviewSearch>) {
    const {page=1,page_size=20,q=""}=filters;
    if (!Number.isInteger(page) || page<1 || page>10000 || !Number.isInteger(page_size) || page_size<1 || page_size>60 || [...q.trim()].length>120)
      throw new RangeError("Invalid review paging or search");
    return this.client.post<SocialResponse<ReviewPage>,ReviewSearch>(lanePath(lane,filters.kind)+"/search",filters,options);
  }
  /** Obtain a scoped item and revision. Report access alone never exposes its target. */
  detail(lane:ReviewLane,kind:ReviewKind,id:string,options?:RequestOptions) {
    return this.client.get<SocialResponse<ReviewDetail>>(lanePath(lane,kind)+"/"+kind+"/"+uuid(id),undefined,options);
  }
  /** Read an image attached to the selected post within the same review scope. */
  media(lane:Exclude<ReviewLane,"reports">,post:string,asset:string,options?:RequestOptions) {
    return this.client.get<ArrayBuffer>(lanePath(lane,"post")+"/post/"+uuid(post)+"/media/"+uuid(asset),undefined,{...options,responseType:"arraybuffer"});
  }
  /** Requires social:moderate. Pass the inspected revision. Retry only with the same UUID and payload. */
  decide(item:Pick<ReviewDetail,"kind"|"id"|"revision">,input:ReviewDecision,options?:RequestOptions<ReviewDecision>) {
    const {kind,id,revision}=item;
    lanePath("pending",kind);
    uuid(input.request_id);
    const reason=input.reason?.trim() ?? "";
    if (!/^[\da-f]{64}$/.test(revision) ||
        !(kind==="report"?["resolve","dismiss"]:["approve","hide","reject"]).includes(input.action) ||
        (["hide","reject"].includes(input.action) && !reason) || [...reason].length>1000)
      throw new RangeError("Invalid review decision or revision");
    return this.client.post<SocialResponse<ReviewReceipt>,ReviewDecision>(
      root+"/decisions/"+kind+"/"+uuid(id), input,
      {...options,headers:{...options?.headers,"If-Match":'"'+revision+'"'}});
  }
}
