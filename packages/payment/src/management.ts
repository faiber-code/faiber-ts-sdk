import {ServiceApi, type RequestOptions} from "@faiber/sdk-core";
import type {CreateGatewayInput, GatewayResponse, GatewayOption, PaymentEnvelope, PaymentTransactionStatus,Transaction,UpdateGatewayInput,VerifyPaymentResponse} from "./types.js";

export type MoneyUnit = "IRR"|"unspecified";
export interface PaymentSelection {gateway_id?:number;service?:string}
export interface PaymentQueueQuery extends PaymentSelection {
  /** Omit text, order, unit and amount filters for a metadata-only listing. */
  summary?:boolean;
  page?:number;
  size?:number;
  status?:PaymentTransactionStatus|"unknown";
  q?:string;
  order_id?:string;
  unit?:MoneyUnit;
  minimum?:number;
  maximum?:number;
  created_from?:string;
  created_before?:string;
}
export interface PaymentLabel{
  uuid:string;
  created_at:string;
  status:PaymentTransactionStatus|null;
  service_name:string;
}
export interface PaymentLine extends PaymentLabel {
  gateway_id:number;
  gateway_name:string|null;
  /** Exact integer in the service's recorded unit. Null means no unit was recorded. */
  amount:string;
  amount_unit:"IRR"|null;
  service_model_type:string|null;
  service_model_id:string|null;
}
export type PaymentQueue = {version:1;total:number;size:number;page:number}&(
  {details:false;items:PaymentLabel[]}|{details:true;items:PaymentLine[]});
export interface PaymentReview extends Omit<Transaction,"callback_url"|"authority"|"user_ip"|"queue_name"|"masked_card_number"|"amount">{
  amount:string;
  revision:string;
  can_verify:boolean;
  can_reject:boolean;
  gateway:GatewayOption|null;
}
export interface PaymentBucket{
  bucket:number;unit:MoneyUnit;status:PaymentTransactionStatus|"unknown";count:number;amount:string;
}
export interface PaymentStatistics{version:1;basis:"created_at";buckets:PaymentBucket[]}

function reviewed<T>(revision:string,options?:RequestOptions<T>):RequestOptions<T>{
 if(!/^[a-f0-9]{64}$/.test(revision))throw new TypeError("Invalid payment revision");
 return {...options,headers:{...options?.headers,"If-Match":'"'+revision+'"'}};
}
const path="/api/v1/transactions";
const gateways="/api/v1/gateways";
/** Management routes require the corresponding current grants. Methods return full Axios responses. */
export class PaymentManagementApi extends ServiceApi{
  /** Search by order or reference in a POST body. List-only grants never receive amounts or order details. */
  queue(filters:PaymentQueueQuery={},options?:RequestOptions<PaymentQueueQuery>){
     return this.client.post<PaymentEnvelope<PaymentQueue>,PaymentQueueQuery>(path+"/queue",filters,options);
  }
  /** One reviewable payment, with no callback, card, token or IP. Requires transaction:read. */
  detail(id:string,options?:RequestOptions){
     return this.client.get<PaymentEnvelope<PaymentReview>>(path+"/"+encodeURIComponent(id)+"/detail",undefined,options);
  }
  /** Requires transaction:statistics. Sparse, zero-based buckets by creation date, grouped by unit and status. */
  statistics(edges:readonly string[],filter:PaymentSelection={},options?:RequestOptions){
     if(edges.length<2||edges.length>128||edges.some((v,i)=>!/(Z|[+-]\d\d:\d\d)$/i.test(v)||!Number.isFinite(Date.parse(v))||(i>0&&Date.parse(v)<=Date.parse(edges[i-1]!)))) throw new RangeError("Invalid payment intervals");
     return this.client.get<PaymentEnvelope<PaymentStatistics>>(path+"/statistics",{...filter,edges:edges.join(",")},options);
  }
  /** Requires transaction:read and transaction:verify. This may commit a provider settlement. */
  verify(id:string,revision:string,options?:RequestOptions){
     return this.client.post<VerifyPaymentResponse>(path+"/"+encodeURIComponent(id)+"/verify",undefined,reviewed(revision,options));
  }
  /** Requires transaction:read and transaction:reject. Only a pending, eligible payment can be rejected. */
  reject(id:string,revision:string,options?:RequestOptions){
     return this.client.post<VerifyPaymentResponse>(path+"/"+encodeURIComponent(id)+"/reject",undefined,reviewed(revision,options));
  }
  /** Inspect a single gateway, even when paused, or all active ones. Never submits a payment. */
  inspectGateway(id?:number,options?:RequestOptions){
     if(id!==undefined&&(!Number.isSafeInteger(id)||id<1)) throw new RangeError("Invalid gateway id");
     return this.client.request<import("./contracts.types.js").PaymentSetupResponse>({...options,method:"POST",url:gateways+"/setup-check",...(id===undefined?{}:{params:{id}})});
  }
  /** Require a new provider and name pair. Changing routing also requires gateway:route. */
  createGateway(input:CreateGatewayInput,options?:RequestOptions<CreateGatewayInput>){
     return this.client.post<GatewayResponse,CreateGatewayInput>(gateways,input,{...options,headers:{...options?.headers,"If-None-Match":"*"}});
  }
  /** Omit options to leave all existing credentials untouched. Pending payments prevent credential replacement. */
  updateGateway(id:number,revision:string,input:UpdateGatewayInput,options?:RequestOptions<UpdateGatewayInput>){
     return this.client.patch<GatewayResponse,UpdateGatewayInput>(gateways+"/"+encodeURIComponent(id),input,reviewed(revision,options));
  }
  /** Only disabled, unused gateways may be removed. Requires gateway:delete. */
  removeGateway(id:number,revision:string,options?:RequestOptions){
     return this.client.delete<GatewayResponse>(gateways+"/"+encodeURIComponent(id),reviewed(revision,options));
  }
}
