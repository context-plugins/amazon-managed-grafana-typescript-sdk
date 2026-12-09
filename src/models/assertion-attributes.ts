import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AssertionAttributes = {
  /**
   * The name of the attribute within the SAML assertion to use as the user full "friendly" names
   * for SAML users.
   */
  name?: string;
  /**
   * The name of the attribute within the SAML assertion to use as the login names for SAML users.
   */
  login?: string;
  /**
   * The name of the attribute within the SAML assertion to use as the email names for SAML users.
   */
  email?: string;
  /**
   * The name of the attribute within the SAML assertion to use as the user full "friendly" names
   * for user groups.
   */
  groups?: string;
  /** The name of the attribute within the SAML assertion to use as the user roles. */
  role?: string;
  /**
   * The name of the attribute within the SAML assertion to use as the user full "friendly" names
   * for the users' organizations.
   */
  org?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assertionAttributesSchema: Schema<AssertionAttributes> = s.object<AssertionAttributes>(
  {
    name: s.optional(s.string()),
    login: s.optional(s.string()),
    email: s.optional(s.string()),
    groups: s.optional(s.string()),
    role: s.optional(s.string()),
    org: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
