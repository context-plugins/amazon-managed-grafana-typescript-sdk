import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { samlConfigurationSchema, type SamlConfiguration } from "./saml-configuration.js";

export type SamlAuthentication = {
  /** Specifies whether the workspace's SAML configuration is complete. */
  status: string;
  configuration?: SamlConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const samlAuthenticationSchema: Schema<SamlAuthentication> = s.object<SamlAuthentication>(
  {
    status: s.string(),
    configuration: s.optional(s.lazy(() => samlConfigurationSchema)),
  },
  { additionalProperties: s.json() },
);
