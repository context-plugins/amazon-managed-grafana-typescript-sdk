<!-- Generated file — do not edit; regenerated with the SDK. -->

# Tokens — operations

Accessor: `client.tokens` · Source: `src/resources/tokens.ts` · 3 operations · Request and error types: namespace `Tokens`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-managed-grafana`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createWorkspaceServiceAccountToken

- **Signature**: `createWorkspaceServiceAccountToken(request: Tokens.CreateWorkspaceServiceAccountTokenRequest, options?: RequestOptions): ApiPromise<CreateWorkspaceServiceAccountTokenResponse, Tokens.CreateWorkspaceServiceAccountTokenError>`
- **Wire**: `POST /workspaces/{workspaceId}/serviceaccounts/{serviceAccountId}/tokens`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateWorkspaceServiceAccountTokenResponse`
- **Error**: `AmazonManagedGrafanaError` with `kind: "api"`, an instance of `Tokens.CreateWorkspaceServiceAccountTokenError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Tokens.CreateWorkspaceServiceAccountTokenRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `serviceAccountId` | `path` | `string` | yes |
| `workspaceId` | `path` | `string` | yes |
| `body` | `body` | `WorkspacesServiceaccountsTokensRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `WorkspacesServiceaccountsTokensRequest` | `workspacesServiceaccountsTokensRequestSchema` | `src/models/workspaces-serviceaccounts-tokens-request.ts` |
| `CreateWorkspaceServiceAccountTokenResponse` | `createWorkspaceServiceAccountTokenResponseSchema` | `src/models/create-workspace-service-account-token-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deleteWorkspaceServiceAccountToken

- **Signature**: `deleteWorkspaceServiceAccountToken(request: Tokens.DeleteWorkspaceServiceAccountTokenRequest, options?: RequestOptions): ApiPromise<DeleteWorkspaceServiceAccountTokenResponse, Tokens.DeleteWorkspaceServiceAccountTokenError>`
- **Wire**: `DELETE /workspaces/{workspaceId}/serviceaccounts/{serviceAccountId}/tokens/{tokenId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteWorkspaceServiceAccountTokenResponse`
- **Error**: `AmazonManagedGrafanaError` with `kind: "api"`, an instance of `Tokens.DeleteWorkspaceServiceAccountTokenError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Tokens.DeleteWorkspaceServiceAccountTokenRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `tokenId` | `path` | `string` | yes |
| `serviceAccountId` | `path` | `string` | yes |
| `workspaceId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteWorkspaceServiceAccountTokenResponse` | `deleteWorkspaceServiceAccountTokenResponseSchema` | `src/models/delete-workspace-service-account-token-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listWorkspaceServiceAccountTokens

- **Signature**: `listWorkspaceServiceAccountTokens(request: Tokens.ListWorkspaceServiceAccountTokensRequest, options?: RequestOptions): ApiPromise<ListWorkspaceServiceAccountTokensResponse, Tokens.ListWorkspaceServiceAccountTokensError>`
- **Wire**: `GET /workspaces/{workspaceId}/serviceaccounts/{serviceAccountId}/tokens`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListWorkspaceServiceAccountTokensResponse`
- **Error**: `AmazonManagedGrafanaError` with `kind: "api"`, an instance of `Tokens.ListWorkspaceServiceAccountTokensError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Tokens.ListWorkspaceServiceAccountTokensRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `serviceAccountId` | `path` | `string` | yes |
| `workspaceId` | `path` | `string` | yes |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListWorkspaceServiceAccountTokensResponse` | `listWorkspaceServiceAccountTokensResponseSchema` | `src/models/list-workspace-service-account-tokens-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

