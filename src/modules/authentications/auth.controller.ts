import { Request, Response } from "express";
import { authService } from "./auth.service";

const signUP = async (req: Request, res: Response) => {
    try {
        const result = await authService.createUserIntoDB(req.body);
        // console.log("req.body", authService.createUserIntoDB.rows[0]);
        res.status(201).json({
            success: true,
            message: "User registered successfully",
            data: result.rows[0]
        });
    } catch (error: any) {
        res.status(400).json({
            success: false,
            message: error?.message ,
            data: null
        });
    }
};

const login = async (req: Request, res: Response) => {
    try {
        const result = await authService.loginUserIntoDB(req.body);
        // console.log("req.body", result);
        res.status(200).json({
            success: true,
            message: "User login successfully",
            data: result
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: "Failed to login user",
            data: null
        });
    }
};

export const authController = {
    signUP,
    login
};