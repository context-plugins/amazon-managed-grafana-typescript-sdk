import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { authenticationSummarySchema, type AuthenticationSummary } from "./authentication-summary.js";

export type WorkspaceSummary = {
  /** The date that the workspace was created. */
  created: string;
  /** The customer-entered description of the workspace. */
  description?: string;
  /** The URL endpoint to use to access the Grafana console in the workspace. */
  endpoint: string;
  /** The Grafana version that the workspace is running. */
  grafanaVersion: string;
  /** The unique ID of the workspace. */
  id: string;
  /** The most recent date that the workspace was modified. */
  modified: string;
  /** The name of the workspace. */
  name?: string;
  /**
   * The Amazon Web Services notification channels that Amazon Managed Grafana can automatically
   * create IAM roles and permissions for, which allows Amazon Managed Grafana to use these
   * channels.
   */
  notificationDestinations?: string[];
  /** The current status of the workspace. */
  status: string;
  authentication: AuthenticationSummary;
  /** The list of tags associated with the workspace. */
  tags?: Record<string, string>;
  /**
   * Specifies whether this workspace has a full Grafana Enterprise license. Amazon Managed Grafana
   * workspaces no longer support Grafana Enterprise free trials.
   */
  licenseType?: string;
  /**
   * The token that ties this workspace to a Grafana Labs account. For more information, see Link
   * your account with Grafana Labs.
   */
  grafanaToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workspaceSummarySchema: Schema<WorkspaceSummary> = s.object<WorkspaceSummary>(
  {
    created: s.string(),
    description: s.optional(s.string()),
    endpoint: s.string(),
    grafanaVersion: s.string(),
    id: s.string(),
    modified: s.string(),
    name: s.optional(s.string()),
    notificationDestinations: s.optional(s.array(s.string())),
    status: s.string(),
    authentication: authenticationSummarySchema,
    tags: s.optional(s.record(s.string(), s.string())),
    licenseType: s.optional(s.string()),
    grafanaToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
