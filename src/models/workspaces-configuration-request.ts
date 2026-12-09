import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type WorkspacesConfigurationRequest = {
  /**
   * The new configuration string for the workspace. For more information about the format and
   * configuration options available, see Working in your Grafana workspace.
   */
  configuration: string;
  /**
   * Specifies the version of Grafana to support in the workspace. If not specified, keeps the
   * current version of the workspace. Can only be used to upgrade (for example, from 8.4 to 9.4),
   * not downgrade (for example, from 9.4 to 8.4). To know what versions are available to upgrade to
   * for a specific workspace, see the ListVersions operation.
   */
  grafanaVersion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workspacesConfigurationRequestSchema: Schema<WorkspacesConfigurationRequest> =
  s.object<WorkspacesConfigurationRequest>(
    {
      configuration: s.string(),
      grafanaVersion: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
