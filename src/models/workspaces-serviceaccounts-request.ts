import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type WorkspacesServiceaccountsRequest = {
  /**
   * A name for the service account. The name must be unique within the workspace, as it determines
   * the ID associated with the service account.
   */
  name: string;
  /**
   * The permission level to use for this service account. For more information about the roles and
   * the permissions each has, see User roles in the Amazon Managed Grafana User Guide.
   */
  grafanaRole: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workspacesServiceaccountsRequestSchema: Schema<WorkspacesServiceaccountsRequest> =
  s.object<WorkspacesServiceaccountsRequest>(
    {
      name: s.string(),
      grafanaRole: s.string(),
    },
    { additionalProperties: s.json() },
  );
