import { Request, Response, NextFunction } from "express";
import { ZodType } from "zod";

export const validate = (schema: ZodType) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      const fieldErrors: Record<string, string> = {};

      for (const issue of result.error.issues) {
        const path = issue.path.join(".") || "body";
        if (!(path in fieldErrors)) {
          fieldErrors[path] = issue.message;
        }
      }

      return res.status(400).json({
        success: false,
        code: "VALIDATION_ERROR",
        message: "Improper request schema",
        fieldErrors,
      });
    }

    req.body = result.data;
    next();
  };
};
