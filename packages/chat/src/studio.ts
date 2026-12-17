import {StudioLibrary} from "./studio-library.js";
export * from "./studio-library.js";
import {ServiceApi,type RequestOptions} from '@faiber/sdk-core';
export interface StudioImageReference {mime_type:'image/jpeg'|'image/png'|'image/webp';data_base64:string;name?:string}
export interface StudioImageModel {id:string;label:string;model:string;available:boolean;reason:string|null;unit_price:number|null;currency:string|null;max_reference_images:number}
export interface StudioImageCatalog {models:StudioImageModel[]}
export interface StudioImageRequest {request_id:string;prompt:string;model_id:string;confirmed_cost:number;currency:string;size:'1024x1024'|'1536x1024'|'1024x1536';images:StudioImageReference[]}
export interface StudioImageRun {id:string;indexed?:boolean;status:'queued'|'running'|'completed'|'failed'|'cancelled';progress:number;model:string;error:string|null;estimated_cost:number|null;actual_cost:number|null}
export interface StudioImageContent {mime_type:'image/png'|'image/jpeg'|'image/webp';data_base64:string;provider:string;model:string}
export interface StudioResponse<T>{data:T}
export interface StudioVideoModel {id:string;label:string;model:string;seconds:number[];sizes:('1280x720'|'720x1280')[];requires_reference:boolean;accepts_reference?:boolean|null;unit_price:number;currency:string;available:boolean;features?:{audio:boolean;dialogue:boolean;detail:boolean;silent:boolean}}
export interface StudioVideoCatalog {models:StudioVideoModel[]}
export interface StudioVideoRequest {request_id:string;confirmed_cost?:number;prompt:string;model_id:string;seconds:number;size:'1280x720'|'720x1280';image?:Pick<StudioImageReference,'mime_type'|'data_base64'>;options?:{silent?:boolean;detail?:boolean;draft?:boolean}}
export interface StudioVideoRun {id:string;indexed?:boolean;status:'queued'|'running'|'completed'|'failed';progress:number;model:string;seconds:number;size:string;estimated_cost:number|null;actual_cost:number|null;error:string|null;retryable:boolean;mime_type?:'audio/mpeg'|'video/mp4'}
export type StudioAudioMode = 'music'|'effect'|'voice'|'dub';
export interface StudioAudioOptions {
 seconds?:number;
 style?:string;
 voice?:'narrator'|'warm'|'calm'|'bright';
 instrumental?:boolean;
 precision?:boolean;
 looped?:boolean;
 source_url?:string;
 target_language?:'fa'|'en'|'ar'|'tr'|'de'|'fr'|'es';
}
export interface StudioAudioRequest {
 request_id:string;
 mode:StudioAudioMode;
 prompt:string;
 options:StudioAudioOptions;
 confirmed_cost?:number;
}
/** Request shared by the non-rendering price and conversation-plan operations. */
export type StudioAudioQuoteRequest = Omit<StudioAudioRequest, "confirmed_cost">;
/** Use the exact amount from the quote and preserve request_id on transport retries. */
export interface StudioAudioSubmission extends StudioAudioRequest {confirmed_cost:number}
export interface StudioAudioMessages {
 user_message:import("./types.js").ChatMessage;
 assistant_message:import("./reviewed-wire.js").ChatHistoryMessage;
}
/** Distinct UUIDs of completed attachments in the same conversation. */
export interface AssistantMessageFiles {attachment_ids:string[]}
export interface StudioAudioQuote {model:string;estimated_cost:number;currency:'IRR';available:boolean;mime_type:'audio/mpeg'|'video/mp4'}
/** First-party metered image generation using the same authenticated client as
 * Chat/LLM/STT/TTS. No task-MCP connector or media OAuth grant is required.
 * Provider credentials, project billing and user credit settlement stay on the server. */
export class ChatStudioApi extends ServiceApi{
 readonly library=new StudioLibrary(this.client);
 /** List available video models and current per-second pricing. Requires chat:ai + chat:studio:read. */
 videoModels(options?:RequestOptions){return this.client.get<StudioResponse<StudioVideoCatalog>>('/api/v1/studio/video-models',undefined,options)}
 /** Start an owned durable video job. Credit is reserved server-side. Supply confirmed_cost for fresh per-second price validation on supported Chat deployments. Requires chat:studio:generate.
  * Reuse request_id and identical inputs on transport retries. Never automatically resubmit a failed job. */
 generateVideo(input:StudioVideoRequest,options?:RequestOptions<StudioVideoRequest>){return this.client.post<StudioResponse<StudioVideoRun>,StudioVideoRequest>('/api/v1/studio/videos',input,options)}
 /** Poll owned video progress. Requires chat:studio:read. Terminal failures expose retryable. */
 videoRun(id:string,options?:RequestOptions){return this.client.get<StudioResponse<StudioVideoRun>>(`/api/v1/studio/videos/${encodeURIComponent(id)}`,undefined,options)}
 /** Download a completed MP4 for attachment storage. Requires chat:studio:read. */
 videoContent(id:string,options?:RequestOptions){return this.client.get<Blob>(`/api/v1/studio/videos/${encodeURIComponent(id)}/content`,undefined,{responseType:'blob',timeout:180000,...options})}
 /** Create a user prompt and a pending assistant plan in an accessible AI conversation.
  * Requires chat:write, chat:ai and chat:studio:generate. Does not submit a render.
  * Returns both messages, or rejects on invalid input, unauthorized access or unavailable Studio. */
 planAudioMessage(conversationId:string,input:StudioAudioQuoteRequest,options?:RequestOptions<StudioAudioQuoteRequest>){
  return this.client.post<StudioResponse<StudioAudioMessages>,StudioAudioQuoteRequest>(`/api/v1/conversations/${encodeURIComponent(conversationId)}/studio/audio-message`,input,options);
 }
 /** Attach 1–20 distinct uploads to a conversation's existing assistant reply with chat:write.
  * Returns the updated reply with attachments. Rejects duplicate or unrelated uploads. */
 attachFiles(messageId:string,input:AssistantMessageFiles,options?:RequestOptions<AssistantMessageFiles>){
  return this.client.post<StudioResponse<import("./reviewed-wire.js").ChatHistoryMessage>,AssistantMessageFiles>(`/api/v1/messages/${encodeURIComponent(messageId)}/attachments`,input,options);
 }
 /** Price a request with chat:ai and chat:studio:generate. No provider render is submitted. */
 quoteAudio(input:StudioAudioRequest,options?:RequestOptions<StudioAudioRequest>){
  return this.client.post<StudioResponse<StudioAudioQuote>,StudioAudioRequest>('/api/v1/studio/audio/quote',input,options);
 }
 /** Submit against the confirmed quote. Reuse request_id and inputs after timeouts. */
 generateAudio(input:StudioAudioRequest,options?:RequestOptions<StudioAudioRequest>){
  return this.client.post<StudioResponse<StudioVideoRun>,StudioAudioRequest>('/api/v1/studio/audio',input,options);
 }
 /** Read progress with chat:ai and chat:studio:read. Failures reject with AxiosError. */
 audioRun(id:string,options?:RequestOptions){
  return this.client.get<StudioResponse<StudioVideoRun>>(`/api/v1/studio/audio/${encodeURIComponent(id)}`,undefined,options);
 }
 /** Download a completed audio or dubbing result with chat:ai and chat:studio:read. */
 audioContent(id:string,options?:RequestOptions){
  return this.client.get<Blob>(`/api/v1/studio/audio/${encodeURIComponent(id)}/content`,undefined,{responseType:'blob',timeout:180000,...options});
 }
 /** Inspect live pricing/availability. Requires chat:ai + chat:studio:read. */
 models(options?:RequestOptions){return this.client.get<StudioResponse<StudioImageCatalog>>('/api/v1/studio/image-models',undefined,options)}
 /** Submit using the exact current server quote; apps may start automatically. Requires chat:studio:generate.
  * Preserve request_id on retries; 409 means price changed or the previous outcome is uncertain.
  * Only image references are accepted. Original videos must never enter this operation. */
 generate(input:StudioImageRequest,options?:RequestOptions<StudioImageRequest>){return this.client.post<StudioResponse<StudioImageRun>,StudioImageRequest>('/api/v1/studio/images',input,{timeout:180000,...options})}
 /** Read an owned run; requires chat:studio:read. Queued does not mean generated. */
 run(id:string,options?:RequestOptions){return this.client.get<StudioResponse<StudioImageRun>>(`/api/v1/studio/images/${encodeURIComponent(id)}`,undefined,options)}
 /** Fetch a completed owned image; never feed returned base64 into text model context. */
 image(id:string,options?:RequestOptions){return this.client.get<StudioResponse<StudioImageContent>>(`/api/v1/studio/images/${encodeURIComponent(id)}/content`,undefined,options)}
 /** Cancel an owned generation. Requires chat:studio:cancel; provider-side completion can race cancellation. */
 cancel(id:string,options?:RequestOptions){return this.client.post<StudioResponse<StudioImageRun>>(`/api/v1/studio/images/${encodeURIComponent(id)}/cancel`,{},options)}
}
