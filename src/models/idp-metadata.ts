import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Exactly one member is set. */
export type IdpMetadata = {
  /** The URL of the location containing the IdP metadata. */
  url?: string;
  /** The full IdP metadata, in XML format. */
  xml?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const idpMetadataSchema: Schema<IdpMetadata> = s.object<IdpMetadata>(
  {
    url: s.optional(s.string()),
    xml: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
