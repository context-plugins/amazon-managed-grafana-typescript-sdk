import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ServiceAccountTokenSummary = {
  /** The unique ID of the service account token. */
  id: string;
  /** The name of the service account token. */
  name: string;
  /** When the service account token was created. */
  createdAt: string;
  /** When the service account token will expire. */
  expiresAt: string;
  /** The last time the token was used to authorize a Grafana HTTP API. */
  lastUsedAt?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serviceAccountTokenSummarySchema: Schema<ServiceAccountTokenSummary> =
  s.object<ServiceAccountTokenSummary>(
    {
      id: s.string(),
      name: s.string(),
      createdAt: s.string(),
      expiresAt: s.string(),
      lastUsedAt: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
