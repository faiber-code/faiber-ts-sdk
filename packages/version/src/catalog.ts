import { ServiceApi, type RequestOptions } from "@faiber/sdk-core";
import type { VersionSuccessEnvelope as Envelope } from "./types.js";

export type CatalogSearch={q?:string;active?:boolean;page:number;page_size:number;from?:string;until?:string};
export type CatalogChannel="release"|"pre_release";
export type ReleaseSearch=CatalogSearch&{service_id?:string;channel?:CatalogChannel};
export type CatalogRevision={id:string;revision:string};
export type CatalogRecord=CatalogRevision&{name:string;active:boolean;created_at:string|null;updated_at:string|null};
export type CatalogEntry=CatalogRecord&{slug:string;title:string|null};
/** PostgreSQL i64 codes are serialized as strings to keep their exact ordering across clients. */
export type ListedVersion={id:string;version_code:string;version_name:string;channel:CatalogChannel|null};
export type ListedApp=CatalogEntry&{latest:ListedVersion|null};
export type ListedRelease=CatalogRecord&ListedVersion&{service_id:string;scope:"closed"|"public"|null};
export type CatalogChange={at:string;operation:"edit"|"status";active:boolean;own:boolean};
export type AppDetails=CatalogEntry&{changes:CatalogChange[]};
export type ReleaseDetails=ListedRelease&{description:string|null;change_log:string|null;has_download:boolean;changes:CatalogChange[]};
export type CatalogResult<T>={items:T[];active:number;paused:number;page:number;page_size:number;total:number};
export type CatalogTitle={request_id:string;title:string};
export type ReleaseNotes={request_id:string;change_log:string|null;description:string|null};
export type CatalogStatus={request_id:string;active:boolean};
export type CatalogReceipt={id:string;resource:"service"|"release";request_id:string;operation:"edit"|"status";active:boolean;replayed:boolean};
type Result=Envelope<CatalogReceipt>;

const base="/api/v1/management/";
const uuid=(value:string)=>{
 if(!/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i.test(value)||/^[0-]+$/.test(value))
    throw new RangeError("Invalid catalog id");
 return value;
};
function checked<T>(row:CatalogRevision,options?:RequestOptions<T>){
 if(!/^[a-f0-9]{64}$/.test(row.revision))throw new RangeError("Missing catalog review");
 return {...options,headers:{...options?.headers,"If-Match":'"'+row.revision+'"'}};
}
function search(f:CatalogSearch){
 if(!Number.isInteger(f.page)||f.page<1||f.page>100000||!Number.isInteger(f.page_size)||f.page_size<1||f.page_size>100||
   (f.q!==undefined&&([...f.q].length>120||/[\u0000-\u001f\u007f]/.test(f.q)))||
   (f.from!==undefined&&!Number.isFinite(Date.parse(f.from)))||(f.until!==undefined&&!Number.isFinite(Date.parse(f.until)))||
   (f.from&&f.until&&Date.parse(f.until)<=Date.parse(f.from)))throw new RangeError("Invalid catalog filters");
}
function status(body:CatalogStatus){
 uuid(body.request_id);
 if(typeof body.active!=="boolean")throw new RangeError("Missing catalog status");
 return {active:body.active,request_id:body.request_id};
}

/** Permissioned catalog operations. No method publishes a binary or accepts a publisher credential. */
export class ReleaseCatalog extends ServiceApi{
 /** Requires service:list or service:read. Latest release is omitted without release listing access. */
 services(query:CatalogSearch,options?:RequestOptions<CatalogSearch>){
   search(query);
   return this.client.post<Envelope<CatalogResult<ListedApp>>,CatalogSearch>(base+"services/search",query,options);
 }
 /** Returns a bounded, most recent first history. Requires release:list or release:read. */
 releases(query:ReleaseSearch,options?:RequestOptions<ReleaseSearch>){
   search(query);
   if(query.service_id!==undefined)uuid(query.service_id);
   if(query.channel!==undefined&&query.channel!=="release"&&query.channel!=="pre_release")throw new RangeError("Invalid release channel");
   return this.client.post<Envelope<CatalogResult<ListedRelease>>,ReleaseSearch>(base+"releases/search",query,options);
 }
 /** Service UUID for the operator record. Public service() in VersionApi uses the public slug instead. */
 service(id:string,options?:RequestOptions){
   return this.client.get<Envelope<AppDetails>>(base+"services/"+uuid(id),undefined,options);
 }
 /** Requires release:read. Does not expose artifact URLs or other operator IDs. */
 release(id:string,options?:RequestOptions){
   return this.client.get<Envelope<ReleaseDetails>>(base+"releases/"+uuid(id),undefined,options);
 }
 /** Conditional title change. Requires service:read and service:update. */
 setTitle(row:CatalogRevision,body:CatalogTitle,options?:RequestOptions<CatalogTitle>){
   uuid(body.request_id);
   if(!body.title.trim()||[...body.title].length>120)throw new RangeError("Invalid title");
   return this.client.put<Result,CatalogTitle>(base+"services/"+uuid(row.id),{title:body.title,request_id:body.request_id},checked(row,options));
 }
 /** Conditional release notes change. Both fields are required. Use null to clear a field intentionally. */
 setNotes(row:CatalogRevision,body:ReleaseNotes,options?:RequestOptions<ReleaseNotes>){
   const {request_id,change_log,description}=body;
   uuid(request_id);
   if((description!==null&&(typeof description!=="string"||[...description].length>4000))||
     (change_log!==null&&(typeof change_log!=="string"||[...change_log].length>16000)))throw new RangeError("Invalid release notes");
   return this.client.put<Result,ReleaseNotes>(base+"releases/"+uuid(row.id),{request_id,change_log,description},checked(row,options));
 }
 /** Only changes service visibility in the release directory. Requires service:status and listing access. */
 setServiceActive(row:CatalogRevision,body:CatalogStatus,options?:RequestOptions<CatalogStatus>){
   return this.client.patch<Result,CatalogStatus>(base+"services/"+uuid(row.id)+"/status",status(body),checked(row,options));
 }
 /** Changes release visibility. Requires release:status and listing access. */
 setReleaseActive(row:CatalogRevision,body:CatalogStatus,options?:RequestOptions<CatalogStatus>){
   return this.client.patch<Result,CatalogStatus>(base+"releases/"+uuid(row.id)+"/status",status(body),checked(row,options));
 }
}
