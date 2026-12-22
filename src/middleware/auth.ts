import { NextFunction, Request, Response } from "express";
import jwt, { JwtPayload } from 'jsonwebtoken';
import { pool } from "../db";
import config from "../config";



export const auth = (...roles: any) => {
 return async (req: Request, res: Response, next: NextFunction) =>{
     

    // check if the token exist
    // verify token
    // check if the users exist
    // if the user is active
try {
    const authHeaders = req.headers.authorization;
    // console.log(req.headers.authorization)
    if(!authHeaders){
   return res.status(401).json({
    success: false,
    masseage: "unauthorized"
   })
    } 
    let token: string = '';
    if(authHeaders?.startsWith("Bearer ")){
        token = authHeaders.split(' ')[1]
    } else {
        token = authHeaders ;
    } 
    
     const decode = jwt.verify(
        token as string,
        `${config.JWT_SECRET}`,
      ) as JwtPayload;

    // console.log(decode.role);
    // console.log(decode);

    const existUser = await pool.query(
        `
        SELECT * FROM users WHERE email=$1
        `, [decode.email]
    )
    // console.log(existUser)
    if(existUser.rowCount === 0){
        throw new Error ("Invalid Creadintial")
    }
    
    
    req.user  = decode ;
    if(roles.length && !roles.includes(existUser.rows[0].role) ){
        return res.status(401).json({
         success: false,
         message: "Unauthorised!",
         
        });
    }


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
