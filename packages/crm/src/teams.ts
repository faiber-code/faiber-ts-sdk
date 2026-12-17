import {ServiceApi, type RequestOptions} from "@faiber/sdk-core";
import type {CrmApiResponse,CrmTeam,CrmTeamDetail} from "./types.js";

export interface TeamReview extends CrmTeamDetail {
 revision:string;
 can_delete:boolean;
 workflow_access:boolean;
}
export interface TeamMetadata {
 name:string;
 description:string;
 manager_user_id:string|null;
}
export interface TeamRosterChange {
 upsert:{user_id:string;title:string;capacity:number}[];
 /** Account identifiers, not membership identifiers. */
 remove:string[];
}
export type TeamRemoval={version:number};
export interface TeamRemoved{id:string;deleted:true}

const path=(id:string)=>{
 if(!id||id==="."||id===".."||/[/\\?#\r\n]/.test(id))throw new TypeError("Invalid CRM team identifier");
 return "/api/v1/teams/"+encodeURIComponent(id);
};
function review<T>(revision:string,key:string,options?:RequestOptions<T>){
 if(!/^[a-f0-9]{64}$/.test(revision)||!key.trim()||key.length>128||/[\r\n]/.test(key))
   throw new TypeError("A team revision and operation key are required");
 return {...options,headers:{...options?.headers,"If-Match":'"'+revision+'"',"Idempotency-Key":key}};
}

/** CRM team membership grants access to any workflows assigned to that team.
 * Review the roster again after every change, including membership changes.
 */
export class CrmTeamManagement extends ServiceApi{
 review(id:string,options?:RequestOptions){
  return this.client.get<CrmApiResponse<TeamReview>>(path(id)+"/review",undefined,options);
 }
 revise(id:string,revision:string,details:TeamMetadata,key:string,options?:RequestOptions<TeamMetadata>){
  return this.client.patch<CrmApiResponse<CrmTeam>,TeamMetadata>(path(id),details,review(revision,key,options));
 }
 roster(id:string,revision:string,changes:TeamRosterChange,key:string,options?:RequestOptions<TeamRosterChange>){
  return this.client.patch<CrmApiResponse<CrmTeam>,TeamRosterChange>(path(id)+"/roster",changes,review(revision,key,options));
 }
 /** Only succeeds if the reviewed team is still empty and has no linked work. */
 remove(id:string,revision:string,version:number,key:string,options?:RequestOptions<TeamRemoval>){
  if(!Number.isSafeInteger(version)||version<1)throw new TypeError("A valid team version is required");
  return this.client.request<CrmApiResponse<TeamRemoved>,TeamRemoval>({...review(revision,key,options),method:"DELETE",url:path(id),data:{version}});
 }
}
