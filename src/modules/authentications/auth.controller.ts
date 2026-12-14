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

export const signUpController = { 
    signUP 
} ;