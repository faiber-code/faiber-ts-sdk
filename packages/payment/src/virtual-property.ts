import { ServiceApi, type RequestOptions } from "@faiber/sdk-core";
import type { CreatePaymentInput, CreatePaymentResponse, PaymentEnvelope, PaymentTransactionStatus } from "./types.js";

export interface VirtualPropertyReceipt {
  uuid: string;
  amount: number;
  status: PaymentTransactionStatus | null;
  service_name: string;
  service_model_type: string;
  service_model_id: string;
  live_payment: boolean;
}

/** Server-only checkout for configurable virtual property. Amounts are IRR. */
export class VirtualPropertyPaymentApi extends ServiceApi {
  private path(product: string) {
    return `/api/v1/internal/virtual-properties/${encodeURIComponent(product)}`;
  }

  readiness(product: string, options?: RequestOptions) {
    return this.client.get<PaymentEnvelope<{ live_gateway_ready: boolean }>>(`${this.path(product)}/readiness`, undefined, options);
  }

  create(product: string, input: CreatePaymentInput, options?: RequestOptions<CreatePaymentInput>) {
    return this.client.post<CreatePaymentResponse, CreatePaymentInput>(`${this.path(product)}/payment`, input, options);
  }

  receipt(product: string, order: string, options?: RequestOptions) {
    return this.client.get<PaymentEnvelope<VirtualPropertyReceipt>>(`${this.path(product)}/orders/${encodeURIComponent(order)}`, undefined, options);
  }
}
