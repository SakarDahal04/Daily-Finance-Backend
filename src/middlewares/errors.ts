import { NextFunction, Request, Response } from "express";
import { ErrorCodes, HttpException } from "../exceptions/root.js";


export const errorMiddleware = (
    error: HttpException,
    req: Request,
    res: Response,
    next: NextFunction
) => {
    if(error instanceof HttpException) {
        return res.status(error.statusCode).json({
            message: error.message,
            errorCode: error.errorCode,
            errors: error.errors
        })
    }

    res.status(500).json({
        message: "Internal Server Error",
        errorCode: ErrorCodes.INTERNAL_EXCEPTION,
    })
}