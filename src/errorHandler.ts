import { NextFunction, Request, Response } from "express";
import { ErrorCodes, HttpException } from "./exceptions/root.js";
import { UnprocessableEntity } from "./exceptions/validation.js";
import { InternalException } from "./exceptions/internalException.js";
import { ZodError } from "zod";

export const errorHandler = (method: Function) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      await method(req, res, next);
    } catch (err) {
      let exception: HttpException;

      if (err instanceof HttpException) {
        exception = err;
      } else if (err instanceof ZodError) {
        const fieldErrors: Record<string, string> = {};

        err.issues.forEach((issue) => {
          const field = issue.path[0] as string;
          fieldErrors[field] = issue.message;
        });

        exception = new UnprocessableEntity(
          "Validation failed",
          fieldErrors,
          ErrorCodes.UNPROCESSABLE_ENTITY
        );
      } else {
        exception = new InternalException(
          "Something went wrong...",
          err,
          ErrorCodes.INTERNAL_EXCEPTION
        );
      }

      next(exception);
    }
  };
};
