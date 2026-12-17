import { ServiceApi, type RequestOptions } from "@faiber/sdk-core";

export interface BotPopulationLabel {
  en: string;
  fa: string;
}

export interface BotCountBounds {
  minimum: number;
  maximum: number;
}

export interface BotPopulationMode extends BotCountBounds {
  key: string;
  label: BotPopulationLabel;
  activities: string[];
}

export interface RegisterBotPopulationInput {
  label: BotPopulationLabel;
  modes: BotPopulationMode[];
  names: string[];
}

export interface UpdateBotPopulationInput {
  revision: number;
  modes: Record<string, BotCountBounds>;
  /** Replaces display names in the existing profile order and preserves bot IDs. */
  names?: string[];
}

export interface BotPopulationSettings {
  key: string;
  label: BotPopulationLabel;
  modes: BotPopulationMode[];
  profile_count: number;
  /** Only present in an editable detail. Names retain profile order. */
  names?:string[];
  active: Record<string, number>;
  revision: number;
  editable: boolean;
}

export interface BotRosterEntry {
  id: string;
  name: string;
  profile: number;
  seed: number;
  mode: string;
  activity: string;
}

export interface StateBotRoster {
  generated_at: number;
  bots: BotRosterEntry[];
}

export interface BotPopulationsResponse { data: BotPopulationSettings[] }
export interface BotPopulationResponse { data: BotPopulationSettings }
export interface BotRosterResponse { data: StateBotRoster }

const resource = "/api/v1/bot-populations";
const populationPath = (key: string) => resource + "/" + encodeURIComponent(key);

/** Server-controlled player populations in the request's IDP-authorized organization. */
export class StateBotApi extends ServiceApi {
  /** List the organization's bot settings and active counts. Requires state:read. Returns the full Axios response. */
  list(options?: RequestOptions) {
    return this.client.get<BotPopulationsResponse>(resource, undefined, options);
  }

  /** Read the settings and revision for a population key. Requires state:read. Unknown populations return 404. */
  settings(key: string, options?: RequestOptions) {
    return this.client.get<BotPopulationResponse>(populationPath(key), undefined, options);
  }

  /** Register a population and its name pool. Requires state:write. Repeating registration preserves saved settings. Use If-None-Match: * to reject existing keys on upgraded services. */
  register(key: string, input: RegisterBotPopulationInput, options?: RequestOptions<RegisterBotPopulationInput>) {
    return this.client.post<BotPopulationResponse, RegisterBotPopulationInput>(populationPath(key), input, options);
  }

  /** Save limits for every mode and optionally rename existing profiles. Requires state:write. Reload after a 409 conflict. */
  update(key: string, input: UpdateBotPopulationInput, options?: RequestOptions<UpdateBotPopulationInput>) {
    return this.client.put<BotPopulationResponse, UpdateBotPopulationInput>(populationPath(key), input, options);
  }

  /** Read the authoritative assignment of named bots to modes and activities. Requires state:read. Timestamps are epoch milliseconds. */
  roster(key: string, options?: RequestOptions) {
    return this.client.get<BotRosterResponse>(populationPath(key) + "/roster", undefined, options);
  }
}
