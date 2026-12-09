import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteWorkspaceServiceAccountResponse = {
  /** The ID of the service account deleted. */
  serviceAccountId: string;
  /** The ID of the workspace where the service account was deleted. */
  workspaceId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteWorkspaceServiceAccountResponseSchema: Schema<DeleteWorkspaceServiceAccountResponse> =
  s.object<DeleteWorkspaceServiceAccountResponse>(
    {
      serviceAccountId: s.string(),
      workspaceId: s.string(),
    },
    { additionalProperties: s.json() },
  );
