import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AwsSsoAuthentication = {
  /**
   * The ID of the IAM Identity Center-managed application that is created by Amazon Managed
   * Grafana.
   */
  ssoClientId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const awsSsoAuthenticationSchema: Schema<AwsSsoAuthentication> = s.object<AwsSsoAuthentication>(
  {
    ssoClientId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
