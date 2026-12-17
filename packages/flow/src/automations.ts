import { ServiceApi, type RequestOptions } from "@faiber/sdk-core";
import type { FlowEnvelope } from "./types.js";

export type AutomationPlan={
 trigger_key:string;
 when:"success"|"failure"|"always";
 /** A push template for the actor, requiring both template:read and notification:create. */
 push_template_id?:number|null;
 /** Optional customer club action for the signed-in actor, on successful writes only. */
 club_action?:string|null;
};
export type AutomationInput={request_id:string;name:string;plan:AutomationPlan};
export type AutomationSearch={page?:number;page_size?:number;q?:string;enabled?:boolean};
export type AutomationRow={guided:boolean;id:string;name:string;enabled:boolean;trigger_key:string;updated_at:string;revision:string};
export type AutomationPage={page:number;page_size:number;items:AutomationRow[];total:number;active:number;paused:number};
export type AutomationDetail=Omit<AutomationRow,"guided"> & {
 created_at:string;
 /** Null for custom graphs that cannot be losslessly represented by the builder. */
 plan:AutomationPlan|null;
 steps:{id:string;kind:string;service:string|null;event:string|null}[];
 edges:{from:string;to:string;condition:string|null}[];
};
export type AutomationRevision=Pick<AutomationRow,"id"|"revision">;
export type AutomationRunQuery={
 limit?:number;before?:string;flow_id?:string;status?:"completed"|"failed"|"running";from?:string;until?:string;
};
export type AutomationRun={id:string;flow_id:string|null;name:string|null;started_at:string;finished_at:string|null;status:"running"|"completed"|"failed"};
export type AutomationHistory={items:AutomationRun[];next:string|null};
export type AutomationTimeline=AutomationRun & {
 steps:{node:string;passed:boolean;event:string|null;at:string}[];
};
export type AutomationCatalog={
 triggers:{key:string;service:string;method:string;path:string;active:number|null}[];
 actions:{service:string;event:string;fields:{name:string|null;type:string|null;required:boolean|null}[]}[];
};
export type AutomationReceipt={
 request_id:string;id:string;operation:"create"|"edit"|"status"|"delete";enabled:boolean;replayed:boolean;
};

const root="/api/v1/operations/";
const flows=root+"flows";
type Receipt=FlowEnvelope<AutomationReceipt>;
function uuid(value:string){
 if(typeof value!=="string"||!/^([\da-f]{8}-)([\da-f]{4}-){3}[\da-f]{12}$/i.test(value)||/^0+(-0+)+$/.test(value))
    throw new RangeError("Invalid automation UUID");
 return value;
}
function revision<T>(row:AutomationRevision,options?:RequestOptions<T>){
 if(!/^\d{1,10}--?\d{1,20}$/.test(row.revision))throw new RangeError("Invalid automation revision");
 return {...options,headers:{...options?.headers,"If-Match":'"'+row.revision+'"'}};
}
function input(value:AutomationInput){
 uuid(value.request_id);
 const {name,plan}=value;
 if(!name.trim()||[...name].length>160||!plan.trigger_key.startsWith("endpoint.")||
    !["always","success","failure"].includes(plan.when)||
    (plan.club_action!=null&&(!plan.club_action.trim()||plan.when!=="success"))||
    (plan.push_template_id!=null&&(!Number.isSafeInteger(plan.push_template_id)||plan.push_template_id<1)))
   throw new RangeError("Invalid automation plan");
}

export class AutomationApi extends ServiceApi{
 /** Scoped, paginated list without executable definitions. Requires flow:list or flow:read. */
 search(filters:AutomationSearch={},options?:RequestOptions<AutomationSearch>){
   const {page=1,page_size=20,q=""}=filters;
   if(!Number.isInteger(page)||page<1||page>10000||!Number.isInteger(page_size)||page_size<1||page_size>60||[...q.trim()].length>120)
      throw new RangeError("Invalid automation paging or search");
   return this.client.post<FlowEnvelope<AutomationPage>,AutomationSearch>(flows+"/search",filters,options);
 }
 /** Returns a safe graph projection. Requires flow:read. */
 detail(id:string,options?:RequestOptions){
  return this.client.get<FlowEnvelope<AutomationDetail>>(flows+"/"+uuid(id),undefined,options);
 }
 /** Returns the registered triggers and available actions without broker routing details. */
 catalog(options?:RequestOptions){
  return this.client.get<FlowEnvelope<AutomationCatalog>>(root+"catalog",undefined,options);
 }
 /** Cursor is valid within one query. Start is inclusive and end exclusive. No event payload is returned. */
 history(query:AutomationRunQuery={},options?:RequestOptions){
  const {limit=20,flow_id,before,from,until}=query;
  if(flow_id!==undefined)uuid(flow_id);
  if(before!==undefined)uuid(before);
  if(!Number.isInteger(limit)||limit<1||limit>100||
     [from,until].some(v=>v!==undefined&&(!Number.isFinite(Date.parse(v))||!/(Z|[+-]\d\d:\d\d)$/.test(v)))||
     (from&&until&&Date.parse(from)>=Date.parse(until)))throw new RangeError("Invalid history range");
  return this.client.get<FlowEnvelope<AutomationHistory>>(root+"runs",query,options);
 }
 /** Requires flow_run:read. Steps distinguish evaluated conditions from queued events. */
 run(id:string,options?:RequestOptions){
  return this.client.get<FlowEnvelope<AutomationTimeline>>(root+"runs/"+uuid(id),undefined,options);
 }
 /** Creates a paused automation. A lost response can be recovered with the same request_id and input. */
 create(data:AutomationInput,options?:RequestOptions<AutomationInput>){
  input(data);
  return this.client.post<Receipt,AutomationInput>(flows,data,options);
 }
 /** Replaces a paused guided automation only. A 409 requires fresh review. */
 edit(row:AutomationRevision,data:AutomationInput,options?:RequestOptions<AutomationInput>){
  input(data);
  return this.client.put<Receipt,AutomationInput>(flows+"/"+uuid(row.id),data,revision(row,options));
 }
 /** Activate or pause after a separate review. Checks installed services and template permissions again. */
 setEnabled(row:AutomationRevision,enabled:boolean,requestId:string,options?:RequestOptions<{enabled:boolean;request_id:string}>){
  return this.client.patch<Receipt,{enabled:boolean;request_id:string}>(flows+"/"+uuid(row.id)+"/status",
    {enabled,request_id:uuid(requestId)},revision(row,options));
 }
 /** Permanently removes a paused automation and its run history. Requires flow:delete. */
 remove(row:AutomationRevision,requestId:string,options?:RequestOptions<{request_id:string}>){
  return this.client.request<Receipt,{request_id:string}>({...revision(row,options),method:"DELETE",
    url:flows+"/"+uuid(row.id),data:{request_id:uuid(requestId)}});
 }
}
