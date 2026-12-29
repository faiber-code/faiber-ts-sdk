import { ServiceApi } from "@faiber/sdk-core";
import { AccountingOperations } from "./operations.js";

/** Book-scoped accounting, treasury and reporting through the shared IDP client. */
export class AccountingApi extends ServiceApi {
  readonly operations = new AccountingOperations(this.client);
}
export * from "./types.js";
export * from "./operations.js";
export * from "./operations.types.js";
