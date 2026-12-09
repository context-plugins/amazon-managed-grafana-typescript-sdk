import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { workspaceDescriptionSchema, type WorkspaceDescription } from "./workspace-description.js";

export type DescribeWorkspaceResponse = {
  workspace: WorkspaceDescription;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeWorkspaceResponseSchema: Schema<DescribeWorkspaceResponse> =
  s.object<DescribeWorkspaceResponse>(
    {
      workspace: workspaceDescriptionSchema,
    },
    { additionalProperties: s.json() },
  );
