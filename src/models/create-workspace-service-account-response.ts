import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateWorkspaceServiceAccountResponse = {
  /** The ID of the service account. */
  id: string;
  /** The name of the service account. */
  name: string;
  /** The permission level given to the service account. */
  grafanaRole: string;
  /** The workspace with which the service account is associated. */
  workspaceId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createWorkspaceServiceAccountResponseSchema: Schema<CreateWorkspaceServiceAccountResponse> =
  s.object<CreateWorkspaceServiceAccountResponse>(
    {
      id: s.string(),
      name: s.string(),
      grafanaRole: s.string(),
      workspaceId: s.string(),
    },
    { additionalProperties: s.json() },
  );
