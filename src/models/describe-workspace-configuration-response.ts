import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeWorkspaceConfigurationResponse = {
  /**
   * The configuration string for the workspace that you requested. For more information about the
   * format and configuration options available, see Working in your Grafana workspace.
   */
  configuration: string;
  /** The supported Grafana version for the workspace. */
  grafanaVersion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeWorkspaceConfigurationResponseSchema: Schema<DescribeWorkspaceConfigurationResponse> =
  s.object<DescribeWorkspaceConfigurationResponse>(
    {
      configuration: s.string(),
      grafanaVersion: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
