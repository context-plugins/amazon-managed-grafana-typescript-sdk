import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateWorkspaceApiKeyResponse = {
  /** The name of the key that was created. */
  keyName: string;
  /**
   * The key token. Use this value as a bearer token to authenticate HTTP requests to the workspace.
   */
  key: string;
  /** The ID of the workspace that the key is valid for. */
  workspaceId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createWorkspaceApiKeyResponseSchema: Schema<CreateWorkspaceApiKeyResponse> =
  s.object<CreateWorkspaceApiKeyResponse>(
    {
      keyName: s.string(),
      key: s.string(),
      workspaceId: s.string(),
    },
    { additionalProperties: s.json() },
  );
