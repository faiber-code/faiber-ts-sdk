import { ServiceApi } from "@faiber/sdk-core";
import { ErpOperations } from "./operations.js";

/** Organization-scoped procurement, production, fulfillment, planning and inventory. */
export class ErpApi extends ServiceApi {
  readonly operations = new ErpOperations(this.client);
}
export * from "./types.js";
export * from "./operations.js";
export * from "./operations.types.js";
