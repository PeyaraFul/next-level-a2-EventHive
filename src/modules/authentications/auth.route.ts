import { Request, Response, Router } from "express";
import { signUpController } from "./auth.controller";


const router= Router() ;
router.post("/signup",  signUpController.signUP) ;

export const authRouter = router ;