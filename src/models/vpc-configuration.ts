import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type VpcConfiguration = {
  /**
   * The list of Amazon EC2 security group IDs attached to the Amazon VPC for your Grafana workspace
   * to connect. Duplicates not allowed.
   */
  securityGroupIds: string[];
  /**
   * The list of Amazon EC2 subnet IDs created in the Amazon VPC for your Grafana workspace to
   * connect. Duplicates not allowed.
   */
  subnetIds: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vpcConfigurationSchema: Schema<VpcConfiguration> = s.object<VpcConfiguration>(
  {
    securityGroupIds: s.array(s.string()),
    subnetIds: s.array(s.string()),
  },
  { additionalProperties: s.json() },
);
