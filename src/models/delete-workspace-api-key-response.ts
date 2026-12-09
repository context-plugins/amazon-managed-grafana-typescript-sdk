import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteWorkspaceApiKeyResponse = {
  /** The name of the key that was deleted. */
  keyName: string;
  /** The ID of the workspace where the key was deleted. */
  workspaceId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteWorkspaceApiKeyResponseSchema: Schema<DeleteWorkspaceApiKeyResponse> =
  s.object<DeleteWorkspaceApiKeyResponse>(
    {
      keyName: s.string(),
      workspaceId: s.string(),
    },
    { additionalProperties: s.json() },
  );
