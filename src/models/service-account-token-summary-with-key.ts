import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ServiceAccountTokenSummaryWithKey = {
  /** The unique ID of the service account token. */
  id: string;
  /** The name of the service account token. */
  name: string;
  /**
   * The key for the service account token. Used when making calls to the Grafana HTTP APIs to
   * authenticate and authorize the requests.
   */
  key: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serviceAccountTokenSummaryWithKeySchema: Schema<ServiceAccountTokenSummaryWithKey> =
  s.object<ServiceAccountTokenSummaryWithKey>(
    {
      id: s.string(),
      name: s.string(),
      key: s.string(),
    },
    { additionalProperties: s.json() },
  );
