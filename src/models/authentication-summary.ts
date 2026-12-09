import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AuthenticationSummary = {
  /**
   * Specifies whether the workspace uses SAML, IAM Identity Center, or both methods for user
   * authentication.
   */
  providers: string[];
  /** Specifies whether the workplace's user authentication method is fully configured. */
  samlConfigurationStatus?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const authenticationSummarySchema: Schema<AuthenticationSummary> = s.object<AuthenticationSummary>(
  {
    providers: s.array(s.string()),
    samlConfigurationStatus: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
