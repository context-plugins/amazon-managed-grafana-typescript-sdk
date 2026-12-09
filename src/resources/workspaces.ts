import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  accessDeniedExceptionSchema,
  type AccessDeniedException,
} from "../models/access-denied-exception.js";
import {
  associateLicenseResponseSchema,
  type AssociateLicenseResponse,
} from "../models/associate-license-response.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  createWorkspaceApiKeyResponseSchema,
  type CreateWorkspaceApiKeyResponse,
} from "../models/create-workspace-api-key-response.js";
import {
  createWorkspaceResponseSchema,
  type CreateWorkspaceResponse,
} from "../models/create-workspace-response.js";
import {
  deleteWorkspaceApiKeyResponseSchema,
  type DeleteWorkspaceApiKeyResponse,
} from "../models/delete-workspace-api-key-response.js";
import {
  deleteWorkspaceResponseSchema,
  type DeleteWorkspaceResponse,
} from "../models/delete-workspace-response.js";
import {
  describeWorkspaceAuthenticationResponseSchema,
  type DescribeWorkspaceAuthenticationResponse,
} from "../models/describe-workspace-authentication-response.js";
import {
  describeWorkspaceConfigurationResponseSchema,
  type DescribeWorkspaceConfigurationResponse,
} from "../models/describe-workspace-configuration-response.js";
import {
  describeWorkspaceResponseSchema,
  type DescribeWorkspaceResponse,
} from "../models/describe-workspace-response.js";
import {
  disassociateLicenseResponseSchema,
  type DisassociateLicenseResponse,
} from "../models/disassociate-license-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listPermissionsResponseSchema,
  type ListPermissionsResponse,
} from "../models/list-permissions-response.js";
import {
  listWorkspacesResponseSchema,
  type ListWorkspacesResponse,
} from "../models/list-workspaces-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import {
  updatePermissionsResponseSchema,
  type UpdatePermissionsResponse,
} from "../models/update-permissions-response.js";
import {
  updateWorkspaceAuthenticationResponseSchema,
  type UpdateWorkspaceAuthenticationResponse,
} from "../models/update-workspace-authentication-response.js";
import {
  updateWorkspaceResponseSchema,
  type UpdateWorkspaceResponse,
} from "../models/update-workspace-response.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import {
  workspacesApikeysRequestSchema,
  type WorkspacesApikeysRequest,
} from "../models/workspaces-apikeys-request.js";
import {
  workspacesAuthenticationRequestSchema,
  type WorkspacesAuthenticationRequest,
} from "../models/workspaces-authentication-request.js";
import {
  workspacesConfigurationRequestSchema,
  type WorkspacesConfigurationRequest,
} from "../models/workspaces-configuration-request.js";
import {
  workspacesPermissionsRequestSchema,
  type WorkspacesPermissionsRequest,
} from "../models/workspaces-permissions-request.js";
import {
  workspacesRequestUpdateWorkspaceSchema,
  type WorkspacesRequestUpdateWorkspace,
} from "../models/workspaces-request-update-workspace.js";
import { workspacesRequestSchema, type WorkspacesRequest } from "../models/workspaces-request.js";
import type { Servers } from "../servers.js";

export class Workspaces {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Associate License
   *
   * @remarks
   * Assigns a Grafana Enterprise license to a workspace. To upgrade, you must use ENTERPRISE for
   * the licenseType, and pass in a valid Grafana Labs token for the grafanaToken. Upgrading to
   * Grafana Enterprise incurs additional fees. For more information, see Upgrade a workspace to
   * Grafana Enterprise.
   *
   * @returns Success
   *
   * @throws {@link Workspaces.AssociateLicenseError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonManagedGrafanaError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  associateLicense(
    request: Workspaces.AssociateLicenseRequest,
    options?: RequestOptions,
  ): ApiPromise<AssociateLicenseResponse, Workspaces.AssociateLicenseError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/workspaces/{workspaceId}/licenses/{licenseType}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "workspaceId", value: request.workspaceId, schema: s.string() },
          { name: "licenseType", value: request.licenseType, schema: s.string() },
        ],
        query: [],
        headers: [
          { name: "Grafana-Token", value: request.grafanaToken, schema: s.optional(s.string()) },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: associateLicenseResponseSchema },
        errorFactory: Workspaces.AssociateLicenseError,
      },
      options,
    );
  }

  /**
   * Create Workspace
   *
   * @remarks
   * Creates a workspace. In a workspace, you can create Grafana dashboards and visualizations to
   * analyze your metrics, logs, and traces. You don't have to build, package, or deploy any
   * hardware to run the Grafana server. Don't use CreateWorkspace to modify an existing workspace.
   * Instead, use UpdateWorkspace.
   *
   * @returns Success
   *
   * @throws {@link Workspaces.CreateWorkspaceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonManagedGrafanaError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createWorkspace(
    request: Workspaces.CreateWorkspaceRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateWorkspaceResponse, Workspaces.CreateWorkspaceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/workspaces"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => workspacesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createWorkspaceResponseSchema },
        errorFactory: Workspaces.CreateWorkspaceError,
      },
      options,
    );
  }

  /**
   * Create Workspace Api Key
   *
   * @remarks
   * Creates a Grafana API key for the workspace. This key can be used to authenticate requests sent
   * to the workspace's HTTP API. See for available APIs and example requests. In workspaces
   * compatible with Grafana version 9 or above, use workspace service accounts instead of API keys.
   * API keys will be removed in a future release.
   *
   * @returns Success
   *
   * @throws {@link Workspaces.CreateWorkspaceApiKeyError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonManagedGrafanaError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createWorkspaceApiKey(
    request: Workspaces.CreateWorkspaceApiKeyRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateWorkspaceApiKeyResponse, Workspaces.CreateWorkspaceApiKeyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/workspaces/{workspaceId}/apikeys"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "workspaceId", value: request.workspaceId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => workspacesApikeysRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createWorkspaceApiKeyResponseSchema },
        errorFactory: Workspaces.CreateWorkspaceApiKeyError,
      },
      options,
    );
  }

  /**
   * Delete Workspace
   *
   * @remarks
   * Deletes an Amazon Managed Grafana workspace.
   *
   * @returns Success
   *
   * @throws {@link Workspaces.DeleteWorkspaceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonManagedGrafanaError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteWorkspace(
    request: Workspaces.DeleteWorkspaceRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteWorkspaceResponse, Workspaces.DeleteWorkspaceError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/workspaces/{workspaceId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "workspaceId", value: request.workspaceId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteWorkspaceResponseSchema },
        errorFactory: Workspaces.DeleteWorkspaceError,
      },
      options,
    );
  }

  /**
   * Delete Workspace Api Key
   *
   * @remarks
   * Deletes a Grafana API key for the workspace. In workspaces compatible with Grafana version 9 or
   * above, use workspace service accounts instead of API keys. API keys will be removed in a future
   * release.
   *
   * @returns Success
   *
   * @throws {@link Workspaces.DeleteWorkspaceApiKeyError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonManagedGrafanaError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteWorkspaceApiKey(
    request: Workspaces.DeleteWorkspaceApiKeyRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteWorkspaceApiKeyResponse, Workspaces.DeleteWorkspaceApiKeyError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/workspaces/{workspaceId}/apikeys/{keyName}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "keyName", value: request.keyName, schema: s.string() },
          { name: "workspaceId", value: request.workspaceId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteWorkspaceApiKeyResponseSchema },
        errorFactory: Workspaces.DeleteWorkspaceApiKeyError,
      },
      options,
    );
  }

  /**
   * Describe Workspace
   *
   * @remarks
   * Displays information about one Amazon Managed Grafana workspace.
   *
   * @returns Success
   *
   * @throws {@link Workspaces.DescribeWorkspaceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonManagedGrafanaError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeWorkspace(
    request: Workspaces.DescribeWorkspaceRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeWorkspaceResponse, Workspaces.DescribeWorkspaceError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/workspaces/{workspaceId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "workspaceId", value: request.workspaceId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeWorkspaceResponseSchema },
        errorFactory: Workspaces.DescribeWorkspaceError,
      },
      options,
    );
  }

  /**
   * Describe Workspace Authentication
   *
   * @remarks
   * Displays information about the authentication methods used in one Amazon Managed Grafana
   * workspace.
   *
   * @returns Success
   *
   * @throws {@link Workspaces.DescribeWorkspaceAuthenticationError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonManagedGrafanaError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeWorkspaceAuthentication(
    request: Workspaces.DescribeWorkspaceAuthenticationRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeWorkspaceAuthenticationResponse, Workspaces.DescribeWorkspaceAuthenticationError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/workspaces/{workspaceId}/authentication"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "workspaceId", value: request.workspaceId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeWorkspaceAuthenticationResponseSchema },
        errorFactory: Workspaces.DescribeWorkspaceAuthenticationError,
      },
      options,
    );
  }

  /**
   * Describe Workspace Configuration
   *
   * @remarks
   * Gets the current configuration string for the given workspace.
   *
   * @returns Success
   *
   * @throws {@link Workspaces.DescribeWorkspaceConfigurationError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonManagedGrafanaError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeWorkspaceConfiguration(
    request: Workspaces.DescribeWorkspaceConfigurationRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeWorkspaceConfigurationResponse, Workspaces.DescribeWorkspaceConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/workspaces/{workspaceId}/configuration"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "workspaceId", value: request.workspaceId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeWorkspaceConfigurationResponseSchema },
        errorFactory: Workspaces.DescribeWorkspaceConfigurationError,
      },
      options,
    );
  }

  /**
   * Disassociate License
   *
   * @remarks
   * Removes the Grafana Enterprise license from a workspace.
   *
   * @returns Success
   *
   * @throws {@link Workspaces.DisassociateLicenseError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonManagedGrafanaError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  disassociateLicense(
    request: Workspaces.DisassociateLicenseRequest,
    options?: RequestOptions,
  ): ApiPromise<DisassociateLicenseResponse, Workspaces.DisassociateLicenseError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/workspaces/{workspaceId}/licenses/{licenseType}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "workspaceId", value: request.workspaceId, schema: s.string() },
          { name: "licenseType", value: request.licenseType, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: disassociateLicenseResponseSchema },
        errorFactory: Workspaces.DisassociateLicenseError,
      },
      options,
    );
  }

  /**
   * List Permissions
   *
   * @remarks
   * Lists the users and groups who have the Grafana Admin and Editor roles in this workspace. If
   * you use this operation without specifying userId or groupId, the operation returns the roles of
   * all users and groups. If you specify a userId or a groupId, only the roles for that user or
   * group are returned. If you do this, you can specify only one userId or one groupId.
   *
   * @returns Success
   *
   * @throws {@link Workspaces.ListPermissionsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonManagedGrafanaError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listPermissions(
    request: Workspaces.ListPermissionsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListPermissionsResponse, Workspaces.ListPermissionsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/workspaces/{workspaceId}/permissions"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "workspaceId", value: request.workspaceId, schema: s.string() }],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "userType", value: request.userType, schema: s.optional(s.string()) },
          { name: "userId", value: request.userId, schema: s.optional(s.string()) },
          { name: "groupId", value: request.groupId, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listPermissionsResponseSchema },
        errorFactory: Workspaces.ListPermissionsError,
      },
      options,
    );
  }

  /**
   * List Workspaces
   *
   * @remarks
   * Returns a list of Amazon Managed Grafana workspaces in the account, with some information about
   * each workspace. For more complete information about one workspace, use DescribeWorkspace.
   *
   * @returns Success
   *
   * @throws {@link Workspaces.ListWorkspacesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonManagedGrafanaError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listWorkspaces(
    request: Workspaces.ListWorkspacesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListWorkspacesResponse, Workspaces.ListWorkspacesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/workspaces"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listWorkspacesResponseSchema },
        errorFactory: Workspaces.ListWorkspacesError,
      },
      options,
    );
  }

  /**
   * Update Permissions
   *
   * @remarks
   * Updates which users in a workspace have the Grafana Admin or Editor roles.
   *
   * @returns Success
   *
   * @throws {@link Workspaces.UpdatePermissionsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonManagedGrafanaError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updatePermissions(
    request: Workspaces.UpdatePermissionsRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdatePermissionsResponse, Workspaces.UpdatePermissionsError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/workspaces/{workspaceId}/permissions"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "workspaceId", value: request.workspaceId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => workspacesPermissionsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: updatePermissionsResponseSchema },
        errorFactory: Workspaces.UpdatePermissionsError,
      },
      options,
    );
  }

  /**
   * Update Workspace
   *
   * @remarks
   * Modifies an existing Amazon Managed Grafana workspace. If you use this operation and omit any
   * optional parameters, the existing values of those parameters are not changed. To modify the
   * user authentication methods that the workspace uses, such as SAML or IAM Identity Center, use
   * UpdateWorkspaceAuthentication. To modify which users in the workspace have the Admin and Editor
   * Grafana roles, use UpdatePermissions.
   *
   * @returns Success
   *
   * @throws {@link Workspaces.UpdateWorkspaceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonManagedGrafanaError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateWorkspace(
    request: Workspaces.UpdateWorkspaceRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateWorkspaceResponse, Workspaces.UpdateWorkspaceError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/workspaces/{workspaceId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "workspaceId", value: request.workspaceId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => workspacesRequestUpdateWorkspaceSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateWorkspaceResponseSchema },
        errorFactory: Workspaces.UpdateWorkspaceError,
      },
      options,
    );
  }

  /**
   * Update Workspace Authentication
   *
   * @remarks
   * Use this operation to define the identity provider (IdP) that this workspace authenticates
   * users from, using SAML. You can also map SAML assertion attributes to workspace user
   * information and define which groups in the assertion attribute are to have the Admin and Editor
   * roles in the workspace. Changes to the authentication method for a workspace may take a few
   * minutes to take effect.
   *
   * @returns Success
   *
   * @throws {@link Workspaces.UpdateWorkspaceAuthenticationError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonManagedGrafanaError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateWorkspaceAuthentication(
    request: Workspaces.UpdateWorkspaceAuthenticationRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateWorkspaceAuthenticationResponse, Workspaces.UpdateWorkspaceAuthenticationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/workspaces/{workspaceId}/authentication"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "workspaceId", value: request.workspaceId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => workspacesAuthenticationRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateWorkspaceAuthenticationResponseSchema },
        errorFactory: Workspaces.UpdateWorkspaceAuthenticationError,
      },
      options,
    );
  }

  /**
   * Update Workspace Configuration
   *
   * @remarks
   * Updates the configuration string for the given workspace
   *
   * @returns Success
   *
   * @throws {@link Workspaces.UpdateWorkspaceConfigurationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonManagedGrafanaError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateWorkspaceConfiguration(
    request: Workspaces.UpdateWorkspaceConfigurationRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Workspaces.UpdateWorkspaceConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/workspaces/{workspaceId}/configuration"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "workspaceId", value: request.workspaceId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => workspacesConfigurationRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Workspaces.UpdateWorkspaceConfigurationError,
      },
      options,
    );
  }
}

export namespace Workspaces {
  export type AssociateLicenseRequest = {
    /** The ID of the workspace to associate the license with. */
    workspaceId: string;
    /**
     * The type of license to associate with the workspace. Amazon Managed Grafana workspaces no
     * longer support Grafana Enterprise free trials.
     */
    licenseType: string;
    /**
     * A token from Grafana Labs that ties your Amazon Web Services account with a Grafana Labs
     * account. For more information, see Link your account with Grafana Labs.
     */
    grafanaToken?: string;
  };

  export class AssociateLicenseError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<AssociateLicenseError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type CreateWorkspaceRequest = {
    body?: WorkspacesRequest;
  };

  export class CreateWorkspaceError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateWorkspaceError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type CreateWorkspaceApiKeyRequest = {
    /** The ID of the workspace to create an API key. */
    workspaceId: string;
    body?: WorkspacesApikeysRequest;
  };

  export class CreateWorkspaceApiKeyError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateWorkspaceApiKeyError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type DeleteWorkspaceRequest = {
    /** The ID of the workspace to delete. */
    workspaceId: string;
  };

  export class DeleteWorkspaceError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteWorkspaceError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type DeleteWorkspaceApiKeyRequest = {
    /** The name of the API key to delete. */
    keyName: string;
    /** The ID of the workspace to delete. */
    workspaceId: string;
  };

  export class DeleteWorkspaceApiKeyError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteWorkspaceApiKeyError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type DescribeWorkspaceRequest = {
    /** The ID of the workspace to display information about. */
    workspaceId: string;
  };

  export class DescribeWorkspaceError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeWorkspaceError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type DescribeWorkspaceAuthenticationRequest = {
    /** The ID of the workspace to return authentication information about. */
    workspaceId: string;
  };

  export class DescribeWorkspaceAuthenticationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeWorkspaceAuthenticationError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type DescribeWorkspaceConfigurationRequest = {
    /** The ID of the workspace to get configuration information for. */
    workspaceId: string;
  };

  export class DescribeWorkspaceConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeWorkspaceConfigurationError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type DisassociateLicenseRequest = {
    /** The ID of the workspace to remove the Grafana Enterprise license from. */
    workspaceId: string;
    /** The type of license to remove from the workspace. */
    licenseType: string;
  };

  export class DisassociateLicenseError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DisassociateLicenseError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListPermissionsRequest = {
    /** The ID of the workspace to list permissions for. This parameter is required. */
    workspaceId: string;
    /** The maximum number of results to include in the response. */
    maxResults?: number;
    /**
     * The token to use when requesting the next set of results. You received this token from a
     * previous ListPermissions operation.
     */
    nextToken?: string;
    /**
     * (Optional) If you specify SSO_USER, then only the permissions of IAM Identity Center users
     * are returned. If you specify SSO_GROUP, only the permissions of IAM Identity Center groups
     * are returned.
     */
    userType?: string;
    /** (Optional) Limits the results to only the user that matches this ID. */
    userId?: string;
    /** (Optional) Limits the results to only the group that matches this ID. */
    groupId?: string;
  };

  export class ListPermissionsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListPermissionsError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListWorkspacesRequest = {
    /** The maximum number of workspaces to include in the results. */
    maxResults?: number;
    /**
     * The token for the next set of workspaces to return. (You receive this token from a previous
     * ListWorkspaces operation.)
     */
    nextToken?: string;
  };

  export class ListWorkspacesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListWorkspacesError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type UpdatePermissionsRequest = {
    /** The ID of the workspace to update. */
    workspaceId: string;
    body?: WorkspacesPermissionsRequest;
  };

  export class UpdatePermissionsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdatePermissionsError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type UpdateWorkspaceRequest = {
    /** The ID of the workspace to update. */
    workspaceId: string;
    body?: WorkspacesRequestUpdateWorkspace;
  };

  export class UpdateWorkspaceError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateWorkspaceError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type UpdateWorkspaceAuthenticationRequest = {
    /** The ID of the workspace to update the authentication for. */
    workspaceId: string;
    body?: WorkspacesAuthenticationRequest;
  };

  export class UpdateWorkspaceAuthenticationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateWorkspaceAuthenticationError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type UpdateWorkspaceConfigurationRequest = {
    /** The ID of the workspace to update. */
    workspaceId: string;
    body?: WorkspacesConfigurationRequest;
  };

  export class UpdateWorkspaceConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateWorkspaceConfigurationError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }
}
