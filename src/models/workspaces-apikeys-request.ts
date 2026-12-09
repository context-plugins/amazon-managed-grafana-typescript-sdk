import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type WorkspacesApikeysRequest = {
  /** Specifies the name of the key. Keynames must be unique to the workspace. */
  keyName: string;
  /** Specifies the permission level of the key. Valid values: ADMIN|EDITOR|VIEWER */
  keyRole: string;
  /** Specifies the time in seconds until the key expires. Keys can be valid for up to 30 days. */
  secondsToLive: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workspacesApikeysRequestSchema: Schema<WorkspacesApikeysRequest> =
  s.object<WorkspacesApikeysRequest>(
    {
      keyName: s.string(),
      keyRole: s.string(),
      secondsToLive: s.int(),
    },
    { additionalProperties: s.json() },
  );
