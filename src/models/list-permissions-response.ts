import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { permissionEntrySchema, type PermissionEntry } from "./permission-entry.js";

export type ListPermissionsResponse = {
  /**
   * The token to use in a subsequent ListPermissions operation to return the next set of results.
   */
  nextToken?: string;
  /** The permissions returned by the operation. */
  permissions: PermissionEntry[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listPermissionsResponseSchema: Schema<ListPermissionsResponse> =
  s.object<ListPermissionsResponse>(
    {
      nextToken: s.optional(s.string()),
      permissions: s.array(s.lazy(() => permissionEntrySchema)),
    },
    { additionalProperties: s.json() },
  );
