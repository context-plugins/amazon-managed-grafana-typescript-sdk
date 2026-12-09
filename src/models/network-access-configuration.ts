import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type NetworkAccessConfiguration = {
  /**
   * An array of prefix list IDs. A prefix list is a list of CIDR ranges of IP addresses. The IP
   * addresses specified are allowed to access your workspace. If the list is not included in the
   * configuration (passed an empty array) then no IP addresses are allowed to access the workspace.
   * You create a prefix list using the Amazon VPC console. Prefix list IDs have the format
   * pl-1a2b3c4d . For more information about prefix lists, see Group CIDR blocks using managed
   * prefix listsin the Amazon Virtual Private Cloud User Guide.
   */
  prefixListIds: string[];
  /**
   * An array of Amazon VPC endpoint IDs for the workspace. You can create VPC endpoints to your
   * Amazon Managed Grafana workspace for access from within a VPC. If a NetworkAccessConfiguration
   * is specified then only VPC endpoints specified here are allowed to access the workspace. If you
   * pass in an empty array of strings, then no VPCs are allowed to access the workspace. VPC
   * endpoint IDs have the format vpce-1a2b3c4d . For more information about creating an interface
   * VPC endpoint, see Interface VPC endpoints in the Amazon Managed Grafana User Guide. The only
   * VPC endpoints that can be specified here
   */
  vpceIds: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const networkAccessConfigurationSchema: Schema<NetworkAccessConfiguration> =
  s.object<NetworkAccessConfiguration>(
    {
      prefixListIds: s.array(s.string()),
      vpceIds: s.array(s.string()),
    },
    { additionalProperties: s.json() },
  );
