import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  authenticationDescriptionSchema,
  type AuthenticationDescription,
} from "./authentication-description.js";

export type UpdateWorkspaceAuthenticationResponse = {
  authentication: AuthenticationDescription;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateWorkspaceAuthenticationResponseSchema: Schema<UpdateWorkspaceAuthenticationResponse> =
  s.object<UpdateWorkspaceAuthenticationResponse>(
    {
      authentication: authenticationDescriptionSchema,
    },
    { additionalProperties: s.json() },
  );
