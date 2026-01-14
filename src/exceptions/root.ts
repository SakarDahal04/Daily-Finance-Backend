export class HttpException extends Error {
    errorCode: ErrorCodes;
    statusCode: number;
    errors?: unknown;

    constructor(message: string, errorCode: ErrorCodes, statusCode: number, errors?: unknown) {
        super(message);
        this.errorCode = errorCode;
        this.statusCode = statusCode;
        this.errors = errors

        Error.captureStackTrace(this, this.constructor);
    }
}

export enum ErrorCodes {
    USER_NOT_FOUND = 1001,
    USER_ALREADY_EXISTS = 1002,
    INCORRECT_PASSWORD = 1003,
    ADDRESS_NOT_FOUND = 1004,
    ADDRESS_DOESNOT_BELONG = 1005,
    UNPROCESSABLE_ENTITY = 20001,
    INTERNAL_EXCEPTION = 3001,
    UNAUTHORIZED = 4001,
    PRODUCT_NOT_FOUND = 404,
    MISSING_CREDENTIALS = 4001,
    ORDER_NOT_FOUND = 5001,
    REFRESH_TOKEN_DOESNOT_EXIST = 4002,
    BAD_REQUEST_EXCEPTION = 4000,
    NO_VALID_DATA_AVAILABLE = 4003,
}