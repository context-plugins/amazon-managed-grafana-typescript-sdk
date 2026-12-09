<!-- Generated file — do not edit; regenerated with the SDK. -->

# Workspaces — operations

Accessor: `client.workspaces` · Source: `src/resources/workspaces.ts` · 15 operations · Request and error types: namespace `Workspaces`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-managed-grafana`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### associateLicense

- **Signature**: `associateLicense(request: Workspaces.AssociateLicenseRequest, options?: RequestOptions): ApiPromise<AssociateLicenseResponse, Workspaces.AssociateLicenseError>`
- **Wire**: `POST /workspaces/{workspaceId}/licenses/{licenseType}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AssociateLicenseResponse`
- **Error**: `AmazonManagedGrafanaError` with `kind: "api"`, an instance of `Workspaces.AssociateLicenseError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Workspaces.AssociateLicenseRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `workspaceId` | `path` | — | `string` | yes |
| `licenseType` | `path` | — | `string` | yes |
| `grafanaToken` | `header` | `Grafana-Token` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AssociateLicenseResponse` | `associateLicenseResponseSchema` | `src/models/associate-license-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### createWorkspace

- **Signature**: `createWorkspace(request?: Workspaces.CreateWorkspaceRequest, options?: RequestOptions): ApiPromise<CreateWorkspaceResponse, Workspaces.CreateWorkspaceError>`
- **Wire**: `POST /workspaces`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateWorkspaceResponse`
- **Error**: `AmazonManagedGrafanaError` with `kind: "api"`, an instance of `Workspaces.CreateWorkspaceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Workspaces.CreateWorkspaceRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `WorkspacesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `WorkspacesRequest` | `workspacesRequestSchema` | `src/models/workspaces-request.ts` |
| `CreateWorkspaceResponse` | `createWorkspaceResponseSchema` | `src/models/create-workspace-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### createWorkspaceApiKey

- **Signature**: `createWorkspaceApiKey(request: Workspaces.CreateWorkspaceApiKeyRequest, options?: RequestOptions): ApiPromise<CreateWorkspaceApiKeyResponse, Workspaces.CreateWorkspaceApiKeyError>`
- **Wire**: `POST /workspaces/{workspaceId}/apikeys`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateWorkspaceApiKeyResponse`
- **Error**: `AmazonManagedGrafanaError` with `kind: "api"`, an instance of `Workspaces.CreateWorkspaceApiKeyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Workspaces.CreateWorkspaceApiKeyRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `workspaceId` | `path` | `string` | yes |
| `body` | `body` | `WorkspacesApikeysRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `WorkspacesApikeysRequest` | `workspacesApikeysRequestSchema` | `src/models/workspaces-apikeys-request.ts` |
| `CreateWorkspaceApiKeyResponse` | `createWorkspaceApiKeyResponseSchema` | `src/models/create-workspace-api-key-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deleteWorkspace

- **Signature**: `deleteWorkspace(request: Workspaces.DeleteWorkspaceRequest, options?: RequestOptions): ApiPromise<DeleteWorkspaceResponse, Workspaces.DeleteWorkspaceError>`
- **Wire**: `DELETE /workspaces/{workspaceId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteWorkspaceResponse`
- **Error**: `AmazonManagedGrafanaError` with `kind: "api"`, an instance of `Workspaces.DeleteWorkspaceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Workspaces.DeleteWorkspaceRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `workspaceId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteWorkspaceResponse` | `deleteWorkspaceResponseSchema` | `src/models/delete-workspace-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deleteWorkspaceApiKey

- **Signature**: `deleteWorkspaceApiKey(request: Workspaces.DeleteWorkspaceApiKeyRequest, options?: RequestOptions): ApiPromise<DeleteWorkspaceApiKeyResponse, Workspaces.DeleteWorkspaceApiKeyError>`
- **Wire**: `DELETE /workspaces/{workspaceId}/apikeys/{keyName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteWorkspaceApiKeyResponse`
- **Error**: `AmazonManagedGrafanaError` with `kind: "api"`, an instance of `Workspaces.DeleteWorkspaceApiKeyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Workspaces.DeleteWorkspaceApiKeyRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `keyName` | `path` | `string` | yes |
| `workspaceId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteWorkspaceApiKeyResponse` | `deleteWorkspaceApiKeyResponseSchema` | `src/models/delete-workspace-api-key-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### describeWorkspace

- **Signature**: `describeWorkspace(request: Workspaces.DescribeWorkspaceRequest, options?: RequestOptions): ApiPromise<DescribeWorkspaceResponse, Workspaces.DescribeWorkspaceError>`
- **Wire**: `GET /workspaces/{workspaceId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeWorkspaceResponse`
- **Error**: `AmazonManagedGrafanaError` with `kind: "api"`, an instance of `Workspaces.DescribeWorkspaceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Workspaces.DescribeWorkspaceRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `workspaceId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeWorkspaceResponse` | `describeWorkspaceResponseSchema` | `src/models/describe-workspace-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### describeWorkspaceAuthentication

- **Signature**: `describeWorkspaceAuthentication(request: Workspaces.DescribeWorkspaceAuthenticationRequest, options?: RequestOptions): ApiPromise<DescribeWorkspaceAuthenticationResponse, Workspaces.DescribeWorkspaceAuthenticationError>`
- **Wire**: `GET /workspaces/{workspaceId}/authentication`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeWorkspaceAuthenticationResponse`
- **Error**: `AmazonManagedGrafanaError` with `kind: "api"`, an instance of `Workspaces.DescribeWorkspaceAuthenticationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Workspaces.DescribeWorkspaceAuthenticationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `workspaceId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeWorkspaceAuthenticationResponse` | `describeWorkspaceAuthenticationResponseSchema` | `src/models/describe-workspace-authentication-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### describeWorkspaceConfiguration

- **Signature**: `describeWorkspaceConfiguration(request: Workspaces.DescribeWorkspaceConfigurationRequest, options?: RequestOptions): ApiPromise<DescribeWorkspaceConfigurationResponse, Workspaces.DescribeWorkspaceConfigurationError>`
- **Wire**: `GET /workspaces/{workspaceId}/configuration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeWorkspaceConfigurationResponse`
- **Error**: `AmazonManagedGrafanaError` with `kind: "api"`, an instance of `Workspaces.DescribeWorkspaceConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Workspaces.DescribeWorkspaceConfigurationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `workspaceId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeWorkspaceConfigurationResponse` | `describeWorkspaceConfigurationResponseSchema` | `src/models/describe-workspace-configuration-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### disassociateLicense

- **Signature**: `disassociateLicense(request: Workspaces.DisassociateLicenseRequest, options?: RequestOptions): ApiPromise<DisassociateLicenseResponse, Workspaces.DisassociateLicenseError>`
- **Wire**: `DELETE /workspaces/{workspaceId}/licenses/{licenseType}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DisassociateLicenseResponse`
- **Error**: `AmazonManagedGrafanaError` with `kind: "api"`, an instance of `Workspaces.DisassociateLicenseError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Workspaces.DisassociateLicenseRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `workspaceId` | `path` | `string` | yes |
| `licenseType` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DisassociateLicenseResponse` | `disassociateLicenseResponseSchema` | `src/models/disassociate-license-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listPermissions

- **Signature**: `listPermissions(request: Workspaces.ListPermissionsRequest, options?: RequestOptions): ApiPromise<ListPermissionsResponse, Workspaces.ListPermissionsError>`
- **Wire**: `GET /workspaces/{workspaceId}/permissions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListPermissionsResponse`
- **Error**: `AmazonManagedGrafanaError` with `kind: "api"`, an instance of `Workspaces.ListPermissionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Workspaces.ListPermissionsRequest` (6):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `workspaceId` | `path` | `string` | yes |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |
| `userType` | `query` | `string` | no |
| `userId` | `query` | `string` | no |
| `groupId` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListPermissionsResponse` | `listPermissionsResponseSchema` | `src/models/list-permissions-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listWorkspaces

- **Signature**: `listWorkspaces(request?: Workspaces.ListWorkspacesRequest, options?: RequestOptions): ApiPromise<ListWorkspacesResponse, Workspaces.ListWorkspacesError>`
- **Wire**: `GET /workspaces`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListWorkspacesResponse`
- **Error**: `AmazonManagedGrafanaError` with `kind: "api"`, an instance of `Workspaces.ListWorkspacesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Workspaces.ListWorkspacesRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListWorkspacesResponse` | `listWorkspacesResponseSchema` | `src/models/list-workspaces-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### updatePermissions

- **Signature**: `updatePermissions(request: Workspaces.UpdatePermissionsRequest, options?: RequestOptions): ApiPromise<UpdatePermissionsResponse, Workspaces.UpdatePermissionsError>`
- **Wire**: `PATCH /workspaces/{workspaceId}/permissions`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdatePermissionsResponse`
- **Error**: `AmazonManagedGrafanaError` with `kind: "api"`, an instance of `Workspaces.UpdatePermissionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Workspaces.UpdatePermissionsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `workspaceId` | `path` | `string` | yes |
| `body` | `body` | `WorkspacesPermissionsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `WorkspacesPermissionsRequest` | `workspacesPermissionsRequestSchema` | `src/models/workspaces-permissions-request.ts` |
| `UpdatePermissionsResponse` | `updatePermissionsResponseSchema` | `src/models/update-permissions-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateWorkspace

- **Signature**: `updateWorkspace(request: Workspaces.UpdateWorkspaceRequest, options?: RequestOptions): ApiPromise<UpdateWorkspaceResponse, Workspaces.UpdateWorkspaceError>`
- **Wire**: `PUT /workspaces/{workspaceId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateWorkspaceResponse`
- **Error**: `AmazonManagedGrafanaError` with `kind: "api"`, an instance of `Workspaces.UpdateWorkspaceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Workspaces.UpdateWorkspaceRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `workspaceId` | `path` | `string` | yes |
| `body` | `body` | `WorkspacesRequestUpdateWorkspace` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `WorkspacesRequestUpdateWorkspace` | `workspacesRequestUpdateWorkspaceSchema` | `src/models/workspaces-request-update-workspace.ts` |
| `UpdateWorkspaceResponse` | `updateWorkspaceResponseSchema` | `src/models/update-workspace-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateWorkspaceAuthentication

- **Signature**: `updateWorkspaceAuthentication(request: Workspaces.UpdateWorkspaceAuthenticationRequest, options?: RequestOptions): ApiPromise<UpdateWorkspaceAuthenticationResponse, Workspaces.UpdateWorkspaceAuthenticationError>`
- **Wire**: `POST /workspaces/{workspaceId}/authentication`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateWorkspaceAuthenticationResponse`
- **Error**: `AmazonManagedGrafanaError` with `kind: "api"`, an instance of `Workspaces.UpdateWorkspaceAuthenticationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Workspaces.UpdateWorkspaceAuthenticationRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `workspaceId` | `path` | `string` | yes |
| `body` | `body` | `WorkspacesAuthenticationRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `WorkspacesAuthenticationRequest` | `workspacesAuthenticationRequestSchema` | `src/models/workspaces-authentication-request.ts` |
| `UpdateWorkspaceAuthenticationResponse` | `updateWorkspaceAuthenticationResponseSchema` | `src/models/update-workspace-authentication-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateWorkspaceConfiguration

- **Signature**: `updateWorkspaceConfiguration(request: Workspaces.UpdateWorkspaceConfigurationRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Workspaces.UpdateWorkspaceConfigurationError>`
- **Wire**: `PUT /workspaces/{workspaceId}/configuration`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonManagedGrafanaError` with `kind: "api"`, an instance of `Workspaces.UpdateWorkspaceConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Workspaces.UpdateWorkspaceConfigurationRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `workspaceId` | `path` | `string` | yes |
| `body` | `body` | `WorkspacesConfigurationRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `WorkspacesConfigurationRequest` | `workspacesConfigurationRequestSchema` | `src/models/workspaces-configuration-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

