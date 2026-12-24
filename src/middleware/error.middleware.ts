import { Request, Response, NextFunction } from "express";
import AppError from "../errors/App.Error";


const errorMiddleware = (
    err: Error,
    req: Request,
    res: Response,
    next: NextFunction
) => {
    console.log("Error received:", err);
    console.log("Is AppError:", err instanceof AppError);

    let statusCode = 400;
    let message = "Internal Server Error";

    if (err instanceof AppError) {
        statusCode = err.statusCode;
        message = err.message;
    }
    console.log(err)
    console.log(message)

    return res.status(statusCode).json({
        success: false,
        message,
        statusCode
    });
};

export default errorMiddleware;