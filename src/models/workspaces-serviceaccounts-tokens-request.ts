import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type WorkspacesServiceaccountsTokensRequest = {
  /** A name for the token to create. */
  name: string;
  /**
   * Sets how long the token will be valid, in seconds. You can set the time up to 30 days in the
   * future.
   */
  secondsToLive: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workspacesServiceaccountsTokensRequestSchema: Schema<WorkspacesServiceaccountsTokensRequest> =
  s.object<WorkspacesServiceaccountsTokensRequest>(
    {
      name: s.string(),
      secondsToLive: s.int(),
    },
    { additionalProperties: s.json() },
  );
