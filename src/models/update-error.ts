import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { updateInstructionSchema, type UpdateInstruction } from "./update-instruction.js";

export type UpdateError = {
  /** The error code. */
  code: number;
  /** The message for this error. */
  message: string;
  causedBy: UpdateInstruction;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateErrorSchema: Schema<UpdateError> = s.object<UpdateError>(
  {
    code: s.int(),
    message: s.string(),
    causedBy: updateInstructionSchema,
  },
  { additionalProperties: s.json() },
);
