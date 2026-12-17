export interface PresentationFile {id:string; name:string; media_type:string; size_bytes:number}
export interface WhiteboardMark {
 id:string;
 tool:"pen"|"highlighter"|"line"|"arrow"|"rectangle"|"ellipse"|"text";
 ink:"neutral"|"blue"|"red"|"green"|"amber"|"purple"|"teal"|"pink"|"orange"|"gray";
 points:[number,number][]; text?:string|null;
}
export type PresentationStage =
 | {mode:"idle"} | {mode:"board";public:boolean}
 | {mode:"file";file:string;page:number;seconds:number;playing:boolean;changed_at_ms:number};
export interface PresentationState {
 revision:number; server_time_ms:number;
 /** Unchanged revisions return the two counters alone. */
 stage?:PresentationStage; surface?:string|null; active_file?:PresentationFile|null;
 files?:PresentationFile[]; marks?:{mark:WhiteboardMark;own:boolean}[]; host?:boolean;
}
export type PresentationAction =
 | {action:"board";public:boolean} | {action:"present";file:string}
 | {action:"page";file:string;page:number}
 | {action:"playback";file:string;seconds:number;playing:boolean}
 | {action:"stop"}
 | {action:"draw";surface:string;page:number;mark:WhiteboardMark}
 | {action:"undo";surface:string;page:number;id:string}
 | {action:"clear";surface:string;page:number};
export interface CompositionReview {
 egress_id:string; provider_started_at_ns:string;
 acknowledge_provider_still_reports_active:boolean;
 acknowledge_provider_stalled_starting?:boolean;
 acknowledge_replacement_render:boolean;
 stop_result:string; description:string;
 snapshots:{observed_at:string;all_registered_workers_checked:boolean;workers:{instance_id:string;runtime_read_succeeded:boolean;active_egress_ids:string[]}[]}[];
}
export interface StandaloneSession {
 id:string;name:string;starts_at:string|null; ends_at:string|null; ended_at:string|null;
 ended:boolean;invite_token:string;ready:boolean;
}
export interface PublicRoomBrand {title?:string|null;theme?:string;default_locale?:string;default_theme?:string;icon_url?:string|null}
export interface TutoringState {
 state:string;can_manage:boolean;question_limit:number;
 tariff:{model_ref:string;revision:string;reserve_toman:number;currency:string;input_per_million:string;output_per_million:string;cached_input_per_million:string|null}|null;
 repriced?:boolean;remaining?:number;pending?:boolean;
 turns?:{request_id:string;question:string;answer:string}[];last_failed_request_id?:string|null;
}
export interface WalletPage<T> {items:T[];page:number;has_more:boolean}
export interface WalletMovement {id:string;amount_toman:number;balance_after_toman:number;kind:string;room_id:string|null;created_at:string}
export interface ClassBill {room_id:string;name:string;minute_rate_toman:number;amount_toman:number;started_at:string;ended:boolean;attendees:number}
