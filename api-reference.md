# Reference

> Source: [AmazonManagedGrafanaClient](src/client.ts)

## Serviceaccounts

> Source: [Serviceaccounts](src/resources/serviceaccounts.ts)

<details>
<summary><code>createWorkspaceServiceAccount(request: Serviceaccounts.CreateWorkspaceServiceAccountRequest, options?: RequestOptions): ApiPromise&lt;CreateWorkspaceServiceAccountResponse, Serviceaccounts.CreateWorkspaceServiceAccountError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a service account for the workspace. A service account can be used to call Grafana HTTP APIs, and run automated workloads. After creating the service account with the correct GrafanaRole for your use case, use CreateWorkspaceServiceAccountToken to create a token that can be used to authenticate and authorize Grafana HTTP API calls. You can only create service accounts for workspaces that are compatible with Grafana version 9 and above. For more information about service accounts, see Service accounts in the Amazon Managed Grafana User Guide. For more information about the Grafana HTTP APIs, see Using Grafana HTTP APIs in the Amazon Managed Grafana User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.serviceaccounts.createWorkspaceServiceAccount({
    workspaceId: "some example string",
  });
  // TODO: Handle 'response' of type CreateWorkspaceServiceAccountResponse
} catch (err) {
  // TODO: Handle 'err' of type Serviceaccounts.CreateWorkspaceServiceAccountError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.serviceaccounts
  .createWorkspaceServiceAccount({ workspaceId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateWorkspaceServiceAccountResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workspaceId</code> | <code>string</code> | The ID of the workspace within which to create the service account. |
| <code>body?</code> | <code>[WorkspacesServiceaccountsRequest](src/models/workspaces-serviceaccounts-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.serviceaccounts.createWorkspaceServiceAccount(request)`

- **OnSuccess**: <code>[CreateWorkspaceServiceAccountResponse](src/models/create-workspace-service-account-response.ts)</code>
- **OnError**: throws <code>[Serviceaccounts.CreateWorkspaceServiceAccountError](src/resources/serviceaccounts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.serviceaccounts.createWorkspaceServiceAccount(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateWorkspaceServiceAccountResponse, Serviceaccounts.CreateWorkspaceServiceAccountError&gt;</code>, with `result.value` of type <code>[CreateWorkspaceServiceAccountResponse](src/models/create-workspace-service-account-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonManagedGrafanaError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteWorkspaceServiceAccount(request: Serviceaccounts.DeleteWorkspaceServiceAccountRequest, options?: RequestOptions): ApiPromise&lt;DeleteWorkspaceServiceAccountResponse, Serviceaccounts.DeleteWorkspaceServiceAccountError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a workspace service account from the workspace. This will delete any tokens created for the service account, as well. If the tokens are currently in use, the will fail to authenticate / authorize after they are deleted. Service accounts are only available for workspaces that are compatible with Grafana version 9 and above.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.serviceaccounts.deleteWorkspaceServiceAccount({
    serviceAccountId: "some example string",
    workspaceId: "some example string",
  });
  // TODO: Handle 'response' of type DeleteWorkspaceServiceAccountResponse
} catch (err) {
  // TODO: Handle 'err' of type Serviceaccounts.DeleteWorkspaceServiceAccountError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.serviceaccounts
  .deleteWorkspaceServiceAccount({
    serviceAccountId: "some example string",
    workspaceId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteWorkspaceServiceAccountResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>serviceAccountId</code> | <code>string</code> | The ID of the service account to delete. |
| <code>workspaceId</code> | <code>string</code> | The ID of the workspace where the service account resides. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.serviceaccounts.deleteWorkspaceServiceAccount(request)`

- **OnSuccess**: <code>[DeleteWorkspaceServiceAccountResponse](src/models/delete-workspace-service-account-response.ts)</code>
- **OnError**: throws <code>[Serviceaccounts.DeleteWorkspaceServiceAccountError](src/resources/serviceaccounts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.serviceaccounts.deleteWorkspaceServiceAccount(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteWorkspaceServiceAccountResponse, Serviceaccounts.DeleteWorkspaceServiceAccountError&gt;</code>, with `result.value` of type <code>[DeleteWorkspaceServiceAccountResponse](src/models/delete-workspace-service-account-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonManagedGrafanaError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listWorkspaceServiceAccounts(request: Serviceaccounts.ListWorkspaceServiceAccountsRequest, options?: RequestOptions): ApiPromise&lt;ListWorkspaceServiceAccountsResponse, Serviceaccounts.ListWorkspaceServiceAccountsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of service accounts for a workspace. Service accounts are only available for workspaces that are compatible with Grafana version 9 and above.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.serviceaccounts.listWorkspaceServiceAccounts({
    workspaceId: "some example string",
  });
  // TODO: Handle 'response' of type ListWorkspaceServiceAccountsResponse
} catch (err) {
  // TODO: Handle 'err' of type Serviceaccounts.ListWorkspaceServiceAccountsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.serviceaccounts
  .listWorkspaceServiceAccounts({ workspaceId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListWorkspaceServiceAccountsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workspaceId</code> | <code>string</code> | The workspace for which to list service accounts. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of service accounts to include in the results. |
| <code>nextToken?</code> | <code>string</code> | The token for the next set of service accounts to return. (You receive this token from a previous ListWorkspaceServiceAccounts operation.) |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.serviceaccounts.listWorkspaceServiceAccounts(request)`

- **OnSuccess**: <code>[ListWorkspaceServiceAccountsResponse](src/models/list-workspace-service-accounts-response.ts)</code>
- **OnError**: throws <code>[Serviceaccounts.ListWorkspaceServiceAccountsError](src/resources/serviceaccounts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.serviceaccounts.listWorkspaceServiceAccounts(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListWorkspaceServiceAccountsResponse, Serviceaccounts.ListWorkspaceServiceAccountsError&gt;</code>, with `result.value` of type <code>[ListWorkspaceServiceAccountsResponse](src/models/list-workspace-service-accounts-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonManagedGrafanaError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Tags

> Source: [Tags](src/resources/tags.ts)

<details>
<summary><code>listTagsForResource(request: Tags.ListTagsForResourceRequest, options?: RequestOptions): ApiPromise&lt;ListTagsForResourceResponse, Tags.ListTagsForResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

The ListTagsForResource operation returns the tags that are associated with the Amazon Managed Service for Grafana resource specified by the resourceArn. Currently, the only resource that can be tagged is a workspace.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.listTagsForResource({ resourceArn: "some example string" });
  // TODO: Handle 'response' of type ListTagsForResourceResponse
} catch (err) {
  // TODO: Handle 'err' of type Tags.ListTagsForResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags.listTagsForResource({ resourceArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListTagsForResourceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The ARN of the resource the list of tags are associated with. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.listTagsForResource(request)`

- **OnSuccess**: <code>[ListTagsForResourceResponse](src/models/list-tags-for-resource-response.ts)</code>
- **OnError**: throws <code>[Tags.ListTagsForResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.listTagsForResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListTagsForResourceResponse, Tags.ListTagsForResourceError&gt;</code>, with `result.value` of type <code>[ListTagsForResourceResponse](src/models/list-tags-for-resource-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonManagedGrafanaError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>tagResource(request: Tags.TagResourceRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Tags.TagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

The TagResource operation associates tags with an Amazon Managed Grafana resource. Currently, the only resource that can be tagged is workspaces. If you specify a new tag key for the resource, this tag is appended to the list of tags associated with the resource. If you specify a tag key that is already associated with the resource, the new tag value that you specify replaces the previous value for that tag.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.tagResource({ resourceArn: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Tags.TagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags.tagResource({ resourceArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The ARN of the resource the tag is associated with. |
| <code>body?</code> | <code>[TagsRequest](src/models/tags-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.tagResource(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Tags.TagResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.tagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Tags.TagResourceError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonManagedGrafanaError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>untagResource(request: Tags.UntagResourceRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Tags.UntagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

The UntagResource operation removes the association of the tag with the Amazon Managed Grafana resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.untagResource({
    resourceArn: "some example string",
    tagKeys: ["some example string"],
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Tags.UntagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags
  .untagResource({ resourceArn: "some example string", tagKeys: ["some example string"] })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The ARN of the resource the tag association is removed from. |
| <code>tagKeys</code> | <code>string[]</code> | The key values of the tag to be removed from the resource. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.untagResource(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Tags.UntagResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.untagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Tags.UntagResourceError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonManagedGrafanaError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Tokens

> Source: [Tokens](src/resources/tokens.ts)

<details>
<summary><code>createWorkspaceServiceAccountToken(request: Tokens.CreateWorkspaceServiceAccountTokenRequest, options?: RequestOptions): ApiPromise&lt;CreateWorkspaceServiceAccountTokenResponse, Tokens.CreateWorkspaceServiceAccountTokenError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a token that can be used to authenticate and authorize Grafana HTTP API operations for the given workspace service account. The service account acts as a user for the API operations, and defines the permissions that are used by the API. When you create the service account token, you will receive a key that is used when calling Grafana APIs. Do not lose this key, as it will not be retrievable again. If you do lose the key, you can delete the token and recreate it to receive a new key. This will disable the initial key. Service accounts are only available for workspaces that are compatible with Grafana version 9 and above.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tokens.createWorkspaceServiceAccountToken({
    serviceAccountId: "some example string",
    workspaceId: "some example string",
  });
  // TODO: Handle 'response' of type CreateWorkspaceServiceAccountTokenResponse
} catch (err) {
  // TODO: Handle 'err' of type Tokens.CreateWorkspaceServiceAccountTokenError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tokens
  .createWorkspaceServiceAccountToken({
    serviceAccountId: "some example string",
    workspaceId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateWorkspaceServiceAccountTokenResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>serviceAccountId</code> | <code>string</code> | The ID of the service account for which to create a token. |
| <code>workspaceId</code> | <code>string</code> | The ID of the workspace the service account resides within. |
| <code>body?</code> | <code>[WorkspacesServiceaccountsTokensRequest](src/models/workspaces-serviceaccounts-tokens-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tokens.createWorkspaceServiceAccountToken(request)`

- **OnSuccess**: <code>[CreateWorkspaceServiceAccountTokenResponse](src/models/create-workspace-service-account-token-response.ts)</code>
- **OnError**: throws <code>[Tokens.CreateWorkspaceServiceAccountTokenError](src/resources/tokens.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tokens.createWorkspaceServiceAccountToken(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateWorkspaceServiceAccountTokenResponse, Tokens.CreateWorkspaceServiceAccountTokenError&gt;</code>, with `result.value` of type <code>[CreateWorkspaceServiceAccountTokenResponse](src/models/create-workspace-service-account-token-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonManagedGrafanaError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteWorkspaceServiceAccountToken(request: Tokens.DeleteWorkspaceServiceAccountTokenRequest, options?: RequestOptions): ApiPromise&lt;DeleteWorkspaceServiceAccountTokenResponse, Tokens.DeleteWorkspaceServiceAccountTokenError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a token for the workspace service account. This will disable the key associated with the token. If any automation is currently using the key, it will no longer be authenticated or authorized to perform actions with the Grafana HTTP APIs. Service accounts are only available for workspaces that are compatible with Grafana version 9 and above.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tokens.deleteWorkspaceServiceAccountToken({
    tokenId: "some example string",
    serviceAccountId: "some example string",
    workspaceId: "some example string",
  });
  // TODO: Handle 'response' of type DeleteWorkspaceServiceAccountTokenResponse
} catch (err) {
  // TODO: Handle 'err' of type Tokens.DeleteWorkspaceServiceAccountTokenError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tokens
  .deleteWorkspaceServiceAccountToken({
    tokenId: "some example string",
    serviceAccountId: "some example string",
    workspaceId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteWorkspaceServiceAccountTokenResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>tokenId</code> | <code>string</code> | The ID of the token to delete. |
| <code>serviceAccountId</code> | <code>string</code> | The ID of the service account from which to delete the token. |
| <code>workspaceId</code> | <code>string</code> | The ID of the workspace from which to delete the token. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tokens.deleteWorkspaceServiceAccountToken(request)`

- **OnSuccess**: <code>[DeleteWorkspaceServiceAccountTokenResponse](src/models/delete-workspace-service-account-token-response.ts)</code>
- **OnError**: throws <code>[Tokens.DeleteWorkspaceServiceAccountTokenError](src/resources/tokens.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tokens.deleteWorkspaceServiceAccountToken(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteWorkspaceServiceAccountTokenResponse, Tokens.DeleteWorkspaceServiceAccountTokenError&gt;</code>, with `result.value` of type <code>[DeleteWorkspaceServiceAccountTokenResponse](src/models/delete-workspace-service-account-token-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonManagedGrafanaError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listWorkspaceServiceAccountTokens(request: Tokens.ListWorkspaceServiceAccountTokensRequest, options?: RequestOptions): ApiPromise&lt;ListWorkspaceServiceAccountTokensResponse, Tokens.ListWorkspaceServiceAccountTokensError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of tokens for a workspace service account. This does not return the key for each token. You cannot access keys after they are created. To create a new key, delete the token and recreate it. Service accounts are only available for workspaces that are compatible with Grafana version 9 and above.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tokens.listWorkspaceServiceAccountTokens({
    serviceAccountId: "some example string",
    workspaceId: "some example string",
  });
  // TODO: Handle 'response' of type ListWorkspaceServiceAccountTokensResponse
} catch (err) {
  // TODO: Handle 'err' of type Tokens.ListWorkspaceServiceAccountTokensError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tokens
  .listWorkspaceServiceAccountTokens({
    serviceAccountId: "some example string",
    workspaceId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListWorkspaceServiceAccountTokensResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>serviceAccountId</code> | <code>string</code> | The ID of the service account for which to return tokens. |
| <code>workspaceId</code> | <code>string</code> | The ID of the workspace for which to return tokens. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of tokens to include in the results. |
| <code>nextToken?</code> | <code>string</code> | The token for the next set of service accounts to return. (You receive this token from a previous ListWorkspaceServiceAccountTokens operation.) |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tokens.listWorkspaceServiceAccountTokens(request)`

- **OnSuccess**: <code>[ListWorkspaceServiceAccountTokensResponse](src/models/list-workspace-service-account-tokens-response.ts)</code>
- **OnError**: throws <code>[Tokens.ListWorkspaceServiceAccountTokensError](src/resources/tokens.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tokens.listWorkspaceServiceAccountTokens(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListWorkspaceServiceAccountTokensResponse, Tokens.ListWorkspaceServiceAccountTokensError&gt;</code>, with `result.value` of type <code>[ListWorkspaceServiceAccountTokensResponse](src/models/list-workspace-service-account-tokens-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonManagedGrafanaError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Versions

> Source: [Versions](src/resources/versions.ts)

<details>
<summary><code>listVersions(request?: Versions.ListVersionsRequest, options?: RequestOptions): ApiPromise&lt;ListVersionsResponse, Versions.ListVersionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists available versions of Grafana. These are available when calling CreateWorkspace. Optionally, include a workspace to list the versions to which it can be upgraded.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.versions.listVersions();
  // TODO: Handle 'response' of type ListVersionsResponse
} catch (err) {
  // TODO: Handle 'err' of type Versions.ListVersionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.versions.listVersions().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListVersionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to include in the response. |
| <code>nextToken?</code> | <code>string</code> | The token to use when requesting the next set of results. You receive this token from a previous ListVersions operation. |
| <code>workspaceId?</code> | <code>string</code> | The ID of the workspace to list the available upgrade versions. If not included, lists all versions of Grafana that are supported for CreateWorkspace. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.versions.listVersions(request)`

- **OnSuccess**: <code>[ListVersionsResponse](src/models/list-versions-response.ts)</code>
- **OnError**: throws <code>[Versions.ListVersionsError](src/resources/versions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.versions.listVersions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListVersionsResponse, Versions.ListVersionsError&gt;</code>, with `result.value` of type <code>[ListVersionsResponse](src/models/list-versions-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonManagedGrafanaError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Workspaces

> Source: [Workspaces](src/resources/workspaces.ts)

<details>
<summary><code>associateLicense(request: Workspaces.AssociateLicenseRequest, options?: RequestOptions): ApiPromise&lt;AssociateLicenseResponse, Workspaces.AssociateLicenseError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Assigns a Grafana Enterprise license to a workspace. To upgrade, you must use ENTERPRISE for the licenseType, and pass in a valid Grafana Labs token for the grafanaToken. Upgrading to Grafana Enterprise incurs additional fees. For more information, see Upgrade a workspace to Grafana Enterprise.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.workspaces.associateLicense({
    workspaceId: "some example string",
    licenseType: "some example string",
  });
  // TODO: Handle 'response' of type AssociateLicenseResponse
} catch (err) {
  // TODO: Handle 'err' of type Workspaces.AssociateLicenseError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.workspaces
  .associateLicense({ workspaceId: "some example string", licenseType: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AssociateLicenseResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workspaceId</code> | <code>string</code> | The ID of the workspace to associate the license with. |
| <code>licenseType</code> | <code>string</code> | The type of license to associate with the workspace. Amazon Managed Grafana workspaces no longer support Grafana Enterprise free trials. |
| <code>grafanaToken?</code> | <code>string</code> | A token from Grafana Labs that ties your Amazon Web Services account with a Grafana Labs account. For more information, see Link your account with Grafana Labs. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.workspaces.associateLicense(request)`

- **OnSuccess**: <code>[AssociateLicenseResponse](src/models/associate-license-response.ts)</code>
- **OnError**: throws <code>[Workspaces.AssociateLicenseError](src/resources/workspaces.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.workspaces.associateLicense(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AssociateLicenseResponse, Workspaces.AssociateLicenseError&gt;</code>, with `result.value` of type <code>[AssociateLicenseResponse](src/models/associate-license-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonManagedGrafanaError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createWorkspace(request?: Workspaces.CreateWorkspaceRequest, options?: RequestOptions): ApiPromise&lt;CreateWorkspaceResponse, Workspaces.CreateWorkspaceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a workspace. In a workspace, you can create Grafana dashboards and visualizations to analyze your metrics, logs, and traces. You don't have to build, package, or deploy any hardware to run the Grafana server. Don't use CreateWorkspace to modify an existing workspace. Instead, use UpdateWorkspace.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.workspaces.createWorkspace();
  // TODO: Handle 'response' of type CreateWorkspaceResponse
} catch (err) {
  // TODO: Handle 'err' of type Workspaces.CreateWorkspaceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.workspaces.createWorkspace().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateWorkspaceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[WorkspacesRequest](src/models/workspaces-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.workspaces.createWorkspace(request)`

- **OnSuccess**: <code>[CreateWorkspaceResponse](src/models/create-workspace-response.ts)</code>
- **OnError**: throws <code>[Workspaces.CreateWorkspaceError](src/resources/workspaces.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.workspaces.createWorkspace(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateWorkspaceResponse, Workspaces.CreateWorkspaceError&gt;</code>, with `result.value` of type <code>[CreateWorkspaceResponse](src/models/create-workspace-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonManagedGrafanaError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createWorkspaceApiKey(request: Workspaces.CreateWorkspaceApiKeyRequest, options?: RequestOptions): ApiPromise&lt;CreateWorkspaceApiKeyResponse, Workspaces.CreateWorkspaceApiKeyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a Grafana API key for the workspace. This key can be used to authenticate requests sent to the workspace's HTTP API. See for available APIs and example requests. In workspaces compatible with Grafana version 9 or above, use workspace service accounts instead of API keys. API keys will be removed in a future release.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.workspaces.createWorkspaceApiKey({ workspaceId: "some example string" });
  // TODO: Handle 'response' of type CreateWorkspaceApiKeyResponse
} catch (err) {
  // TODO: Handle 'err' of type Workspaces.CreateWorkspaceApiKeyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.workspaces
  .createWorkspaceApiKey({ workspaceId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateWorkspaceApiKeyResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workspaceId</code> | <code>string</code> | The ID of the workspace to create an API key. |
| <code>body?</code> | <code>[WorkspacesApikeysRequest](src/models/workspaces-apikeys-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.workspaces.createWorkspaceApiKey(request)`

- **OnSuccess**: <code>[CreateWorkspaceApiKeyResponse](src/models/create-workspace-api-key-response.ts)</code>
- **OnError**: throws <code>[Workspaces.CreateWorkspaceApiKeyError](src/resources/workspaces.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.workspaces.createWorkspaceApiKey(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateWorkspaceApiKeyResponse, Workspaces.CreateWorkspaceApiKeyError&gt;</code>, with `result.value` of type <code>[CreateWorkspaceApiKeyResponse](src/models/create-workspace-api-key-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonManagedGrafanaError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteWorkspace(request: Workspaces.DeleteWorkspaceRequest, options?: RequestOptions): ApiPromise&lt;DeleteWorkspaceResponse, Workspaces.DeleteWorkspaceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes an Amazon Managed Grafana workspace.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.workspaces.deleteWorkspace({ workspaceId: "some example string" });
  // TODO: Handle 'response' of type DeleteWorkspaceResponse
} catch (err) {
  // TODO: Handle 'err' of type Workspaces.DeleteWorkspaceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.workspaces.deleteWorkspace({ workspaceId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteWorkspaceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workspaceId</code> | <code>string</code> | The ID of the workspace to delete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.workspaces.deleteWorkspace(request)`

- **OnSuccess**: <code>[DeleteWorkspaceResponse](src/models/delete-workspace-response.ts)</code>
- **OnError**: throws <code>[Workspaces.DeleteWorkspaceError](src/resources/workspaces.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.workspaces.deleteWorkspace(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteWorkspaceResponse, Workspaces.DeleteWorkspaceError&gt;</code>, with `result.value` of type <code>[DeleteWorkspaceResponse](src/models/delete-workspace-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonManagedGrafanaError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteWorkspaceApiKey(request: Workspaces.DeleteWorkspaceApiKeyRequest, options?: RequestOptions): ApiPromise&lt;DeleteWorkspaceApiKeyResponse, Workspaces.DeleteWorkspaceApiKeyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a Grafana API key for the workspace. In workspaces compatible with Grafana version 9 or above, use workspace service accounts instead of API keys. API keys will be removed in a future release.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.workspaces.deleteWorkspaceApiKey({
    keyName: "some example string",
    workspaceId: "some example string",
  });
  // TODO: Handle 'response' of type DeleteWorkspaceApiKeyResponse
} catch (err) {
  // TODO: Handle 'err' of type Workspaces.DeleteWorkspaceApiKeyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.workspaces
  .deleteWorkspaceApiKey({ keyName: "some example string", workspaceId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteWorkspaceApiKeyResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>keyName</code> | <code>string</code> | The name of the API key to delete. |
| <code>workspaceId</code> | <code>string</code> | The ID of the workspace to delete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.workspaces.deleteWorkspaceApiKey(request)`

- **OnSuccess**: <code>[DeleteWorkspaceApiKeyResponse](src/models/delete-workspace-api-key-response.ts)</code>
- **OnError**: throws <code>[Workspaces.DeleteWorkspaceApiKeyError](src/resources/workspaces.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.workspaces.deleteWorkspaceApiKey(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteWorkspaceApiKeyResponse, Workspaces.DeleteWorkspaceApiKeyError&gt;</code>, with `result.value` of type <code>[DeleteWorkspaceApiKeyResponse](src/models/delete-workspace-api-key-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonManagedGrafanaError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeWorkspace(request: Workspaces.DescribeWorkspaceRequest, options?: RequestOptions): ApiPromise&lt;DescribeWorkspaceResponse, Workspaces.DescribeWorkspaceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Displays information about one Amazon Managed Grafana workspace.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.workspaces.describeWorkspace({ workspaceId: "some example string" });
  // TODO: Handle 'response' of type DescribeWorkspaceResponse
} catch (err) {
  // TODO: Handle 'err' of type Workspaces.DescribeWorkspaceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.workspaces
  .describeWorkspace({ workspaceId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeWorkspaceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workspaceId</code> | <code>string</code> | The ID of the workspace to display information about. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.workspaces.describeWorkspace(request)`

- **OnSuccess**: <code>[DescribeWorkspaceResponse](src/models/describe-workspace-response.ts)</code>
- **OnError**: throws <code>[Workspaces.DescribeWorkspaceError](src/resources/workspaces.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.workspaces.describeWorkspace(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeWorkspaceResponse, Workspaces.DescribeWorkspaceError&gt;</code>, with `result.value` of type <code>[DescribeWorkspaceResponse](src/models/describe-workspace-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonManagedGrafanaError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeWorkspaceAuthentication(request: Workspaces.DescribeWorkspaceAuthenticationRequest, options?: RequestOptions): ApiPromise&lt;DescribeWorkspaceAuthenticationResponse, Workspaces.DescribeWorkspaceAuthenticationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Displays information about the authentication methods used in one Amazon Managed Grafana workspace.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.workspaces.describeWorkspaceAuthentication({
    workspaceId: "some example string",
  });
  // TODO: Handle 'response' of type DescribeWorkspaceAuthenticationResponse
} catch (err) {
  // TODO: Handle 'err' of type Workspaces.DescribeWorkspaceAuthenticationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.workspaces
  .describeWorkspaceAuthentication({ workspaceId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeWorkspaceAuthenticationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workspaceId</code> | <code>string</code> | The ID of the workspace to return authentication information about. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.workspaces.describeWorkspaceAuthentication(request)`

- **OnSuccess**: <code>[DescribeWorkspaceAuthenticationResponse](src/models/describe-workspace-authentication-response.ts)</code>
- **OnError**: throws <code>[Workspaces.DescribeWorkspaceAuthenticationError](src/resources/workspaces.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.workspaces.describeWorkspaceAuthentication(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeWorkspaceAuthenticationResponse, Workspaces.DescribeWorkspaceAuthenticationError&gt;</code>, with `result.value` of type <code>[DescribeWorkspaceAuthenticationResponse](src/models/describe-workspace-authentication-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonManagedGrafanaError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeWorkspaceConfiguration(request: Workspaces.DescribeWorkspaceConfigurationRequest, options?: RequestOptions): ApiPromise&lt;DescribeWorkspaceConfigurationResponse, Workspaces.DescribeWorkspaceConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets the current configuration string for the given workspace.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.workspaces.describeWorkspaceConfiguration({
    workspaceId: "some example string",
  });
  // TODO: Handle 'response' of type DescribeWorkspaceConfigurationResponse
} catch (err) {
  // TODO: Handle 'err' of type Workspaces.DescribeWorkspaceConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.workspaces
  .describeWorkspaceConfiguration({ workspaceId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeWorkspaceConfigurationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workspaceId</code> | <code>string</code> | The ID of the workspace to get configuration information for. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.workspaces.describeWorkspaceConfiguration(request)`

- **OnSuccess**: <code>[DescribeWorkspaceConfigurationResponse](src/models/describe-workspace-configuration-response.ts)</code>
- **OnError**: throws <code>[Workspaces.DescribeWorkspaceConfigurationError](src/resources/workspaces.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.workspaces.describeWorkspaceConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeWorkspaceConfigurationResponse, Workspaces.DescribeWorkspaceConfigurationError&gt;</code>, with `result.value` of type <code>[DescribeWorkspaceConfigurationResponse](src/models/describe-workspace-configuration-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonManagedGrafanaError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>disassociateLicense(request: Workspaces.DisassociateLicenseRequest, options?: RequestOptions): ApiPromise&lt;DisassociateLicenseResponse, Workspaces.DisassociateLicenseError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes the Grafana Enterprise license from a workspace.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.workspaces.disassociateLicense({
    workspaceId: "some example string",
    licenseType: "some example string",
  });
  // TODO: Handle 'response' of type DisassociateLicenseResponse
} catch (err) {
  // TODO: Handle 'err' of type Workspaces.DisassociateLicenseError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.workspaces
  .disassociateLicense({ workspaceId: "some example string", licenseType: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DisassociateLicenseResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workspaceId</code> | <code>string</code> | The ID of the workspace to remove the Grafana Enterprise license from. |
| <code>licenseType</code> | <code>string</code> | The type of license to remove from the workspace. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.workspaces.disassociateLicense(request)`

- **OnSuccess**: <code>[DisassociateLicenseResponse](src/models/disassociate-license-response.ts)</code>
- **OnError**: throws <code>[Workspaces.DisassociateLicenseError](src/resources/workspaces.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.workspaces.disassociateLicense(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DisassociateLicenseResponse, Workspaces.DisassociateLicenseError&gt;</code>, with `result.value` of type <code>[DisassociateLicenseResponse](src/models/disassociate-license-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonManagedGrafanaError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listPermissions(request: Workspaces.ListPermissionsRequest, options?: RequestOptions): ApiPromise&lt;ListPermissionsResponse, Workspaces.ListPermissionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the users and groups who have the Grafana Admin and Editor roles in this workspace. If you use this operation without specifying userId or groupId, the operation returns the roles of all users and groups. If you specify a userId or a groupId, only the roles for that user or group are returned. If you do this, you can specify only one userId or one groupId.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.workspaces.listPermissions({ workspaceId: "some example string" });
  // TODO: Handle 'response' of type ListPermissionsResponse
} catch (err) {
  // TODO: Handle 'err' of type Workspaces.ListPermissionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.workspaces.listPermissions({ workspaceId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListPermissionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workspaceId</code> | <code>string</code> | The ID of the workspace to list permissions for. This parameter is required. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to include in the response. |
| <code>nextToken?</code> | <code>string</code> | The token to use when requesting the next set of results. You received this token from a previous ListPermissions operation. |
| <code>userType?</code> | <code>string</code> | (Optional) If you specify SSO_USER, then only the permissions of IAM Identity Center users are returned. If you specify SSO_GROUP, only the permissions of IAM Identity Center groups are returned. |
| <code>userId?</code> | <code>string</code> | (Optional) Limits the results to only the user that matches this ID. |
| <code>groupId?</code> | <code>string</code> | (Optional) Limits the results to only the group that matches this ID. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.workspaces.listPermissions(request)`

- **OnSuccess**: <code>[ListPermissionsResponse](src/models/list-permissions-response.ts)</code>
- **OnError**: throws <code>[Workspaces.ListPermissionsError](src/resources/workspaces.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.workspaces.listPermissions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListPermissionsResponse, Workspaces.ListPermissionsError&gt;</code>, with `result.value` of type <code>[ListPermissionsResponse](src/models/list-permissions-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonManagedGrafanaError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listWorkspaces(request?: Workspaces.ListWorkspacesRequest, options?: RequestOptions): ApiPromise&lt;ListWorkspacesResponse, Workspaces.ListWorkspacesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of Amazon Managed Grafana workspaces in the account, with some information about each workspace. For more complete information about one workspace, use DescribeWorkspace.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.workspaces.listWorkspaces();
  // TODO: Handle 'response' of type ListWorkspacesResponse
} catch (err) {
  // TODO: Handle 'err' of type Workspaces.ListWorkspacesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.workspaces.listWorkspaces().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListWorkspacesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>maxResults?</code> | <code>number</code> | The maximum number of workspaces to include in the results. |
| <code>nextToken?</code> | <code>string</code> | The token for the next set of workspaces to return. (You receive this token from a previous ListWorkspaces operation.) |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.workspaces.listWorkspaces(request)`

- **OnSuccess**: <code>[ListWorkspacesResponse](src/models/list-workspaces-response.ts)</code>
- **OnError**: throws <code>[Workspaces.ListWorkspacesError](src/resources/workspaces.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.workspaces.listWorkspaces(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListWorkspacesResponse, Workspaces.ListWorkspacesError&gt;</code>, with `result.value` of type <code>[ListWorkspacesResponse](src/models/list-workspaces-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonManagedGrafanaError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updatePermissions(request: Workspaces.UpdatePermissionsRequest, options?: RequestOptions): ApiPromise&lt;UpdatePermissionsResponse, Workspaces.UpdatePermissionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates which users in a workspace have the Grafana Admin or Editor roles.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.workspaces.updatePermissions({ workspaceId: "some example string" });
  // TODO: Handle 'response' of type UpdatePermissionsResponse
} catch (err) {
  // TODO: Handle 'err' of type Workspaces.UpdatePermissionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.workspaces
  .updatePermissions({ workspaceId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdatePermissionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workspaceId</code> | <code>string</code> | The ID of the workspace to update. |
| <code>body?</code> | <code>[WorkspacesPermissionsRequest](src/models/workspaces-permissions-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.workspaces.updatePermissions(request)`

- **OnSuccess**: <code>[UpdatePermissionsResponse](src/models/update-permissions-response.ts)</code>
- **OnError**: throws <code>[Workspaces.UpdatePermissionsError](src/resources/workspaces.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.workspaces.updatePermissions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdatePermissionsResponse, Workspaces.UpdatePermissionsError&gt;</code>, with `result.value` of type <code>[UpdatePermissionsResponse](src/models/update-permissions-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonManagedGrafanaError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateWorkspace(request: Workspaces.UpdateWorkspaceRequest, options?: RequestOptions): ApiPromise&lt;UpdateWorkspaceResponse, Workspaces.UpdateWorkspaceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Modifies an existing Amazon Managed Grafana workspace. If you use this operation and omit any optional parameters, the existing values of those parameters are not changed. To modify the user authentication methods that the workspace uses, such as SAML or IAM Identity Center, use UpdateWorkspaceAuthentication. To modify which users in the workspace have the Admin and Editor Grafana roles, use UpdatePermissions.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.workspaces.updateWorkspace({ workspaceId: "some example string" });
  // TODO: Handle 'response' of type UpdateWorkspaceResponse
} catch (err) {
  // TODO: Handle 'err' of type Workspaces.UpdateWorkspaceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.workspaces.updateWorkspace({ workspaceId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateWorkspaceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workspaceId</code> | <code>string</code> | The ID of the workspace to update. |
| <code>body?</code> | <code>[WorkspacesRequestUpdateWorkspace](src/models/workspaces-request-update-workspace.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.workspaces.updateWorkspace(request)`

- **OnSuccess**: <code>[UpdateWorkspaceResponse](src/models/update-workspace-response.ts)</code>
- **OnError**: throws <code>[Workspaces.UpdateWorkspaceError](src/resources/workspaces.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.workspaces.updateWorkspace(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateWorkspaceResponse, Workspaces.UpdateWorkspaceError&gt;</code>, with `result.value` of type <code>[UpdateWorkspaceResponse](src/models/update-workspace-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonManagedGrafanaError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateWorkspaceAuthentication(request: Workspaces.UpdateWorkspaceAuthenticationRequest, options?: RequestOptions): ApiPromise&lt;UpdateWorkspaceAuthenticationResponse, Workspaces.UpdateWorkspaceAuthenticationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Use this operation to define the identity provider (IdP) that this workspace authenticates users from, using SAML. You can also map SAML assertion attributes to workspace user information and define which groups in the assertion attribute are to have the Admin and Editor roles in the workspace. Changes to the authentication method for a workspace may take a few minutes to take effect.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.workspaces.updateWorkspaceAuthentication({
    workspaceId: "some example string",
  });
  // TODO: Handle 'response' of type UpdateWorkspaceAuthenticationResponse
} catch (err) {
  // TODO: Handle 'err' of type Workspaces.UpdateWorkspaceAuthenticationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.workspaces
  .updateWorkspaceAuthentication({ workspaceId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateWorkspaceAuthenticationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workspaceId</code> | <code>string</code> | The ID of the workspace to update the authentication for. |
| <code>body?</code> | <code>[WorkspacesAuthenticationRequest](src/models/workspaces-authentication-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.workspaces.updateWorkspaceAuthentication(request)`

- **OnSuccess**: <code>[UpdateWorkspaceAuthenticationResponse](src/models/update-workspace-authentication-response.ts)</code>
- **OnError**: throws <code>[Workspaces.UpdateWorkspaceAuthenticationError](src/resources/workspaces.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.workspaces.updateWorkspaceAuthentication(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateWorkspaceAuthenticationResponse, Workspaces.UpdateWorkspaceAuthenticationError&gt;</code>, with `result.value` of type <code>[UpdateWorkspaceAuthenticationResponse](src/models/update-workspace-authentication-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonManagedGrafanaError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateWorkspaceConfiguration(request: Workspaces.UpdateWorkspaceConfigurationRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Workspaces.UpdateWorkspaceConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the configuration string for the given workspace

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.workspaces.updateWorkspaceConfiguration({
    workspaceId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Workspaces.UpdateWorkspaceConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.workspaces
  .updateWorkspaceConfiguration({ workspaceId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workspaceId</code> | <code>string</code> | The ID of the workspace to update. |
| <code>body?</code> | <code>[WorkspacesConfigurationRequest](src/models/workspaces-configuration-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.workspaces.updateWorkspaceConfiguration(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Workspaces.UpdateWorkspaceConfigurationError](src/resources/workspaces.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.workspaces.updateWorkspaceConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Workspaces.UpdateWorkspaceConfigurationError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonManagedGrafanaError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

