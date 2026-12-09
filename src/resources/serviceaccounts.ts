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
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  createWorkspaceServiceAccountResponseSchema,
  type CreateWorkspaceServiceAccountResponse,
} from "../models/create-workspace-service-account-response.js";
import {
  deleteWorkspaceServiceAccountResponseSchema,
  type DeleteWorkspaceServiceAccountResponse,
} from "../models/delete-workspace-service-account-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listWorkspaceServiceAccountsResponseSchema,
  type ListWorkspaceServiceAccountsResponse,
} from "../models/list-workspace-service-accounts-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import {
  workspacesServiceaccountsRequestSchema,
  type WorkspacesServiceaccountsRequest,
} from "../models/workspaces-serviceaccounts-request.js";
import type { Servers } from "../servers.js";

export class Serviceaccounts {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Workspace Service Account
   *
   * @remarks
   * Creates a service account for the workspace. A service account can be used to call Grafana HTTP
   * APIs, and run automated workloads. After creating the service account with the correct
   * GrafanaRole for your use case, use CreateWorkspaceServiceAccountToken to create a token that
   * can be used to authenticate and authorize Grafana HTTP API calls. You can only create service
   * accounts for workspaces that are compatible with Grafana version 9 and above. For more
   * information about service accounts, see Service accounts in the Amazon Managed Grafana User
   * Guide. For more information about the Grafana HTTP APIs, see Using Grafana HTTP APIs in the
   * Amazon Managed Grafana User Guide.
   *
   * @returns Success
   *
   * @throws {@link Serviceaccounts.CreateWorkspaceServiceAccountError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonManagedGrafanaError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createWorkspaceServiceAccount(
    request: Serviceaccounts.CreateWorkspaceServiceAccountRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateWorkspaceServiceAccountResponse, Serviceaccounts.CreateWorkspaceServiceAccountError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/workspaces/{workspaceId}/serviceaccounts"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "workspaceId", value: request.workspaceId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => workspacesServiceaccountsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createWorkspaceServiceAccountResponseSchema },
        errorFactory: Serviceaccounts.CreateWorkspaceServiceAccountError,
      },
      options,
    );
  }

  /**
   * Delete Workspace Service Account
   *
   * @remarks
   * Deletes a workspace service account from the workspace. This will delete any tokens created for
   * the service account, as well. If the tokens are currently in use, the will fail to authenticate
   * / authorize after they are deleted. Service accounts are only available for workspaces that are
   * compatible with Grafana version 9 and above.
   *
   * @returns Success
   *
   * @throws {@link Serviceaccounts.DeleteWorkspaceServiceAccountError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonManagedGrafanaError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteWorkspaceServiceAccount(
    request: Serviceaccounts.DeleteWorkspaceServiceAccountRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteWorkspaceServiceAccountResponse, Serviceaccounts.DeleteWorkspaceServiceAccountError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/workspaces/{workspaceId}/serviceaccounts/{serviceAccountId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "serviceAccountId", value: request.serviceAccountId, schema: s.string() },
          { name: "workspaceId", value: request.workspaceId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteWorkspaceServiceAccountResponseSchema },
        errorFactory: Serviceaccounts.DeleteWorkspaceServiceAccountError,
      },
      options,
    );
  }

  /**
   * List Workspace Service Accounts
   *
   * @remarks
   * Returns a list of service accounts for a workspace. Service accounts are only available for
   * workspaces that are compatible with Grafana version 9 and above.
   *
   * @returns Success
   *
   * @throws {@link Serviceaccounts.ListWorkspaceServiceAccountsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonManagedGrafanaError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listWorkspaceServiceAccounts(
    request: Serviceaccounts.ListWorkspaceServiceAccountsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListWorkspaceServiceAccountsResponse, Serviceaccounts.ListWorkspaceServiceAccountsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/workspaces/{workspaceId}/serviceaccounts"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "workspaceId", value: request.workspaceId, schema: s.string() }],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listWorkspaceServiceAccountsResponseSchema },
        errorFactory: Serviceaccounts.ListWorkspaceServiceAccountsError,
      },
      options,
    );
  }
}

export namespace Serviceaccounts {
  export type CreateWorkspaceServiceAccountRequest = {
    /** The ID of the workspace within which to create the service account. */
    workspaceId: string;
    body?: WorkspacesServiceaccountsRequest;
  };

  export class CreateWorkspaceServiceAccountError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateWorkspaceServiceAccountError> = [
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

  export type DeleteWorkspaceServiceAccountRequest = {
    /** The ID of the service account to delete. */
    serviceAccountId: string;
    /** The ID of the workspace where the service account resides. */
    workspaceId: string;
  };

  export class DeleteWorkspaceServiceAccountError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteWorkspaceServiceAccountError> = [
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

  export type ListWorkspaceServiceAccountsRequest = {
    /** The workspace for which to list service accounts. */
    workspaceId: string;
    /** The maximum number of service accounts to include in the results. */
    maxResults?: number;
    /**
     * The token for the next set of service accounts to return. (You receive this token from a
     * previous ListWorkspaceServiceAccounts operation.)
     */
    nextToken?: string;
  };

  export class ListWorkspaceServiceAccountsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListWorkspaceServiceAccountsError> = [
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
