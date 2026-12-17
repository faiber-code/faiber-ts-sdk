import {ServiceApi, type RequestOptions} from "@faiber/sdk-core";

export type BlockHost="post"|"product"|"category";
export type BlockKind="primary"|"secondary"|"description"|"complementary"|"explanation"|"fulldetail";
export interface BlockOwner {host:BlockHost;target_id:string}
export interface BlockTarget extends BlockOwner {id:string}
export interface BlockStamp{revision:string;request_id:string}
export interface BlockQuery {page?:number;size?:number}
export interface BlockListEntry {
    id:string;content_id:string;kind:BlockKind;preview:string;position:number;
    shared:boolean;missing:boolean;can_edit:boolean;updated_at:string
}
export interface BlockPage<T=BlockListEntry> extends BlockOwner {
    total:number;page:number;size:number;items:T[];revision:string;label:string;active:boolean
}
export interface BlockDetail extends BlockListEntry {content?:string}
export interface BlockLibraryEntry {id:string;used:boolean;preview:string;updated_at:string}
export interface BlockLibraryPage {total:number;page:number;size:number;items:BlockLibraryEntry[]}
export interface BlockSource{id:string;content:string;revision:string}
export interface BlockRevision{version:number;kind:BlockKind;saved_at:string}
export interface BlockHistory extends BlockTarget {items:BlockRevision[];more:boolean}
export interface PriorBlock extends BlockTarget,BlockRevision {content:string}
export interface BlockText {content:string;kind:BlockKind;position:number}
export interface BlockSourceLink {content_id:string;source_revision:string;kind:BlockKind;position:number}
export interface BlockWriteReceipt extends BlockTarget {request_id:string}
export interface BlockPlacement extends BlockTarget {kind:BlockKind;label:string;active:boolean}
export interface BlockImpact extends BlockSource {
    review:string;can_edit:boolean;can_delete:boolean;limited:boolean;total:number;live:number;
    page:number;size:number;items:BlockPlacement[]
}
export interface BlockDestinations {
    id:string;host:BlockHost;total:number;page:number;size:number;items:{id:string;label:string;active:boolean}[]
}
export interface LibraryReceipt{id:string;request_id:string}
export interface LibraryReview{review:string;request_id:string}
export interface LibraryHistory{id:string;target_id:string;host:"library";items:BlockRevision[];more:boolean}
export interface LibraryRevision extends BlockRevision{id:string;target_id:string;host:"library";content:string}
export interface LibraryText{content:string}
export interface LibrarySync extends LibraryText{placements:number}
const validKey=(key:string)=>typeof key==="string"&&/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i.test(key)&&key!=="00000000-0000-0000-0000-000000000000";
function segment(value:string){
    if (!value||value==="."||value==="..") throw new TypeError("Select a record");
    return encodeURIComponent(value)
}
const sourcePath=(id:string)=>root+"/library/"+segment(id);
function libraryHeaders<T>(read:LibraryReview,options?:RequestOptions<T>){
    return reviewed({revision:read.review,request_id:read.request_id},options);
}
type Reply<T>={data:T};

const root="/api/v1/manage/blocks";
function page(target:BlockOwner){
    if(!["post","product","category"].includes(target.host)) throw new TypeError("Unsupported page");
    return root+"/"+target.host+"/"+segment(target.target_id);
}
const item=(target:BlockTarget)=>page(target)+"/"+segment(target.id);
function reviewed<T>(stamp:BlockStamp,options?:RequestOptions<T>):RequestOptions<T>{
    if(!/^[a-f0-9]{64}$/.test(stamp.revision)||!validKey(stamp.request_id)) throw new TypeError("Use a page revision and request UUID");
    return {...options,headers:{...options?.headers,"If-Match":'"'+stamp.revision+'"',"Idempotency-Key":stamp.request_id}};
}
function fields(input:BlockText):BlockText{
    const {content,kind,position}=input;
    return {content,kind,position};
}

/** Linked page text. Changes require the page revision and a distinct request ID. */
export class PageBlocks extends ServiceApi{
    list(target:BlockOwner,query:BlockQuery={},options?:RequestOptions){
        const {page:index,size}=query;
        return this.client.get<Reply<BlockPage>>(page(target),{page:index,size},options);
    }
    get(target:BlockTarget,options?:RequestOptions){
        return this.client.get<Reply<BlockPage<BlockDetail>>>(item(target),undefined,options);
    }
    library(query:BlockQuery&{search?:string}={},options?:RequestOptions){
        const {page,size,search}=query;
        return this.client.get<Reply<BlockLibraryPage>>(root+"/library",{page,size,search},options);
    }
    source(id:string,options?:RequestOptions){
        return this.client.get<Reply<BlockSource>>(sourcePath(id),undefined,options);
    }
    /** Review all accessible placements. A limited review cannot authorize a shared edit. */
    impact(id:string,query:BlockQuery={},options?:RequestOptions){
        const {page,size}=query;
        return this.client.get<Reply<BlockImpact>>(sourcePath(id)+"/review",{page,size},options);
    }
    destinations(id:string,host:BlockHost,query:BlockQuery&{search?:string}={},options?:RequestOptions){
        if(!["post","product","category"].includes(host)) throw new TypeError("Select a destination");
        const {page,size,search}=query;
        return this.client.get<Reply<BlockDestinations>>(sourcePath(id)+"/pages/"+host,{page,size,search},options);
    }
    sourceHistory(id:string,before?:number,options?:RequestOptions){
        return this.client.get<Reply<LibraryHistory>>(sourcePath(id)+"/history",{before},options);
    }
    sourceVersion(id:string,version:number,options?:RequestOptions){
        if(!Number.isSafeInteger(version)||version<1)throw new RangeError("Choose a saved version");
        return this.client.get<Reply<LibraryRevision>>(sourcePath(id)+"/history/"+version,undefined,options);
    }
    createSource(requestId:string,content:string,options?:RequestOptions<LibraryText>){
        if(!validKey(requestId))throw new TypeError("Use a request UUID");
        return this.client.post<Reply<LibraryReceipt>,LibraryText>(root+"/library",{content},{
           ...options,headers:{...options?.headers,"Idempotency-Key":requestId}
        });
    }
    /** Only for unplaced text. The review comes from impact(), never source(). */
    reviseSource(id:string,read:LibraryReview,content:string,options?:RequestOptions<LibraryText>){
        return this.client.patch<Reply<LibraryReceipt>,LibraryText>(sourcePath(id),{content},libraryHeaders(read,options));
    }
    /** Update all reviewed placements after explicit confirmation. */
    syncSource(id:string,read:LibraryReview,input:LibrarySync,options?:RequestOptions<LibrarySync>){
        const {content,placements}=input;
        if(!Number.isSafeInteger(placements)||placements<1)throw new RangeError("Review every placement");
        return this.client.put<Reply<LibraryReceipt>,LibrarySync>(sourcePath(id)+"/sync",{content,placements},libraryHeaders(read,options));
    }
    removeSource(id:string,read:LibraryReview,options?:RequestOptions){
        return this.client.delete<Reply<LibraryReceipt>>(sourcePath(id),libraryHeaders(read,options));
    }
    history(target:BlockTarget,before?:number,options?:RequestOptions){
        return this.client.get<Reply<BlockHistory>>(item(target)+"/history",{before},options);
    }
    version(target:BlockTarget,version:number,options?:RequestOptions){
        if(!Number.isSafeInteger(version)||version<1)throw new RangeError("Choose a saved version");
        return this.client.get<Reply<PriorBlock>>(item(target)+"/history/"+version,undefined,options);
    }
    create(target:BlockOwner,stamp:BlockStamp,input:BlockText,options?:RequestOptions<BlockText>){
        return this.client.post<Reply<BlockWriteReceipt>,BlockText>(page(target),fields(input),reviewed(stamp,options));
    }
    link(target:BlockOwner,stamp:BlockStamp,input:BlockSourceLink,options?:RequestOptions<BlockSourceLink>){
        const {kind,position,content_id,source_revision}=input;
        return this.client.post<Reply<BlockWriteReceipt>,BlockSourceLink>(page(target)+"/link",{kind,position,content_id,source_revision},reviewed(stamp,options));
    }
    update(target:BlockTarget,stamp:BlockStamp,input:BlockText,options?:RequestOptions<BlockText>){
        return this.client.put<Reply<BlockWriteReceipt>,BlockText>(item(target),fields(input),reviewed(stamp,options));
    }
    /** Replaces this placement with an independent copy. No changes to the other pages. */
    makeIndependent(target:BlockTarget,stamp:BlockStamp,input:BlockText,options?:RequestOptions<BlockText>){
        return this.client.put<Reply<BlockWriteReceipt>,BlockText>(item(target)+"/copy",fields(input),reviewed(stamp,options));
    }
    move(target:BlockTarget,stamp:BlockStamp,position:number,options?:RequestOptions<{position:number}>){
        return this.client.patch<Reply<BlockWriteReceipt>,{position:number}>(item(target),{position},reviewed(stamp,options));
    }
    /** Remove only this placement. The underlying text is preserved. */
    detach(target:BlockTarget,stamp:BlockStamp,options?:RequestOptions){
        return this.client.delete<Reply<BlockWriteReceipt>>(item(target),reviewed(stamp,options));
    }
}
