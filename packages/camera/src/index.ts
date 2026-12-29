import { ServiceApi } from "@faiber/sdk-core";
import { CameraOperations } from "./operations.js";

/** Camera administration, monitoring, alerts and assigned-node ingestion. */
export class CameraApi extends ServiceApi {
  readonly operations = new CameraOperations(this.client);
}
export * from "./types.js";
export * from "./operations.js";
export * from "./operations.types.js";
