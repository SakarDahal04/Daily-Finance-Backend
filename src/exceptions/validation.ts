import { HttpException } from "./root.js";

export class UnprocessableEntity extends HttpException {
    constructor(message: string, errors: Record<string, string>, errorCode: number) {
        super(message, errorCode, 422, errors);
    }
}