import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { awsSsoAuthenticationSchema, type AwsSsoAuthentication } from "./aws-sso-authentication.js";
import { samlAuthenticationSchema, type SamlAuthentication } from "./saml-authentication.js";

export type AuthenticationDescription = {
  /**
   * Specifies whether this workspace uses IAM Identity Center, SAML, or both methods to
   * authenticate users to use the Grafana console in the Amazon Managed Grafana workspace.
   */
  providers: string[];
  saml?: SamlAuthentication;
  awsSso?: AwsSsoAuthentication;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const authenticationDescriptionSchema: Schema<AuthenticationDescription> =
  s.object<AuthenticationDescription>(
    {
      providers: s.array(s.string()),
      saml: s.optional(s.lazy(() => samlAuthenticationSchema)),
      awsSso: s.optional(s.lazy(() => awsSsoAuthenticationSchema)),
    },
    { additionalProperties: s.json() },
  );
