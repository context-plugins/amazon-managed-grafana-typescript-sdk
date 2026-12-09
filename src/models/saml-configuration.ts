import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { assertionAttributesSchema, type AssertionAttributes } from "./assertion-attributes.js";
import { idpMetadataSchema, type IdpMetadata } from "./idp-metadata.js";
import { roleValuesSchema, type RoleValues } from "./role-values.js";

export type SamlConfiguration = {
  /** Exactly one member is set. */
  idpMetadata: IdpMetadata;
  assertionAttributes?: AssertionAttributes;
  roleValues?: RoleValues;
  /**
   * Lists which organizations defined in the SAML assertion are allowed to use the Amazon Managed
   * Grafana workspace. If this is empty, all organizations in the assertion attribute have access.
   */
  allowedOrganizations?: string[];
  /** How long a sign-on session by a SAML user is valid, before the user has to sign on again. */
  loginValidityDuration?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const samlConfigurationSchema: Schema<SamlConfiguration> = s.object<SamlConfiguration>(
  {
    idpMetadata: idpMetadataSchema,
    assertionAttributes: s.optional(s.lazy(() => assertionAttributesSchema)),
    roleValues: s.optional(s.lazy(() => roleValuesSchema)),
    allowedOrganizations: s.optional(s.array(s.string())),
    loginValidityDuration: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
