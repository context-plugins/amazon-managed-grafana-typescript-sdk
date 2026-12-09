import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RoleValues = {
  /** A list of groups from the SAML assertion attribute to grant the Grafana Editor role to. */
  editor?: string[];
  /** A list of groups from the SAML assertion attribute to grant the Grafana Admin role to. */
  admin?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const roleValuesSchema: Schema<RoleValues> = s.object<RoleValues>(
  {
    editor: s.optional(s.array(s.string())),
    admin: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
