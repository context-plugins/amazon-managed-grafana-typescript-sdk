import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  serviceAccountTokenSummaryWithKeySchema,
  type ServiceAccountTokenSummaryWithKey,
} from "./service-account-token-summary-with-key.js";

export type CreateWorkspaceServiceAccountTokenResponse = {
  serviceAccountToken: ServiceAccountTokenSummaryWithKey;
  /** The ID of the service account where the token was created. */
  serviceAccountId: string;
  /** The ID of the workspace where the token was created. */
  workspaceId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createWorkspaceServiceAccountTokenResponseSchema: Schema<CreateWorkspaceServiceAccountTokenResponse> =
  s.object<CreateWorkspaceServiceAccountTokenResponse>(
    {
      serviceAccountToken: serviceAccountTokenSummaryWithKeySchema,
      serviceAccountId: s.string(),
      workspaceId: s.string(),
    },
    { additionalProperties: s.json() },
  );
