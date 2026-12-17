import { ServiceApi, type RequestOptions } from "@faiber/sdk-core";
import type { StudioResponse } from "./studio.js";

export type StudioMedium = "image" | "video" | "audio";
export interface StudioLibraryQuery {
  kind?: StudioMedium;
  favorite?: boolean;
  view?: "active" | "archive" | "all";
  /** A literal operator label, model, or beginning of a run UUID. */
  q?: string;
  /** Inclusive lower and exclusive upper timestamps of the library entry. */
  from?: string;
  before?: string;
  page?: number;
  size?: number;
}
export interface StudioLibraryLabels {
  title: string;
  favorite: boolean;
  archived: boolean;
}
export interface StudioLibraryItem extends StudioLibraryLabels {
  kind: StudioMedium;
  id: string;
  model: string;
  created_at: string;
}
export interface StudioLibraryEntry extends StudioLibraryItem { revision: string }
export interface StudioLibraryPage {
  total: number;
  images: number;
  videos: number;
  audio: number;
  items: StudioLibraryItem[];
}
export interface StudioLibraryReport {
  /** All additions, including archived entries. This does not measure billable usage. */
  basis: "added";
  intervals: number;
  buckets: {bucket: number; kind: StudioMedium; total: number}[];
}

const base = "/api/v1/studio/library";
function uuid(value:string) {
  if(typeof value !== "string" ||
    !/^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(value) || /^0{8}(-0{4}){3}-0{12}$/.test(value))
    throw new TypeError("Expected a valid Studio UUID");
  return value;
}
function item(kind:StudioMedium,id:string) {
  if (!["audio","video","image"].includes(kind)) throw new TypeError("Unknown Studio medium");
  return base + "/" + kind + "/" + uuid(id);
}

/** Personal metadata only, scoped to the current account and organization.
 * Every method also requires chat:ai and the enabled first-party Studio integration. */
export class StudioLibrary extends ServiceApi {
  /** POST /studio/library/search with chat:studio:list. The text is sent in the request body. */
  search(query:StudioLibraryQuery={},options?:RequestOptions<StudioLibraryQuery>){
    return this.client.post<StudioResponse<StudioLibraryPage>,StudioLibraryQuery>(base+"/search",query,options);
  }
  /** GET metadata with chat:studio:read. Fetch the actual job via its media-specific API. */
  entry(kind:StudioMedium,id:string,options?:RequestOptions){
    return this.client.get<StudioResponse<StudioLibraryEntry>>(item(kind,id),undefined,options);
  }
  /** Add a prior job after a server-side ownership check. Requires chat:studio:read and
   * chat:studio:organize. Repeating this request preserves the existing labels. */
  remember(kind:StudioMedium,id:string,options?:RequestOptions){
    return this.client.post<StudioResponse<StudioLibraryEntry>>(item(kind,id),{},options);
  }
  /** Change only the label, favorite or archive flag with chat:studio:read and
   * chat:studio:organize. HTTP 409 requires a new read and review. */
  revise(kind:StudioMedium,id:string,revision:string,labels:StudioLibraryLabels,options?:RequestOptions<StudioLibraryLabels>){
    const body={title:labels.title,favorite:labels.favorite,archived:labels.archived};
    return this.client.patch<StudioResponse<StudioLibraryEntry>,StudioLibraryLabels>(item(kind,id),body,
       {...options,headers:{...options?.headers,"If-Match":'"'+uuid(revision)+'"'}});
  }
  /** Count jobs added to this personal library by successive date boundaries. Requires chat:studio:statistics. */
  statistics(edges:readonly string[],options?:RequestOptions){
    if(edges.length<2 || edges.length>101 || edges.some((e,i)=>
      !Number.isFinite(Date.parse(e)) || (i>0 && Date.parse(e)<=Date.parse(edges[i-1]!))))
      throw new RangeError("Expected increasing Studio timestamps");
    return this.client.get<StudioResponse<StudioLibraryReport>>(base+"/statistics",{edges:edges.join(",")},options);
  }
}
