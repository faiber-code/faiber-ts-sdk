import {ServiceApi, type ApiEnvelope, type Identifier, type QueryParams, type RequestOptions} from "@faiber/sdk-core";
import type {AssetAchievementRules} from "./contracts.types.js";
import type {Asset,Rank,AssetAction,UpdateAssetActionInput,UpdateAssetInput,UpdateRankInput} from "./types.js";

export interface ClubBucket {start:string;actions:number;participants:number;claims:number}
export interface ClubStatistics {buckets:ClubBucket[];unique_members:number}
export interface ClubPage<T>{items:T[];page:number;limit:number;total:number}
export interface ClubPageQuery extends QueryParams{page_number?:number;limit?:number}
export interface ClubMemberQuery extends ClubPageQuery{profile_id?:string;asset_id?:string;min_xp?:string|number;max_xp?:string|number}
export interface ClubMember {profile_id:string;xp:string;badges:number}
export interface ClubHolding {asset_id:string;title:string;name:string;type:"xp"|"badge"|"gem";quantity:string;earned_at:string|null}
export interface ClubProfile {profile_id:string;xp:string;holdings:ClubHolding[]}
export interface RewardExample {achievement_assets:AssetAchievementRules;action_count:number;consecutive_days:number;event_value?:number|string|null}
export interface RewardMatches {before_caps:true;matches:{index:number;rewards:{asset_name:string;quantity:string}[]}[]}
export interface ClubGiftOption {action_id:string;action_label:string;asset_id:string;asset_label:string;points:number;fingerprint:string}
export interface ClubGiftSettings{label:string;capacity:number;expires_at:string}
export interface ClubGiftListItem extends ClubGiftSettings{id:string;points:number;claimed:number;active:boolean;created_at:string;revision:number}
export interface ClubGift extends ClubGiftListItem, Omit<ClubGiftOption,"fingerprint">{updated_at:string}
export interface CreateClubGift extends ClubGiftSettings{action_id:string;fingerprint:string;request_id:string}
export interface EditClubGift extends ClubGiftSettings{expected_revision:number;active:boolean}
export type IssuedClubGift={gift:ClubGift;code:string;replayed:false}|{gift:ClubGift;replayed:true;code?:never};
export interface ClubDefinitionMap {assets:Asset;actions:AssetAction;ranks:Rank}
export interface ClubChangeMap {assets:UpdateAssetInput;actions:UpdateAssetActionInput;ranks:UpdateRankInput}
type Kind=keyof ClubDefinitionMap;
function reviewedOptions<T>(version:string,options?:RequestOptions<T>):RequestOptions<T>{
    if(!/^[a-f0-9]{64}$/.test(version)) throw new RangeError("Expected reviewed asset revision");
    return {...options,headers:{...options?.headers,"If-Match":'"'+version+'"'}};
}
const id=(value:Identifier)=>encodeURIComponent(value);
const root="/api/v1/club";
/** Managed loyalty data. All identifiers and amounts are scoped to this project. */
export class AssetClubApi extends ServiceApi {
    /** Two equal sets of windows plus the last exclusive edge. Requires asset:club:statistics. */
    statistics(edges:readonly string[],options?:RequestOptions){
        if(edges.length<3||edges.length%2===0||edges.length>65||edges.some((s,i)=>!Number.isFinite(Date.parse(s))||(i>0&&Date.parse(s)<=Date.parse(edges[i-1]!)))) throw new RangeError("Invalid reporting boundaries");
        return this.client.get<ApiEnvelope<ClubStatistics>>(root+"/statistics",{edges:edges.join(",")},options);
    }
    /** Current loyalty points only. Maximum points is exclusive. Requires asset:club_member:list. */
    members(params?:ClubMemberQuery,options?:RequestOptions){
        return this.client.get<ApiEnvelope<ClubPage<ClubMember>>>(root+"/members",params,options);
    }
    /** Requires asset:club_member:read. Excludes billing and payments. */
    member(profileId:Identifier,options?:RequestOptions){
        return this.client.get<ApiEnvelope<ClubProfile>>(root+"/members/"+id(profileId),undefined,options);
    }
    /** Run the actual matcher without applying caps or funding. Requires asset:action:read. */
    preview(input:RewardExample,options?:RequestOptions<RewardExample>){
        return this.client.post<ApiEnvelope<RewardMatches>,RewardExample>(root+"/preview",input,options);
    }
    /** Only available for authorized gift creators with action and asset read permission. */
    giftOptions(options?:RequestOptions){
        return this.client.get<ApiEnvelope<{funded:boolean;items:ClubGiftOption[]}>>(root+"/gift-options",undefined,options);
    }
    /** Requires asset:gift:list. Codes are absent. */
    gifts(params?:ClubPageQuery&{q?:string},options?:RequestOptions){
        return this.client.get<ApiEnvelope<ClubPage<ClubGiftListItem>>>(root+"/gifts",params,options);
    }
    /** Requires asset:gift:read. */
    gift(giftId:Identifier,options?:RequestOptions){
        return this.client.get<ApiEnvelope<ClubGift>>(root+"/gifts/"+id(giftId),undefined,options);
    }
    /** Creates a paused, fixed-points gift. Retry with the identical request_id and payload. The secret returns only once. */
    createGift(input:CreateClubGift,options?:RequestOptions<CreateClubGift>){
        return this.client.post<ApiEnvelope<IssuedClubGift>,CreateClubGift>(root+"/gifts",input,options);
    }
    /** Requires asset:gift:update. A stale claim count or revision returns a conflict. */
    editGift(giftId:Identifier,input:EditClubGift,options?:RequestOptions<EditClubGift>){
        return this.client.patch<ApiEnvelope<ClubGift>,EditClubGift>(root+"/gifts/"+id(giftId),input,options);
    }
    /** Invalidates the previous code. Requires asset:gift:rotate. Do not log or persist the response. */
    rotateGift(giftId:Identifier,expected_revision:number,options?:RequestOptions<{expected_revision:number}>){
        return this.client.post<ApiEnvelope<{gift:ClubGift;code:string}>,{expected_revision:number}>(root+"/gifts/"+id(giftId)+"/rotate",{expected_revision},options);
    }
    /** Only the authenticated member can claim. Requires asset:gift:redeem_own. Pass the code in the body only. */
    redeem(code:string,options?:RequestOptions<{code:string}>){
        return this.client.post<ApiEnvelope<{points:number;duplicate:boolean}>,{code:string}>("/api/v1/me/club/redeem",{code},options);
    }
    /** Requires the corresponding asset, rank or action update permission. Never downgrade a conditional write. */
    update<K extends Kind>(kind:K,recordId:Identifier,revision:string,changes:ClubChangeMap[K],options?:RequestOptions<ClubChangeMap[K]>){
        return this.client.patch<ApiEnvelope<ClubDefinitionMap[K]&{revision:string}>,ClubChangeMap[K]>("/api/v1/"+kind+"/"+id(recordId),changes,reviewedOptions(revision,options));
    }
    /** Requires the corresponding asset, rank or action delete permission. */
    archive(kind:Kind,recordId:Identifier,revision:string,options?:RequestOptions){
        return this.client.delete<ApiEnvelope<null>>("/api/v1/"+kind+"/"+id(recordId),reviewedOptions(revision,options));
    }
}
