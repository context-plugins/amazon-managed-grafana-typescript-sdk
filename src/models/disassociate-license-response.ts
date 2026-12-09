import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { workspaceDescriptionSchema, type WorkspaceDescription } from "./workspace-description.js";

export type DisassociateLicenseResponse = {
  workspace: WorkspaceDescription;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const disassociateLicenseResponseSchema: Schema<DisassociateLicenseResponse> =
  s.object<DisassociateLicenseResponse>(
    {
      workspace: workspaceDescriptionSchema,
    },
    { additionalProperties: s.json() },
  );
