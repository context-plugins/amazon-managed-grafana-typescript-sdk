import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  serviceAccountTokenSummarySchema,
  type ServiceAccountTokenSummary,
} from "./service-account-token-summary.js";

export type ListWorkspaceServiceAccountTokensResponse = {
  /** The token to use when requesting the next set of service accounts. */
  nextToken?: string;
  /** An array of structures containing information about the tokens. */
  serviceAccountTokens: ServiceAccountTokenSummary[];
  /** The ID of the service account where the tokens reside. */
  serviceAccountId: string;
  /** The ID of the workspace where the tokens reside. */
  workspaceId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listWorkspaceServiceAccountTokensResponseSchema: Schema<ListWorkspaceServiceAccountTokensResponse> =
  s.object<ListWorkspaceServiceAccountTokensResponse>(
    {
      nextToken: s.optional(s.string()),
      serviceAccountTokens: s.array(s.lazy(() => serviceAccountTokenSummarySchema)),
      serviceAccountId: s.string(),
      workspaceId: s.string(),
    },
    { additionalProperties: s.json() },
  );
