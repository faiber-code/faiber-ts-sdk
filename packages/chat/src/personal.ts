import { ServiceApi, type QueryParams, type RequestOptions, type JsonValue } from '@faiber/sdk-core';
export interface PersonalChatResponse<T> {status:'success';data:T;meta:null}
/** Minimal caller-authorized display projection; private directory fields are never included. Null names preserve chat availability when the directory is unavailable. */
export interface ChatParticipantProfile {user_id:string;first_name_fa:string|null;last_name_fa:string|null;first_name_en:string|null;last_name_en:string|null}
export interface ConversationSummary {id:string;title:JsonValue;kind:string;last_sequence:number;last_read_sequence:number;unread_count:number;participants?:ChatParticipantProfile[]}
export interface ConversationSummaryPage {items:ConversationSummary[];next_cursor:string|null}
export interface ConversationSummaryQuery extends QueryParams {cursor?:string;limit?:number}
export interface ChatUnreadCount {unread_count:number}
/** Durable event payload is stored JSON and varies with the event producer; fetch a fresh summary after invalidation. */
export interface PersonalChatEvent {sequence:number;conversation_id:string;payload:JsonValue}
export interface PersonalChatEventPage {events:PersonalChatEvent[];cursor:number;has_more:boolean}
export interface PersonalChatEventQuery extends QueryParams {cursor?:number;wait_seconds?:number}
export interface PersonalChatRealtimeConfig {ws_url:string;app_key:string;channel:string;event:string}
export interface PersonalChatRealtimeAuthInput {socket_id:string;channel_name:string}
export interface PersonalChatRealtimeAuth {auth:string}
export interface InboxFilters {
  kind?:'direct'|'group'|'channel';
  unread?:boolean;
  cursor?:string;
  limit?:number;
}
export interface InboxSearch extends InboxFilters {
  /** Literal match against a title or a visible human message. */
  q?:string;
  participant_id?:string;
}
export interface InboxListing {
  id:string;
  kind:'direct'|'group'|'channel';
  title:JsonValue;
  last_message_at:string|null;
  last_unread_at:string|null;
  unread_count:number;
}
export interface InboxPreview {
  id:string;
  sequence:number;
  sender_id:string|null;
  message_type:string;
  text:string;
  created_at:string;
}
export interface InboxThread extends InboxListing {
  participants:ChatParticipantProfile[];
  last_sequence:number;
  last_read_sequence:number;
  matched:boolean;
  preview:InboxPreview|null;
}
export interface InboxPage<T extends InboxListing> {
  version:1;
  items:T[];
  direct_only:boolean;
  next_cursor:string|null;
}
export interface InboxStatistics {sent:number[];received:number[]}
/** Current authenticated member's conversations. List, detail and counts use independent permissions. */
export class PersonalChatApi extends ServiceApi {
 /**
  * Conversation labels without participants, message previews or transcript cursors.
  * @param query Optional cursor, kind, unread filter and page size (1–100).
  * @param options Per-request overrides including timeout and cancellation.
  * @returns Active human memberships authorized by chat:inbox:list.
  */
 listInbox(query:InboxFilters={},options?:RequestOptions){
    return this.client.get<PersonalChatResponse<InboxPage<InboxListing>>>('/api/v1/me/inbox',{...query},options);
 }
 /**
  * Load activity timestamps without participants or message body previews.
  * @param query Optional cursor, kind, unread filter and page size (1–100).
  * @param options Per-request overrides including timeout and cancellation.
  * @returns Scoped activity rows for the current member with chat:read.
  */
 inboxActivity(query:InboxFilters={},options?:RequestOptions){
    return this.client.post<PersonalChatResponse<InboxPage<InboxListing>>>('/api/v1/me/inbox/search',{...query,summary:true},options);
 }
 /**
  * Search before pagination. Filters and message text are sent only in the POST body.
  * @param input Limit to one participant, kind, unread state or a literal (up to 160 characters).
  * @param options Per-request overrides including timeout and cancellation.
  * @returns Matching current user's threads and latest or matching previews, requires chat:read.
  */
 searchInbox(input:InboxSearch={},options?:RequestOptions<InboxSearch>){
    return this.client.post<PersonalChatResponse<InboxPage<InboxThread>>,InboxSearch>('/api/v1/me/inbox/search',input,options);
 }
 /**
  * Count visible human messages within consecutive half-open time intervals.
  * @param edges Strictly increasing, zoned RFC3339 timestamps (2–128).
  * @param options Per-request overrides including timeout and cancellation.
  * @returns Sent and received series within active memberships, requires chat:inbox:statistics.
  */
 inboxInsights(edges:readonly string[],options?:RequestOptions){
    if(edges.length<2||edges.length>128||edges.some((v,i)=>!/(Z|[+-]\d\d:\d\d)$/i.test(v)||!Number.isFinite(Date.parse(v))||(i>0&&Date.parse(v)<=Date.parse(edges[i-1]!)))) throw new RangeError("Invalid inbox interval edges");
    return this.client.get<PersonalChatResponse<InboxStatistics>>('/api/v1/me/inbox/insights',{edges:edges.join(',')},options);
 }
 /** Paginated summaries include actual incoming unread-message counts; membership is enforced server-side. */
 conversations(query?:ConversationSummaryQuery,options?:RequestOptions){return this.client.get<PersonalChatResponse<ConversationSummaryPage>>('/api/v1/me/conversations',query,options);}
 /** Get the aggregate incoming unread-message count across active memberships. */
 unreadCount(options?:RequestOptions){return this.client.get<PersonalChatResponse<ChatUnreadCount>>('/api/v1/me/unread-count',undefined,options);}
 /** Initialize before loading a snapshot, then resume from the returned cursor. Invalid cursors require resynchronization. Default timeout exceeds the 25-second server wait. */
 events(query?:PersonalChatEventQuery,options?:RequestOptions){return this.client.get<PersonalChatResponse<PersonalChatEventPage>>('/api/v1/me/events',query,{timeout:35000,...options});}
 /** Configuration is scoped to this organization and user; 502 indicates unavailable realtime. */
 realtimeConfig(options?:RequestOptions){return this.client.get<PersonalChatResponse<PersonalChatRealtimeConfig>>('/api/v1/me/realtime/config',undefined,options);}
 /** Authorize only the current user's private channel; another channel returns 403. */
 realtimeAuth(input:PersonalChatRealtimeAuthInput,options?:RequestOptions<PersonalChatRealtimeAuthInput>){return this.client.post<PersonalChatRealtimeAuth,PersonalChatRealtimeAuthInput>('/api/v1/me/realtime/auth',input,options);}
}

/** Server-only notification evidence intentionally excludes message content and profile data. */
export interface ChatNotificationRecipient { user_id:string; unread:boolean }
export interface ChatNotificationContext {
 message_id:string; conversation_id:string; sender_id:string|null; sequence:number;
 kind:'direct'|'group'|'channel'|'ai'; recipients:ChatNotificationRecipient[];
}
export interface ChatProcessHealth {service:'infera-chat';version:string;status:'healthy';ai_execution:'infera-agentic'}
