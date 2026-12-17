import {ServiceApi, type RequestOptions} from "@faiber/sdk-core";
import type {MessengerSetupResponse} from "./contracts.types.js";
import type {MessengerEmptyResponse, ProviderResponse} from "./types.js";

/** Only submit credentials on create or explicit rotation. They are never returned by Messenger. */
export type ConnectionSettings =
    | {provider:"smtp";channel:"email";options:{host:string;port:465|587;from_email:string;username?:string;password?:string}}
    | {provider:"firebase";channel:"push_notification";options:{project_id:string;credentials_json:string;application_id?:string}}
    | {provider:"ghasedak";channel:"sms"|"sms-otp";options:{api_key:string;template_name?:string}}
    | {provider:"armaghan";channel:"sms"|"sms-otp";options:{username:string;password:string;number:string}}
    | {provider:"kavenegar";channel:"sms";options:{api_key:string;number:string}}
    | {provider:"kavenegar";channel:"sms-otp";options:{api_key:string;kavenegar_template:string}}
    | {provider:"melipayamak";channel:"sms";options:{username:string;password:string;number:string}}
    | {provider:"melipayamak";channel:"sms-otp";options:{username:string;password:string;melipayamak_body_id:string}}
    | {provider:"smsir";channel:"sms";options:{api_key:string;number:string}}
    | {provider:"smsir";channel:"sms-otp";options:{api_key:string;smsir_template_id:string;smsir_parameter?:string}}
    | {provider:"ippanel";channel:"sms";options:{api_key:string;number:string}}
    | {provider:"ippanel";channel:"sms-otp";options:{api_key:string;number:string;ippanel_pattern_code:string;ippanel_parameter?:string}};

export type NewDeliveryConnection = ConnectionSettings & {name:string;priority?:number;enabled?:false};
export type DeliveryChanges = {name?:string;priority?:number;enabled?:boolean} & (
    ConnectionSettings | {provider?:never;channel?:never;options?:never}
);

function checked<D>(revision:string,options?:RequestOptions<D>):RequestOptions<D> {
    if(!/^[a-f0-9]{64}$/.test(revision)) throw new TypeError("Invalid connection revision");
    return {...options,headers:{...options?.headers,"If-Match":'"'+revision+'"'}};
}
function numeric(id:number) {
    if(!Number.isSafeInteger(id)||id<1) throw new RangeError("Invalid connection id");
    return String(id);
}
const services="/api/v1/services";
export class DeliveryConnections extends ServiceApi {
    /** Check one connection, including paused ones, or refresh all active channels. No test message is sent. */
    inspect(id?:number,options?:RequestOptions) {
        return this.client.request<MessengerSetupResponse>({...options,method:"POST",url:services+"/setup-check",
            ...(id===undefined?{}:{params:{id:Number(numeric(id))}})});
    }
    /** Create only when this channel, provider and name combination is new. Paused by default. */
    create(input:NewDeliveryConnection,options?:RequestOptions<NewDeliveryConnection>){
        const body:NewDeliveryConnection={...input,enabled:false};
        return this.client.post<ProviderResponse,NewDeliveryConnection>(services+"/paused",body,{...options,headers:{...options?.headers,"If-None-Match":"*"}});
    }
    /** PATCH only reviewed fields. Omit options to leave all existing credentials untouched. */
    update(id:number,revision:string,input:DeliveryChanges,options?:RequestOptions<DeliveryChanges>){
        return this.client.patch<ProviderResponse,DeliveryChanges>(services+"/"+numeric(id),input,checked(revision,options));
    }
    /** Pause the connection before removal. */
    remove(id:number,revision:string,options?:RequestOptions){
        return this.client.delete<MessengerEmptyResponse>(services+"/"+numeric(id),checked(revision,options));
    }
}
