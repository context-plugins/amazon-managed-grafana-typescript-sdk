import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { userSchema, type User } from "./user.js";

export type PermissionEntry = {
  user: User;
  /** Specifies whether the user or group has the Admin, Editor, or Viewer role. */
  role: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const permissionEntrySchema: Schema<PermissionEntry> = s.object<PermissionEntry>(
  {
    user: userSchema,
    role: s.string(),
  },
  { additionalProperties: s.json() },
);
