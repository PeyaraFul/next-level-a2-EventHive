import { NextFunction, Request, Response } from "express";

export const auth = () => {
 return async (req: Request, res: Response, next: NextFunction) =>{
try {
    const token = req.headers.authorization;
    if(!token) throw new Error("Unauthorized");
    

    // console.log("token", token) ;
} catch (error:any) {
    res.status(401).json({
        success: false,
        message: error?.message
    })
    
}
next();
}
}