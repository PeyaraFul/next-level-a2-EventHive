import { Router } from "express";
import { eventController } from "./event.controller";
import { auth } from "../../middleware/auth";

const router = Router()

router.post("/", auth("organizer"), eventController.createEvent) ;
router.get("/", eventController.getAllEvent) ;
router.get("/:id", eventController.getSingleEvent) ;
router.patch("/:id", eventController.updateEvent) ;

export const eventRouter = router ;