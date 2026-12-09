import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteWorkspaceServiceAccountTokenResponse = {
  /** The ID of the token that was deleted. */
  tokenId: string;
  /** The ID of the service account where the token was deleted. */
  serviceAccountId: string;
  /** The ID of the workspace where the token was deleted. */
  workspaceId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteWorkspaceServiceAccountTokenResponseSchema: Schema<DeleteWorkspaceServiceAccountTokenResponse> =
  s.object<DeleteWorkspaceServiceAccountTokenResponse>(
    {
      tokenId: s.string(),
      serviceAccountId: s.string(),
      workspaceId: s.string(),
    },
    { additionalProperties: s.json() },
  );
