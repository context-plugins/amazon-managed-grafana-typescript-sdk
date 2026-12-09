import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { authenticationSummarySchema, type AuthenticationSummary } from "./authentication-summary.js";
import {
  networkAccessConfigurationSchema,
  type NetworkAccessConfiguration,
} from "./network-access-configuration.js";
import { vpcConfigurationSchema, type VpcConfiguration } from "./vpc-configuration.js";

export type WorkspaceDescription = {
  /**
   * Specifies whether the workspace can access Amazon Web Services resources in this Amazon Web
   * Services account only, or whether it can also access Amazon Web Services resources in other
   * accounts in the same organization. If this is ORGANIZATION, the workspaceOrganizationalUnits
   * parameter specifies which organizational units the workspace can access.
   */
  accountAccessType?: string;
  /** The date that the workspace was created. */
  created: string;
  /**
   * Specifies the Amazon Web Services data sources that have been configured to have IAM roles and
   * permissions created to allow Amazon Managed Grafana to read data from these sources. This list
   * is only used when the workspace was created through the Amazon Web Services console, and the
   * permissionType is SERVICE_MANAGED.
   */
  dataSources: string[];
  /** The user-defined description of the workspace. */
  description?: string;
  /** The URL that users can use to access the Grafana console in the workspace. */
  endpoint: string;
  /** The version of Grafana supported in this workspace. */
  grafanaVersion: string;
  /** The unique ID of this workspace. */
  id: string;
  /** The most recent date that the workspace was modified. */
  modified: string;
  /** The name of the workspace. */
  name?: string;
  /** The name of the IAM role that is used to access resources through Organizations. */
  organizationRoleName?: string;
  /**
   * The Amazon Web Services notification channels that Amazon Managed Grafana can automatically
   * create IAM roles and permissions for, to allow Amazon Managed Grafana to use these channels.
   */
  notificationDestinations?: string[];
  /**
   * Specifies the organizational units that this workspace is allowed to use data sources from, if
   * this workspace is in an account that is part of an organization.
   */
  organizationalUnits?: string[];
  /**
   * If this is SERVICE_MANAGED, and the workplace was created through the Amazon Managed Grafana
   * console, then Amazon Managed Grafana automatically creates the IAM roles and provisions the
   * permissions that the workspace needs to use Amazon Web Services data sources and notification
   * channels. If this is CUSTOMER_MANAGED, you must manage those roles and permissions yourself. If
   * you are working with a workspace in a member account of an organization and that account is not
   * a delegated administrator account, and you want the workspace to access data sources in other
   * Amazon Web Services accounts in the
   */
  permissionType?: string;
  /**
   * The name of the CloudFormation stack set that is used to generate IAM roles to be used for this
   * workspace.
   */
  stackSetName?: string;
  /** The current status of the workspace. */
  status: string;
  /**
   * The IAM role that grants permissions to the Amazon Web Services resources that the workspace
   * will view data from. This role must already exist.
   */
  workspaceRoleArn?: string;
  /**
   * Specifies whether this workspace has a full Grafana Enterprise license. Amazon Managed Grafana
   * workspaces no longer support Grafana Enterprise free trials.
   */
  licenseType?: string;
  /**
   * Specifies whether this workspace has already fully used its free trial for Grafana Enterprise.
   * Amazon Managed Grafana workspaces no longer support Grafana Enterprise free trials.
   */
  freeTrialConsumed?: boolean;
  /**
   * If this workspace has a full Grafana Enterprise license purchased through Amazon Web Services
   * Marketplace, this specifies when the license ends and will need to be renewed. Purchasing the
   * Enterprise plugins option through Amazon Managed Grafana does not have an expiration. It is
   * valid until the license is removed.
   */
  licenseExpiration?: string;
  /**
   * If this workspace is currently in the free trial period for Grafana Enterprise, this value
   * specifies when that free trial ends. Amazon Managed Grafana workspaces no longer support
   * Grafana Enterprise free trials.
   */
  freeTrialExpiration?: string;
  authentication: AuthenticationSummary;
  /** The list of tags associated with the workspace. */
  tags?: Record<string, string>;
  vpcConfiguration?: VpcConfiguration;
  networkAccessControl?: NetworkAccessConfiguration;
  /**
   * The token that ties this workspace to a Grafana Labs account. For more information, see Link
   * your account with Grafana Labs.
   */
  grafanaToken?: string;
  /**
   * The type of IP addresses supported for connection to the workspace. Valid values are IPv4 and
   * DualStack.
   */
  ipAddressType?: string;
  /** The ID or ARN of the Key Management Service key used for encrypting workspace data. */
  kmsKeyId?: string;
  /**
   * If the workspace is in the DEGRADED status, this field describes the reason the workspace is
   * degraded.
   */
  degradedWorkspaceReason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workspaceDescriptionSchema: Schema<WorkspaceDescription> = s.object<WorkspaceDescription>(
  {
    accountAccessType: s.optional(s.string()),
    created: s.string(),
    dataSources: s.array(s.string()),
    description: s.optional(s.string()),
    endpoint: s.string(),
    grafanaVersion: s.string(),
    id: s.string(),
    modified: s.string(),
    name: s.optional(s.string()),
    organizationRoleName: s.optional(s.string()),
    notificationDestinations: s.optional(s.array(s.string())),
    organizationalUnits: s.optional(s.array(s.string())),
    permissionType: s.optional(s.string()),
    stackSetName: s.optional(s.string()),
    status: s.string(),
    workspaceRoleArn: s.optional(s.string()),
    licenseType: s.optional(s.string()),
    freeTrialConsumed: s.optional(s.boolean()),
    licenseExpiration: s.optional(s.string()),
    freeTrialExpiration: s.optional(s.string()),
    authentication: authenticationSummarySchema,
    tags: s.optional(s.record(s.string(), s.string())),
    vpcConfiguration: s.optional(s.lazy(() => vpcConfigurationSchema)),
    networkAccessControl: s.optional(s.lazy(() => networkAccessConfigurationSchema)),
    grafanaToken: s.optional(s.string()),
    ipAddressType: s.optional(s.string()),
    kmsKeyId: s.optional(s.string()),
    degradedWorkspaceReason: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
