import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { updateInstructionSchema, type UpdateInstruction } from "./update-instruction.js";

export type WorkspacesPermissionsRequest = {
  /** An array of structures that contain the permission updates to make. */
  updateInstructionBatch: UpdateInstruction[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workspacesPermissionsRequestSchema: Schema<WorkspacesPermissionsRequest> =
  s.object<WorkspacesPermissionsRequest>(
    {
      updateInstructionBatch: s.array(s.lazy(() => updateInstructionSchema)),
    },
    { additionalProperties: s.json() },
  );
