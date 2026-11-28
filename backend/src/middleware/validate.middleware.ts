import { Request, Response, NextFunction } from "express";
import { ZodSchema } from "zod";
import { ValidationError } from "../utils/AppError";

type ValidationTarget = "body" | "query" | "params";

/**
 * Validates and replaces req[target] with the parsed (and
 * type-coerced) data on success, or forwards a ValidationError
 * with field-level details on failure.
 */
export function validate(schema: ZodSchema, target: ValidationTarget = "body") {
  return (req: Request, _res: Response, next: NextFunction): void => {
    const result = schema.safeParse(req[target]);
    if (!result.success) {
      const details = result.error.flatten().fieldErrors;
      return next(new ValidationError("Validation failed", details));
    }
    req[target] = result.data;
    next();
  };
}
