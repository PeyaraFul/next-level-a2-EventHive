import { Request, Response } from "express";
import { authService } from "./auth.service";

const signUP = async( req: Request, res: Response) => {
    const result = await authService.createUserIntoDB(req.body);
    console.log("req.body", result) ;
    res.send(200).json({
        success: true,
        message: "User signup successfully",
        data: {}
    })

}

const login = async( req: Request, res: Response) => {
    try {
        const result = await authService.loginUserIntoDB(req.body);
    console.log("req.body", result) ;
    res.status(200).json({
        success: true,
        message: "User login successfully",
        data: authService.loginUserIntoDB
    })
    } catch (error) {
        res.status(400).json({
            success: false,
            message: "Failed to login user",
            data: null
        })
    }
}

export const authController = { 
    signUP,
    login 
} ;