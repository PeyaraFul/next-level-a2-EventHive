import { Router } from "express";
import { eventController } from "./event.controller";
import { auth } from "../../middleware/auth";

const router = Router()

router.post("/", auth(), eventController.createEvent) ;

export const eventRouter = router ;