import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { userSchema, type User } from "./user.js";

export type UpdateInstruction = {
  /** Specifies whether this update is to add or revoke role permissions. */
  action: string;
  /** The role to add or revoke for the user or the group specified in users. */
  role: string;
  /** A structure that specifies the user or group to add or revoke the role for. */
  users: User[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateInstructionSchema: Schema<UpdateInstruction> = s.object<UpdateInstruction>(
  {
    action: s.string(),
    role: s.string(),
    users: s.array(s.lazy(() => userSchema)),
  },
  { additionalProperties: s.json() },
);
