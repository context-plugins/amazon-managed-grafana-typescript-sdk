import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { updateErrorSchema, type UpdateError } from "./update-error.js";

export type UpdatePermissionsResponse = {
  /** An array of structures that contain the errors from the operation, if any. */
  errors: UpdateError[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updatePermissionsResponseSchema: Schema<UpdatePermissionsResponse> =
  s.object<UpdatePermissionsResponse>(
    {
      errors: s.array(s.lazy(() => updateErrorSchema)),
    },
    { additionalProperties: s.json() },
  );
