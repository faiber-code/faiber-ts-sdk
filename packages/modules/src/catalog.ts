import {ServiceApi, type Identifier, type RequestOptions} from "@faiber/sdk-core";
import type * as O from "./operations.types.js";
import type { ShopCatalogResponse } from "./contracts.types.js";

export type CatalogSort = "recent"|"changed"|"price"|"stock"|"name";
export type CatalogIssue = "missing_photo"|"no_options"|"price"|"unavailable"|"low";
export interface CatalogLabelQuery {
    search?:string;
    page?:number;
    per_page?:number;
    active?:boolean;
    from?:string;
    before?:string;
    sort?:"name"|"recent";
}
export interface CatalogReviewQuery extends Omit<CatalogLabelQuery,"sort"> {
    ids?:readonly string[];
    category_id?:string;
    issue?:CatalogIssue;
    threshold?:number;
    sort?:CatalogSort;
}
export interface CatalogLabel {
    id:string;
    name:string;
    active:boolean;
}
export interface CatalogPage<T=CatalogLabel> {
    items:T[];
    page_number:number;
    page_size:number;
    total_items:number;
    active:number;
    all:number;
}
export interface CatalogItem extends CatalogLabel {
    image_url:string|null;
    regional:boolean;
    created_at:string;
    changed_at:string;
    variants:number;
    enabled:number;
    flagged:number;
    price_from:string|null;
    price_to:string|null;
    available?:string;
    categories?:{id:string;name:string|null}[];
    /** Batch revision covers this product and its variants. */
    revision:string;
}
export interface CatalogReview extends CatalogPage<CatalogItem> {
    threshold?:number;
    issues:{
        missing_photo:number;
        no_options:number;
        price:number;
        unavailable?:number;
        low?:number;
    };
}
export interface CatalogBatch {
    request_id:string;
    active:boolean;
    items:readonly Pick<CatalogItem,"id"|"revision">[];
}
export interface CatalogReceipt{
    request_id:string;
    active:boolean;
    count:number;
    changed:number;
}
export interface StorefrontFilter{
    page?:number;
    country?:string;
    province?:string;
    city?:string;
}
function revision(tag:string){
    if(!/^[a-f0-9]{64}$/.test(tag))throw new RangeError("A current catalog revision is required");
    return '"'+tag+'"';
}
function condition<T>(tag:string,options?:RequestOptions<T>):RequestOptions<T>{
    return {...options,headers:{...options?.headers,"If-Match":revision(tag)}};
}
function requestKey<T>(key:string,options?:RequestOptions<T>):RequestOptions<T>{
    if(!/^[!-~]{1,200}$/.test(key))throw new RangeError("Choose a stable request identifier");
    return {...options,headers:{...options?.headers,"Idempotency-Key":key}};
}
const path="/api/v1/manage/catalog";
const product=(id:Identifier)=>"/api/v1/shop/products/"+encodeURIComponent(id);
const variant=(id:Identifier)=>"/api/v1/shop/variants/"+encodeURIComponent(id);

export class ProductCatalog extends ServiceApi{
    /** Public variants with optional location codes. */
    storefront(input:StorefrontFilter={},options?:RequestOptions){
        const {page,country,province,city}=input;
        return this.client.get<ShopCatalogResponse>("/api/v1/public/shop/products",{page,country,province,city},options);
    }
    /** product:list. This label projection omits stock and private data. */
    list(input:CatalogLabelQuery={}, options?:RequestOptions) {
        const {search,page,per_page,active,from,before,sort}=input;
        return this.client.get<CatalogPage>(path,{search,page,per_page,active,from,before,sort},options);
    }
    /** product:read and product:read_private. Stock and category grants are independent. */
    review(input:CatalogReviewQuery={},options?:RequestOptions){
        const {ids,search,page,per_page,active,from,before,sort,category_id,issue,threshold}=input;
        if(ids&&(!ids.length||ids.length>100||ids.some(id=>!id.trim()||id.includes(","))))throw new RangeError("Choose 1 to 100 products");
        return this.client.get<CatalogReview>(path+"/review",{search,page,per_page,active,from,before,sort,category_id,issue,threshold,ids:ids?.join(",")},options);
    }
    /** Requires review access and product:update. Reuse an identical request on transport failure. */
    status(input:CatalogBatch,options?:RequestOptions<CatalogBatch>){
        if(!input.request_id||typeof input.active!=="boolean"||!input.items.length||input.items.length>100||
           new Set(input.items.map(item=>item.id)).size!==input.items.length)
            throw new RangeError("Review between 1 and 100 distinct products");
        const items=input.items.map(item=>{revision(item.revision);return {id:item.id,revision:item.revision}});
        return this.client.patch<CatalogReceipt,CatalogBatch>(path+"/status",{request_id:input.request_id,active:input.active,items},options);
    }
    /** Reuse key and input after an uncertain response on receipt-enabled services. */
    createProduct(key:string,input:O.ProductCreateProductPostInput,options?:RequestOptions<O.ProductCreateProductPostInput>){
        return this.client.post<O.ProductCreateProductPostResponse,O.ProductCreateProductPostInput>("/api/v1/shop/products",input,requestKey(key,options));
    }
    createVariant(id:Identifier,key:string,input:O.ProductCreateVariantPostInput,options?:RequestOptions<O.ProductCreateVariantPostInput>){
        return this.client.post<O.ProductCreateVariantPostResponse,O.ProductCreateVariantPostInput>(product(id)+"/variants",input,requestKey(key,options));
    }
    /** For individual changes supply the product detail revision from products.show. */
    updateProduct(id:Identifier,tag:string,input:O.ProductUpdateProductPatchInput,options?:RequestOptions<O.ProductUpdateProductPatchInput>){
        return this.client.patch<O.ProductUpdateProductPatchResponse,O.ProductUpdateProductPatchInput>(product(id),input,condition(tag,options));
    }
    removeProduct(id:Identifier,tag:string,options?:RequestOptions){
        return this.client.delete<O.ProductDeleteProductDeleteResponse>(product(id),condition(tag,options));
    }
    /** For individual changes supply the variant detail revision from variants.show. */
    updateVariant(id:Identifier,tag:string,input:O.ProductUpdateVariantPatchInput,options?:RequestOptions<O.ProductUpdateVariantPatchInput>){
        return this.client.patch<O.ProductUpdateVariantPatchResponse,O.ProductUpdateVariantPatchInput>(variant(id),input,condition(tag,options));
    }
    removeVariant(id:Identifier,tag:string,options?:RequestOptions){
        return this.client.delete<O.ProductDeleteVariantDeleteResponse>(variant(id),condition(tag,options));
    }
}
