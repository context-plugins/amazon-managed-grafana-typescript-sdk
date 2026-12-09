import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ServiceQuotaExceededException = {
  /** A description of the error. */
  message: string;
  /** The ID of the resource that is associated with the error. */
  resourceId: string;
  /** The type of the resource that is associated with the error. */
  resourceType: string;
  /** The value of a parameter in the request caused an error. */
  serviceCode: string;
  /** The ID of the service quota that was exceeded. */
  quotaCode: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serviceQuotaExceededExceptionSchema: Schema<ServiceQuotaExceededException> =
  s.object<ServiceQuotaExceededException>(
    {
      message: s.string(),
      resourceId: s.string(),
      resourceType: s.string(),
      serviceCode: s.string(),
      quotaCode: s.string(),
    },
    { additionalProperties: s.json() },
  );
