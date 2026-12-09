import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  authenticationDescriptionSchema,
  type AuthenticationDescription,
} from "./authentication-description.js";

export type DescribeWorkspaceAuthenticationResponse = {
  authentication: AuthenticationDescription;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeWorkspaceAuthenticationResponseSchema: Schema<DescribeWorkspaceAuthenticationResponse> =
  s.object<DescribeWorkspaceAuthenticationResponse>(
    {
      authentication: authenticationDescriptionSchema,
    },
    { additionalProperties: s.json() },
  );
