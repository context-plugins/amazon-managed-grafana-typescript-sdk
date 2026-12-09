import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { samlConfigurationSchema, type SamlConfiguration } from "./saml-configuration.js";

export type WorkspacesAuthenticationRequest = {
  /**
   * Specifies whether this workspace uses SAML 2.0, IAM Identity Center, or both to authenticate
   * users for using the Grafana console within a workspace. For more information, see User
   * authentication in Amazon Managed Grafana .
   */
  authenticationProviders: string[];
  samlConfiguration?: SamlConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workspacesAuthenticationRequestSchema: Schema<WorkspacesAuthenticationRequest> =
  s.object<WorkspacesAuthenticationRequest>(
    {
      authenticationProviders: s.array(s.string()),
      samlConfiguration: s.optional(s.lazy(() => samlConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
