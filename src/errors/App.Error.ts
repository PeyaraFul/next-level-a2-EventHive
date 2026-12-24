class AppError extends Error {
    statusCode: number;

    constructor(statusCode: number, message: string) {
        super(message);

        Object.setPrototypeOf(this, AppError.prototype);

        this.statusCode = statusCode;
        this.name = "AppError";
    }
}

export default AppError;