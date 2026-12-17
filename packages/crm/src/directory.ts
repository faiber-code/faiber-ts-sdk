import {ServiceApi, type RequestOptions} from "@faiber/sdk-core";
import type { CrmApiResponse,CrmContact,CrmCompany } from "./types.js";
import type { CrmContactLifecycle } from "./contracts.types.js";
import type { ApiUpdateCompanyPatchInput } from "./operations.types.js";

export type CustomerCollection="contacts"|"companies";
export interface CustomerSearch { q?:string; mine?:boolean; page?:number; size?:number }
export interface CompanySearch extends CustomerSearch { archived?:boolean }
export interface ContactSearch extends CompanySearch { company_id?:string; profile_id?:string; status?:CrmContactLifecycle }
export interface CustomerName {id:string;label:string}
export interface ContactSummary extends CustomerName {
 title:string|null; channel:string|null; status:CrmContactLifecycle; updated_at:string;
 company:CustomerName|null;
}
export interface CompanySummary extends CustomerName {title:string|null;domain:string|null;updated_at:string}
export interface CustomerPage<T extends CustomerName> {
 labels:boolean; archived:boolean; items:T[]; page:number; size:number; total:number;
}
export interface CustomerArchive {version:number;archived:boolean}
export interface CustomerArchiveReceipt extends CustomerArchive{id:string}
/** The archived_at property is present on deployments with directory support. */
export type DirectoryContact = CrmContact & {archived_at?:string|null};
export type DirectoryCompany = CrmCompany & {archived_at?:string|null};
export interface CrmCompanyUpdateInput extends ApiUpdateCompanyPatchInput {
 clear_fields?:("legal_name"|"domain"|"industry"|"employee_count"|"annual_revenue"|"phone"|"email"|"website")[];
}
const prefix="/api/v1/directory/";
function collection(name:CustomerCollection){
 if(name!=="companies"&&name!=="contacts")throw new TypeError("Invalid CRM directory");
 return prefix+name;
}
export class CustomerDirectoryApi extends ServiceApi{
 /** Name-only read requires crm:company:list or crm:contact:list. */
 labels(name:CustomerCollection,params:CustomerSearch={},options?:RequestOptions<CustomerSearch>){
   const {q,mine,page,size}=params;
   return this.client.post<CrmApiResponse<CustomerPage<CustomerName>>,CustomerSearch>(collection(name)+"/labels",{...(q!==undefined?{q}:{}),...(mine!==undefined?{mine}:{}),...(page!==undefined?{page}:{}),...(size!==undefined?{size}:{})},options);
 }
 /** Search values, including emails and phone numbers, stay out of URLs. */
 contacts(params:ContactSearch={},options?:RequestOptions<ContactSearch>){
   return this.client.post<CrmApiResponse<CustomerPage<ContactSummary>>,ContactSearch>(prefix+"contacts",params,options);
 }
 companies(params:CompanySearch={},options?:RequestOptions<CompanySearch>){
   return this.client.post<CrmApiResponse<CustomerPage<CompanySummary>>,CompanySearch>(prefix+"companies",params,options);
 }
 /** Set archived:false to restore. Use the reviewed version and an operation-specific key. */
 archive(name:CustomerCollection,id:string,change:CustomerArchive,key:string,options?:RequestOptions<CustomerArchive>){
    if(!id||id==="."||id===".."||!key.trim()||key.length>128||/[\r\n]/.test(key))throw new TypeError("Invalid customer or idempotency key");
    return this.client.post<CrmApiResponse<CustomerArchiveReceipt>,CustomerArchive>(collection(name)+"/"+encodeURIComponent(id)+"/archive",change,{...options,headers:{...options?.headers,"Idempotency-Key":key}});
 }
}
