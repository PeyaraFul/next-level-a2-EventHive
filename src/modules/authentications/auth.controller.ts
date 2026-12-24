import { NextFunction, Request, Response } from "express";
import { authService } from "./auth.service";

const signUP = async (req: Request, res: Response, Next: NextFunction) => {
    try {
        const result = await authService.createUserIntoDB(req.body);
        // console.log("req.body", authService.createUserIntoDB.rows[0]);
        res.status(201).json({
            success: true,
            message: "User registered successfully",
            data: result.rows[0]
        });
    } catch (error: any) {
    Next(error)
  }
};

const login = async (req: Request, res: Response, Next: NextFunction) => {
    try {
        const result = await authService.loginUserIntoDB(req.body);
        // console.log("req.body", result);
        res.status(200).json({
            success: true,
            message: "Login successful",
            data: result
        });
    } catch (error: any) {
    Next(error)
  }
};

export const authController = {
    signUP,
    login
};