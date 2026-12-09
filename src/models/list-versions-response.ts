import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListVersionsResponse = {
  /** The token to use in a subsequent ListVersions operation to return the next set of results. */
  nextToken?: string;
  /**
   * The Grafana versions available to create. If a workspace ID is included in the request, the
   * Grafana versions to which this workspace can be upgraded.
   */
  grafanaVersions?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listVersionsResponseSchema: Schema<ListVersionsResponse> = s.object<ListVersionsResponse>(
  {
    nextToken: s.optional(s.string()),
    grafanaVersions: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
