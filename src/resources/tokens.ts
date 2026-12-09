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
  createWorkspaceServiceAccountTokenResponseSchema,
  type CreateWorkspaceServiceAccountTokenResponse,
} from "../models/create-workspace-service-account-token-response.js";
import {
  deleteWorkspaceServiceAccountTokenResponseSchema,
  type DeleteWorkspaceServiceAccountTokenResponse,
} from "../models/delete-workspace-service-account-token-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listWorkspaceServiceAccountTokensResponseSchema,
  type ListWorkspaceServiceAccountTokensResponse,
} from "../models/list-workspace-service-account-tokens-response.js";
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
  workspacesServiceaccountsTokensRequestSchema,
  type WorkspacesServiceaccountsTokensRequest,
} from "../models/workspaces-serviceaccounts-tokens-request.js";
import type { Servers } from "../servers.js";

export class Tokens {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Workspace Service Account Token
   *
   * @remarks
   * Creates a token that can be used to authenticate and authorize Grafana HTTP API operations for
   * the given workspace service account. The service account acts as a user for the API operations,
   * and defines the permissions that are used by the API. When you create the service account
   * token, you will receive a key that is used when calling Grafana APIs. Do not lose this key, as
   * it will not be retrievable again. If you do lose the key, you can delete the token and recreate
   * it to receive a new key. This will disable the initial key. Service accounts are only available
   * for workspaces that are compatible with Grafana version 9 and above.
   *
   * @returns Success
   *
   * @throws {@link Tokens.CreateWorkspaceServiceAccountTokenError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonManagedGrafanaError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createWorkspaceServiceAccountToken(
    request: Tokens.CreateWorkspaceServiceAccountTokenRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateWorkspaceServiceAccountTokenResponse, Tokens.CreateWorkspaceServiceAccountTokenError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/workspaces/{workspaceId}/serviceaccounts/{serviceAccountId}/tokens",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "serviceAccountId", value: request.serviceAccountId, schema: s.string() },
          { name: "workspaceId", value: request.workspaceId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => workspacesServiceaccountsTokensRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createWorkspaceServiceAccountTokenResponseSchema },
        errorFactory: Tokens.CreateWorkspaceServiceAccountTokenError,
      },
      options,
    );
  }

  /**
   * Delete Workspace Service Account Token
   *
   * @remarks
   * Deletes a token for the workspace service account. This will disable the key associated with
   * the token. If any automation is currently using the key, it will no longer be authenticated or
   * authorized to perform actions with the Grafana HTTP APIs. Service accounts are only available
   * for workspaces that are compatible with Grafana version 9 and above.
   *
   * @returns Success
   *
   * @throws {@link Tokens.DeleteWorkspaceServiceAccountTokenError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonManagedGrafanaError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteWorkspaceServiceAccountToken(
    request: Tokens.DeleteWorkspaceServiceAccountTokenRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteWorkspaceServiceAccountTokenResponse, Tokens.DeleteWorkspaceServiceAccountTokenError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default(
          "/workspaces/{workspaceId}/serviceaccounts/{serviceAccountId}/tokens/{tokenId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "tokenId", value: request.tokenId, schema: s.string() },
          { name: "serviceAccountId", value: request.serviceAccountId, schema: s.string() },
          { name: "workspaceId", value: request.workspaceId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteWorkspaceServiceAccountTokenResponseSchema },
        errorFactory: Tokens.DeleteWorkspaceServiceAccountTokenError,
      },
      options,
    );
  }

  /**
   * List Workspace Service Account Tokens
   *
   * @remarks
   * Returns a list of tokens for a workspace service account. This does not return the key for each
   * token. You cannot access keys after they are created. To create a new key, delete the token and
   * recreate it. Service accounts are only available for workspaces that are compatible with
   * Grafana version 9 and above.
   *
   * @returns Success
   *
   * @throws {@link Tokens.ListWorkspaceServiceAccountTokensError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonManagedGrafanaError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listWorkspaceServiceAccountTokens(
    request: Tokens.ListWorkspaceServiceAccountTokensRequest,
    options?: RequestOptions,
  ): ApiPromise<ListWorkspaceServiceAccountTokensResponse, Tokens.ListWorkspaceServiceAccountTokensError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/workspaces/{workspaceId}/serviceaccounts/{serviceAccountId}/tokens",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "serviceAccountId", value: request.serviceAccountId, schema: s.string() },
          { name: "workspaceId", value: request.workspaceId, schema: s.string() },
        ],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listWorkspaceServiceAccountTokensResponseSchema },
        errorFactory: Tokens.ListWorkspaceServiceAccountTokensError,
      },
      options,
    );
  }
}

export namespace Tokens {
  export type CreateWorkspaceServiceAccountTokenRequest = {
    /** The ID of the service account for which to create a token. */
    serviceAccountId: string;
    /** The ID of the workspace the service account resides within. */
    workspaceId: string;
    body?: WorkspacesServiceaccountsTokensRequest;
  };

  export class CreateWorkspaceServiceAccountTokenError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateWorkspaceServiceAccountTokenError> = [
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

  export type DeleteWorkspaceServiceAccountTokenRequest = {
    /** The ID of the token to delete. */
    tokenId: string;
    /** The ID of the service account from which to delete the token. */
    serviceAccountId: string;
    /** The ID of the workspace from which to delete the token. */
    workspaceId: string;
  };

  export class DeleteWorkspaceServiceAccountTokenError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteWorkspaceServiceAccountTokenError> = [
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

  export type ListWorkspaceServiceAccountTokensRequest = {
    /** The ID of the service account for which to return tokens. */
    serviceAccountId: string;
    /** The ID of the workspace for which to return tokens. */
    workspaceId: string;
    /** The maximum number of tokens to include in the results. */
    maxResults?: number;
    /**
     * The token for the next set of service accounts to return. (You receive this token from a
     * previous ListWorkspaceServiceAccountTokens operation.)
     */
    nextToken?: string;
  };

  export class ListWorkspaceServiceAccountTokensError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListWorkspaceServiceAccountTokensError> = [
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
