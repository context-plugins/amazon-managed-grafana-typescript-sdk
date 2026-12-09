import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  networkAccessConfigurationSchema,
  type NetworkAccessConfiguration,
} from "./network-access-configuration.js";
import { vpcConfigurationSchema, type VpcConfiguration } from "./vpc-configuration.js";

export type WorkspacesRequestUpdateWorkspace = {
  /**
   * Specifies whether the workspace can access Amazon Web Services resources in this Amazon Web
   * Services account only, or whether it can also access Amazon Web Services resources in other
   * accounts in the same organization. If you specify ORGANIZATION, you must specify which
   * organizational units the workspace can access in the workspaceOrganizationalUnits parameter.
   */
  accountAccessType?: string;
  /**
   * The name of an IAM role that already exists to use to access resources through Organizations.
   * This can only be used with a workspace that has the permissionType set to CUSTOMER_MANAGED.
   */
  organizationRoleName?: string;
  /**
   * Use this parameter if you want to change a workspace from SERVICE_MANAGED to CUSTOMER_MANAGED.
   * This allows you to manage the permissions that the workspace uses to access datasources and
   * notification channels. If the workspace is in a member Amazon Web Services account of an
   * organization, and that account is not a delegated administrator account, and you want the
   * workspace to access data sources in other Amazon Web Services accounts in the organization, you
   * must choose CUSTOMER_MANAGED. If you specify this as CUSTOMER_MANAGED, you must also specify a
   * workspaceRoleArn that the workspace will us
   */
  permissionType?: string;
  /**
   * The name of the CloudFormation stack set to use to generate IAM roles to be used for this
   * workspace.
   */
  stackSetName?: string;
  /** This parameter is for internal use only, and should not be used. */
  workspaceDataSources?: string[];
  /** A description for the workspace. This is used only to help you identify this workspace. */
  workspaceDescription?: string;
  /** A new name for the workspace to update. */
  workspaceName?: string;
  /**
   * Specify the Amazon Web Services notification channels that you plan to use in this workspace.
   * Specifying these data sources here enables Amazon Managed Grafana to create IAM roles and
   * permissions that allow Amazon Managed Grafana to use these channels.
   */
  workspaceNotificationDestinations?: string[];
  /**
   * Specifies the organizational units that this workspace is allowed to use data sources from, if
   * this workspace is in an account that is part of an organization.
   */
  workspaceOrganizationalUnits?: string[];
  /**
   * Specifies an IAM role that grants permissions to Amazon Web Services resources that the
   * workspace accesses, such as data sources and notification channels. If this workspace has
   * permissionType CUSTOMER_MANAGED, then this role is required.
   */
  workspaceRoleArn?: string;
  vpcConfiguration?: VpcConfiguration;
  /**
   * Whether to remove the VPC configuration from the workspace. Setting this to true and providing
   * a vpcConfiguration to set will return an error.
   */
  removeVpcConfiguration?: boolean;
  networkAccessControl?: NetworkAccessConfiguration;
  /**
   * Whether to remove the network access configuration from the workspace. Setting this to true and
   * providing a networkAccessControl to set will return an error. If you remove this configuration
   * by setting this to true, then all IP addresses and VPC endpoints will be allowed. Standard
   * Grafana authentication and authorization will still be required.
   */
  removeNetworkAccessConfiguration?: boolean;
  /**
   * Specifies whether the workspace supports IPv4 only, or IPv4 and IPv6. Valid values are IPv4 and
   * DualStack. For more information about IP address types, see Network access control.
   */
  ipAddressType?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workspacesRequestUpdateWorkspaceSchema: Schema<WorkspacesRequestUpdateWorkspace> =
  s.object<WorkspacesRequestUpdateWorkspace>(
    {
      accountAccessType: s.optional(s.string()),
      organizationRoleName: s.optional(s.string()),
      permissionType: s.optional(s.string()),
      stackSetName: s.optional(s.string()),
      workspaceDataSources: s.optional(s.array(s.string())),
      workspaceDescription: s.optional(s.string()),
      workspaceName: s.optional(s.string()),
      workspaceNotificationDestinations: s.optional(s.array(s.string())),
      workspaceOrganizationalUnits: s.optional(s.array(s.string())),
      workspaceRoleArn: s.optional(s.string()),
      vpcConfiguration: s.optional(s.lazy(() => vpcConfigurationSchema)),
      removeVpcConfiguration: s.optional(s.boolean()),
      networkAccessControl: s.optional(s.lazy(() => networkAccessConfigurationSchema)),
      removeNetworkAccessConfiguration: s.optional(s.boolean()),
      ipAddressType: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
