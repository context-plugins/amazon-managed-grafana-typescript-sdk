import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { workspaceSummarySchema, type WorkspaceSummary } from "./workspace-summary.js";

export type ListWorkspacesResponse = {
  /** An array of structures that contain some information about the workspaces in the account. */
  workspaces: WorkspaceSummary[];
  /** The token to use when requesting the next set of workspaces. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listWorkspacesResponseSchema: Schema<ListWorkspacesResponse> = s.object<ListWorkspacesResponse>(
  {
    workspaces: s.array(s.lazy(() => workspaceSummarySchema)),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
