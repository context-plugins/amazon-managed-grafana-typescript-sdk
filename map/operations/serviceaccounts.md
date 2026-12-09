<!-- Generated file — do not edit; regenerated with the SDK. -->

# Serviceaccounts — operations

Accessor: `client.serviceaccounts` · Source: `src/resources/serviceaccounts.ts` · 3 operations · Request and error types: namespace `Serviceaccounts`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-managed-grafana`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createWorkspaceServiceAccount

- **Signature**: `createWorkspaceServiceAccount(request: Serviceaccounts.CreateWorkspaceServiceAccountRequest, options?: RequestOptions): ApiPromise<CreateWorkspaceServiceAccountResponse, Serviceaccounts.CreateWorkspaceServiceAccountError>`
- **Wire**: `POST /workspaces/{workspaceId}/serviceaccounts`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateWorkspaceServiceAccountResponse`
- **Error**: `AmazonManagedGrafanaError` with `kind: "api"`, an instance of `Serviceaccounts.CreateWorkspaceServiceAccountError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Serviceaccounts.CreateWorkspaceServiceAccountRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `workspaceId` | `path` | `string` | yes |
| `body` | `body` | `WorkspacesServiceaccountsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `WorkspacesServiceaccountsRequest` | `workspacesServiceaccountsRequestSchema` | `src/models/workspaces-serviceaccounts-request.ts` |
| `CreateWorkspaceServiceAccountResponse` | `createWorkspaceServiceAccountResponseSchema` | `src/models/create-workspace-service-account-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deleteWorkspaceServiceAccount

- **Signature**: `deleteWorkspaceServiceAccount(request: Serviceaccounts.DeleteWorkspaceServiceAccountRequest, options?: RequestOptions): ApiPromise<DeleteWorkspaceServiceAccountResponse, Serviceaccounts.DeleteWorkspaceServiceAccountError>`
- **Wire**: `DELETE /workspaces/{workspaceId}/serviceaccounts/{serviceAccountId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteWorkspaceServiceAccountResponse`
- **Error**: `AmazonManagedGrafanaError` with `kind: "api"`, an instance of `Serviceaccounts.DeleteWorkspaceServiceAccountError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Serviceaccounts.DeleteWorkspaceServiceAccountRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `serviceAccountId` | `path` | `string` | yes |
| `workspaceId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteWorkspaceServiceAccountResponse` | `deleteWorkspaceServiceAccountResponseSchema` | `src/models/delete-workspace-service-account-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listWorkspaceServiceAccounts

- **Signature**: `listWorkspaceServiceAccounts(request: Serviceaccounts.ListWorkspaceServiceAccountsRequest, options?: RequestOptions): ApiPromise<ListWorkspaceServiceAccountsResponse, Serviceaccounts.ListWorkspaceServiceAccountsError>`
- **Wire**: `GET /workspaces/{workspaceId}/serviceaccounts`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListWorkspaceServiceAccountsResponse`
- **Error**: `AmazonManagedGrafanaError` with `kind: "api"`, an instance of `Serviceaccounts.ListWorkspaceServiceAccountsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Serviceaccounts.ListWorkspaceServiceAccountsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `workspaceId` | `path` | `string` | yes |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListWorkspaceServiceAccountsResponse` | `listWorkspaceServiceAccountsResponseSchema` | `src/models/list-workspace-service-accounts-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

