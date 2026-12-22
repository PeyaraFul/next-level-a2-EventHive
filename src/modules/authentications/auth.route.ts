import { Request, Response, Router } from "express";
import { authController } from "./auth.controller";
import { auth } from "../../middleware/auth";
// import { signUpController } from "./auth.controller";


const router= Router() ;
router.post("/signup", authController.signUP) ;
router.post("/login",  authController.login) ;

export const authRouter = router ;