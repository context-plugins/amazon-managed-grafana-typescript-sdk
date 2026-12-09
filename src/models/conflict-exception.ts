import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ConflictException = {
  /** A description of the error. */
  message: string;
  /** The ID of the resource that is associated with the error. */
  resourceId: string;
  /** The type of the resource that is associated with the error. */
  resourceType: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const conflictExceptionSchema: Schema<ConflictException> = s.object<ConflictException>(
  {
    message: s.string(),
    resourceId: s.string(),
    resourceType: s.string(),
  },
  { additionalProperties: s.json() },
);
