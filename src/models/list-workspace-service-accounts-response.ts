import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { serviceAccountSummarySchema, type ServiceAccountSummary } from "./service-account-summary.js";

export type ListWorkspaceServiceAccountsResponse = {
  /** The token to use when requesting the next set of service accounts. */
  nextToken?: string;
  /** An array of structures containing information about the service accounts. */
  serviceAccounts: ServiceAccountSummary[];
  /** The workspace to which the service accounts are associated. */
  workspaceId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listWorkspaceServiceAccountsResponseSchema: Schema<ListWorkspaceServiceAccountsResponse> =
  s.object<ListWorkspaceServiceAccountsResponse>(
    {
      nextToken: s.optional(s.string()),
      serviceAccounts: s.array(s.lazy(() => serviceAccountSummarySchema)),
      workspaceId: s.string(),
    },
    { additionalProperties: s.json() },
  );
