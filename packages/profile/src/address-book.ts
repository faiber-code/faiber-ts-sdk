import {ServiceApi,type ApiEnvelope,type Identifier,type QueryParams,type RequestOptions} from "@faiber/sdk-core";
import type {SaveProfileAddressInput} from "./types.js";

export interface AddressLabel {
    id:string;
    title:string;
    created_at:string;
    updated_at:string|null;
}
export interface AddressSummaryPage {
    items:AddressLabel[];
    page:number;
    per_page:number;
    has_more:boolean;
}
export interface ManagedAddress extends AddressLabel {
    country:string|null;
    province:string|null;
    city:string|null;
    postal_code:string|null;
    plate:string|null;
    detail:string|null;
    revision:string;
}
export interface AddressPageQuery extends QueryParams {page?:number;per_page?:number}
export type AddressReceipt=ApiEnvelope<{id:string;revision:string}>;
export type ManagedAddressChanges=Partial<SaveProfileAddressInput>;
function url(owner:Identifier,id?:Identifier){
    const base="/api/v1/profile/"+encodeURIComponent(owner)+"/addresses";
    return id===undefined?base:base+"/"+encodeURIComponent(id);
}
function reviewed<T>(revision:string,options?:RequestOptions<T>):RequestOptions<T>{
    if(!/^[a-f0-9]{64}$/.test(revision))throw new RangeError("Use the revision from addressBook.get");
    return {...options,headers:{...options?.headers,"If-Match":'"'+revision+'"'}};
}
/** Operator address book. Owner is an IDP user UUID, not a local Profile ID.
 * Each method requires its own profile:address action and current visibility scope.
 * For signed-in checkout, use myAddresses / saveMyAddress / deleteMyAddress instead.
 */
export class AddressBook extends ServiceApi{
    /** List returns labels only. Fetch delivery details explicitly when needed. */
    list(owner:Identifier,params?:AddressPageQuery,options?:RequestOptions){
        return this.client.get<ApiEnvelope<AddressSummaryPage>>(url(owner),params,options);
    }
    get(owner:Identifier,id:Identifier,options?:RequestOptions){
        return this.client.get<ApiEnvelope<ManagedAddress>>(url(owner,id),undefined,options);
    }
    /** Duplicate titles return 409 without replacing the existing address. */
    create(owner:Identifier,data:SaveProfileAddressInput,options?:RequestOptions<SaveProfileAddressInput>){
        return this.client.post<AddressReceipt,SaveProfileAddressInput>(url(owner),data,options);
    }
    /** Omitted fields survive. Null clears an optional field. On 412 request a fresh review. */
    update(owner:Identifier,id:Identifier,revision:string,changes:ManagedAddressChanges,options?:RequestOptions<ManagedAddressChanges>){
        return this.client.patch<AddressReceipt,ManagedAddressChanges>(url(owner,id),changes,reviewed(revision,options));
    }
    remove(owner:Identifier,id:Identifier,revision:string,options?:RequestOptions){
        return this.client.delete<ApiEnvelope<{id:string}>>(url(owner,id),reviewed(revision,options));
    }
}
