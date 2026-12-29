import type { RequestOptions } from "@faiber/sdk-core";
import type { ErpOutboxEntry } from "@faiber/faiber-erp";
import type { ErpBilling } from "@faiber/faiber-accounting";
import type { FaiberSDK } from "./index.js";

export interface ErpInvoiceDestination extends Omit<ErpBilling, "invoice"> {
  book: string;
  direction: "purchase" | "sale";
  currency: string;
}
export interface TransferOptions {
  signal?: NonNullable<RequestOptions["signal"]>;
  timeout?: number;
}
/**
 * Post one selected ERP invoice to a specified accounting book and acknowledge the ERP outbox.
 * Requires accounting:import_own or accounting:import_all with active book membership,
 * plus erp:acknowledge_own or erp:acknowledge_all for the originating order.
 * Outbox reads separately require erp:export_own or erp:export_all.
 * @param sdk Clients authenticated for the same project.
 * @param entry One unmodified ERP outbox entry.
 * @param target Explicit ledger accounts, expected currency, document direction and book.
 * @param options Optional cancellation and per-request timeout.
 * @returns Both Axios responses. Preserve the accounting invoice ID for audit.
 * @throws TypeError on mismatched routing. AxiosError on rejection, timeout or transport failure.
 * If acknowledgement fails, retry the same entry against the same book and accounts.
 * Import a shipment before its credits, preserving creation order to reconcile tax rounding.
 * The accounting import deduplicates by ERP reference and checks the original content.
 */
export async function transferErpInvoice(
  sdk: Pick<FaiberSDK, "erp" | "accounting">,
  entry: ErpOutboxEntry,
  target: ErpInvoiceDestination,
  options: TransferOptions = {},
) {
  if (!entry.id || entry.invoice.external_id !== entry.id || entry.receipt !== null ||
      !target.book || entry.invoice.direction !== target.direction ||
      entry.invoice.currency !== target.currency || entry.invoice.source !== "erp") {
    throw new TypeError("Expected an unacknowledged ERP invoice matching the selected book and direction");
  }
  const imported = await sdk.accounting.operations.importErpInvoice(target.book, {
    invoice: entry.invoice,
    control_account: target.control_account,
    offset_account: target.offset_account,
    tax_account: target.tax_account,
  }, options);
  const receipt = imported.data?.data?.id;
  if (imported.status !== 200 || imported.data?.status !== "success" || !receipt)
    throw new TypeError("Accounting did not confirm the invoice");
  const acknowledged = await sdk.erp.operations.acknowledge(entry.id, { receipt }, options);
  if (acknowledged.status !== 200 || acknowledged.data?.status !== "success")
    throw new TypeError("ERP did not acknowledge the accounting receipt");
  return { imported, acknowledged };
}
