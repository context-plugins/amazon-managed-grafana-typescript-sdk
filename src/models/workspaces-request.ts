import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  networkAccessConfigurationSchema,
  type NetworkAccessConfiguration,
} from "./network-access-configuration.js";
import { vpcConfigurationSchema, type VpcConfiguration } from "./vpc-configuration.js";

export type WorkspacesRequest = {
  /**
   * Specifies whether the workspace can access Amazon Web Services resources in this Amazon Web
   * Services account only, or whether it can also access Amazon Web Services resources in other
   * accounts in the same organization. If you specify ORGANIZATION, you must specify which
   * organizational units the workspace can access in the workspaceOrganizationalUnits parameter.
   */
  accountAccessType: string;
  /**
   * A unique, case-sensitive, user-provided identifier to ensure the idempotency of the request.
   */
  clientToken?: string;
  /**
   * The name of an IAM role that already exists to use with Organizations to access Amazon Web
   * Services data sources and notification channels in other accounts in an organization.
   */
  organizationRoleName?: string;
  /**
   * When creating a workspace through the Amazon Web Services API, CLI or Amazon Web Services
   * CloudFormation, you must manage IAM roles and provision the permissions that the workspace
   * needs to use Amazon Web Services data sources and notification channels. You must also specify
   * a workspaceRoleArn for a role that you will manage for the workspace to use when accessing
   * those datasources and notification channels. The ability for Amazon Managed Grafana to create
   * and update IAM roles on behalf of the user is supported only in the Amazon Managed Grafana
   * console, where this value may be set to SERVICE_
   */
  permissionType: string;
  /**
   * The name of the CloudFormation stack set to use to generate IAM roles to be used for this
   * workspace.
   */
  stackSetName?: string;
  /** This parameter is for internal use only, and should not be used. */
  workspaceDataSources?: string[];
  /**
   * A description for the workspace. This is used only to help you identify this workspace.
   * Pattern: ^[\\p{L}\\p{Z}\\p{N}\\p{P}]{0,2048}$
   */
  workspaceDescription?: string;
  /** The name for the workspace. It does not have to be unique. */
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
   * Specified the IAM role that grants permissions to the Amazon Web Services resources that the
   * workspace will view data from, including both data sources and notification channels. You are
   * responsible for managing the permissions for this role as new data sources or notification
   * channels are added.
   */
  workspaceRoleArn?: string;
  /**
   * Specifies whether this workspace uses SAML 2.0, IAM Identity Center, or both to authenticate
   * users for using the Grafana console within a workspace. For more information, see User
   * authentication in Amazon Managed Grafana .
   */
  authenticationProviders: string[];
  /** The list of tags associated with the workspace. */
  tags?: Record<string, string>;
  vpcConfiguration?: VpcConfiguration;
  /**
   * The configuration string for the workspace that you create. For more information about the
   * format and configuration options available, see Working in your Grafana workspace.
   */
  configuration?: string;
  networkAccessControl?: NetworkAccessConfiguration;
  /**
   * Specifies the version of Grafana to support in the new workspace. If not specified, defaults to
   * the latest version (for example, 10.4). To get a list of supported versions, use the
   * ListVersions operation.
   */
  grafanaVersion?: string;
  /**
   * Specifies whether the workspace supports IPv4 only, or IPv4 and IPv6. Valid values are IPv4 and
   * DualStack. For more information about IP address types, see Network access control.
   */
  ipAddressType?: string;
  /** The ID or ARN of the Key Management Service key to use for encrypting workspace data. */
  kmsKeyId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workspacesRequestSchema: Schema<WorkspacesRequest> = s.object<WorkspacesRequest>(
  {
    accountAccessType: s.string(),
    clientToken: s.optional(s.string()),
    organizationRoleName: s.optional(s.string()),
    permissionType: s.string(),
    stackSetName: s.optional(s.string()),
    workspaceDataSources: s.optional(s.array(s.string())),
    workspaceDescription: s.optional(s.string()),
    workspaceName: s.optional(s.string()),
    workspaceNotificationDestinations: s.optional(s.array(s.string())),
    workspaceOrganizationalUnits: s.optional(s.array(s.string())),
    workspaceRoleArn: s.optional(s.string()),
    authenticationProviders: s.array(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
    vpcConfiguration: s.optional(s.lazy(() => vpcConfigurationSchema)),
    configuration: s.optional(s.string()),
    networkAccessControl: s.optional(s.lazy(() => networkAccessConfigurationSchema)),
    grafanaVersion: s.optional(s.string()),
    ipAddressType: s.optional(s.string()),
    kmsKeyId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
