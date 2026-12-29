import { CameraApi } from "@faiber/faiber-camera";
import { AccountingApi } from "@faiber/faiber-accounting";
import { ErpApi } from "@faiber/faiber-erp";
import { GisApi } from "@faiber/faiber-gis";
import { FaiberClient, OpenApiClient, type FaiberSdkConfig, type OpenApiPaths, type ServiceName } from "@faiber/sdk-core";
import { AssetApi } from "@faiber/faiber-asset";
import { CrmApi } from "@faiber/faiber-crm";
import { FlowApi } from "@faiber/faiber-flow";
import { IdpApi } from "@faiber/faiber-idp";
import { LmsApi } from "@faiber/faiber-lms";
import { KnowledgeApi } from "@faiber/faiber-knowledge";
import { ChatApi } from "@faiber/faiber-chat";
import { ManageApi } from "@faiber/faiber-manage";
import { MessengerApi } from "@faiber/faiber-messenger";
import { ModulesApi } from "@faiber/faiber-modules";
import { PaymentApi } from "@faiber/faiber-payment";
import { ProfileApi } from "@faiber/faiber-profile";
import { ReservationApi } from "@faiber/faiber-reservation";
import { SessionApi } from "@faiber/faiber-session";
import { SocialApi } from "@faiber/faiber-social";
import { VersionApi } from "@faiber/faiber-version";
import { StateApi } from "@faiber/faiber-state-sdk";
import { DrmApi } from "@faiber/faiber-drm";
import { TaskApi } from "@faiber/faiber-task";
import { describeFaiber, FAIBER_SERVICE_CAPABILITIES } from "./capabilities.js";
export interface FaiberServiceApis {
    idp: IdpApi;
    profile: ProfileApi;
    modules: ModulesApi;
    asset: AssetApi;
    payment: PaymentApi;
    messenger: MessengerApi;
    crm: CrmApi;
    lms: LmsApi;
    reservation: ReservationApi;
    session: SessionApi;
    version: VersionApi;
    flow: FlowApi;
    social: SocialApi;
    knowledge: KnowledgeApi;
   chat: ChatApi;
    manage: ManageApi;
    state: StateApi;
    drm: DrmApi;
    task: TaskApi;
    erp: ErpApi;
    accounting: AccountingApi;
    camera: CameraApi;
    gis: GisApi;
}
export class FaiberSDK {
    /** Machine-readable catalog for IDEs and AI agents choosing a Faiber capability. */
    static readonly capabilities = FAIBER_SERVICE_CAPABILITIES;
    /** Machine-readable catalog for IDEs and AI agents choosing a Faiber capability. */
    readonly capabilities = FAIBER_SERVICE_CAPABILITIES;
    private readonly clients = new Map<ServiceName, FaiberClient>();
    private readonly apis = new Map<ServiceName, unknown>();
    constructor(readonly config: FaiberSdkConfig) { }
    service(name: ServiceName): FaiberClient {
        let client = this.clients.get(name);
        if (!client) {
            client = new FaiberClient(name, this.config);
            this.clients.set(name, client);
        }
        return client;
    }
    /** Typed access to every generated OpenAPI operation for a service. */
    operations<Paths extends OpenApiPaths>(name: ServiceName): OpenApiClient<Paths> {
        return new OpenApiClient<Paths>(this.service(name));
    }
    private api<T>(name: ServiceName, create: (client: FaiberClient) => T): T {
        let api = this.apis.get(name) as T | undefined;
        if (!api) {
            api = create(this.service(name));
            this.apis.set(name, api);
        }
        return api;
    }
    get idp(): IdpApi { return this.api("idp", (client) => new IdpApi(client)); }
    get profile(): ProfileApi { return this.api("profile", (client) => new ProfileApi(client)); }
    get modules(): ModulesApi { return this.api("modules", (client) => new ModulesApi(client)); }
    get asset(): AssetApi { return this.api("asset", (client) => new AssetApi(client)); }
    get payment(): PaymentApi { return this.api("payment", (client) => new PaymentApi(client)); }
    get messenger(): MessengerApi { return this.api("messenger", (client) => new MessengerApi(client)); }
    get crm(): CrmApi { return this.api("crm", (client) => new CrmApi(client)); }
    get lms(): LmsApi { return this.api("lms", (client) => new LmsApi(client)); }
    get reservation(): ReservationApi { return this.api("reservation", (client) => new ReservationApi(client)); }
    get session(): SessionApi { return this.api("session", (client) => new SessionApi(client)); }
    get version(): VersionApi { return this.api("version", (client) => new VersionApi(client)); }
    get flow(): FlowApi { return this.api("flow", (client) => new FlowApi(client)); }
    get social(): SocialApi { return this.api("social", (client) => new SocialApi(client)); }
    get knowledge(): KnowledgeApi { return this.api("knowledge", (client) => new KnowledgeApi(client)); }
   get chat(): ChatApi { return this.api("chat", (client) => new ChatApi(client)); }
    get manage(): ManageApi { return this.api("manage", (client) => new ManageApi(client)); }
    get state(): StateApi { return this.api("state", (client) => new StateApi(client)); }
    get drm(): DrmApi { return this.api("drm", (client) => new DrmApi(client)); }
    get task(): TaskApi { return this.api("task", (client) => new TaskApi(client)); }
    get erp(): ErpApi { return this.api("erp", (client) => new ErpApi(client)); }
    get accounting(): AccountingApi { return this.api("accounting", (client) => new AccountingApi(client)); }
    get camera(): CameraApi { return this.api("camera", (client) => new CameraApi(client)); }
    get gis(): GisApi { return this.api("gis", (client) => new GisApi(client)); }
    /** Explains one service or returns the complete service catalog. */
    describe(service?: ServiceName) { return describeFaiber(service); }
}
export * from "@faiber/sdk-core";
export { AssetApi, ChatApi, CrmApi, DrmApi, FlowApi, IdpApi, KnowledgeApi, LmsApi, ManageApi, MessengerApi, ModulesApi, PaymentApi, ProfileApi, ReservationApi, SessionApi, SocialApi, StateApi, TaskApi, VersionApi };
export type { AuthTokensResponse, User as IdpUser } from "@faiber/faiber-idp";
export type { Profile, ProfileProperties } from "@faiber/faiber-profile";
export type { Lead } from "@faiber/faiber-crm";
export type { ClassroomSession, ClassroomSessionType, InteractiveContent } from "@faiber/faiber-lms";
export * from "@faiber/faiber-state-sdk";
export * as FaiberGameRuntime from "@faiber/faiber-game-sdk";
export { FaiberGame, component } from "@faiber/faiber-game-sdk";
export * from "./capabilities.js";
export * as IdpService from "@faiber/faiber-idp";
export * as ProfileService from "@faiber/faiber-profile";
export * as ModulesService from "@faiber/faiber-modules";
export * as AssetService from "@faiber/faiber-asset";
export * as PaymentService from "@faiber/faiber-payment";
export * as MessengerService from "@faiber/faiber-messenger";
export * as CrmService from "@faiber/faiber-crm";
export * as LmsService from "@faiber/faiber-lms";
export * as ReservationService from "@faiber/faiber-reservation";
export * as SessionService from "@faiber/faiber-session";
export * as VersionService from "@faiber/faiber-version";
export * as FlowService from "@faiber/faiber-flow";
export * as KnowledgeService from "@faiber/faiber-knowledge";
export * as ChatService from "@faiber/faiber-chat";
export * as ManageService from "@faiber/faiber-manage";
export {
    domainsFromManageProxy,
    isManageAgentActionEvent,
    isManageDurableActionEvent,
    isManageAgentCompleteEvent,
    isManageAgentQuestionEvent,
    managedImageUrl,
    parseManageAgentEvents,
} from "@faiber/faiber-manage";
export * as SocialService from "@faiber/faiber-social";
export * as StateService from "@faiber/faiber-state-sdk";
export * as DrmService from "@faiber/faiber-drm";
export * as TaskService from "@faiber/faiber-task";

export { ProfileSummariesApi } from "@faiber/faiber-profile";

export { GisApi };
export * as GisService from "@faiber/faiber-gis";

export {MANAGE_ACTION_WORKSPACES,readManageActionAdmission} from "@faiber/faiber-manage";
export type {ManageActionAdmission,ManageActionWorkspace,ManageAgentActionCapabilities,ManageDurableActionEvent,ManageAgentActionPayload,ManageAgentActionState,ManageAgentActionOutcome,ManageAgentActionView,ManageAgentActionReply,ManageAgentActionSummary,ManageAgentActionReviewInput,ManageAgentActionExecuteInput,ManageDurableActionSseEvent} from "@faiber/faiber-manage";

export {CommunityApi} from "@faiber/faiber-social";
export {DoEconomyApi} from "@faiber/faiber-asset";
export {readManageAgentProgress} from "@faiber/faiber-manage";
export type {ManageTurnStatus,ManageTurnUpdate,ManageAgentProgress,ManagePendingQuestion} from "@faiber/faiber-manage";

export { ErpApi };
export * as ErpService from "@faiber/faiber-erp";

export { AccountingApi };
export * as AccountingService from "@faiber/faiber-accounting";

export { CameraApi };
export * as CameraService from "@faiber/faiber-camera";
export * from "./erp-accounting.js";
