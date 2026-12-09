import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ServiceAccountSummary = {
  /** The unique ID of the service account. */
  id: string;
  /** The name of the service account. */
  name: string;
  /**
   * Returns true if the service account is disabled. Service accounts can be disabled and enabled
   * in the Amazon Managed Grafana console.
   */
  isDisabled: string;
  /**
   * The role of the service account, which sets the permission level used when calling Grafana
   * APIs.
   */
  grafanaRole: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serviceAccountSummarySchema: Schema<ServiceAccountSummary> = s.object<ServiceAccountSummary>(
  {
    id: s.string(),
    name: s.string(),
    isDisabled: s.string(),
    grafanaRole: s.string(),
  },
  { additionalProperties: s.json() },
);
