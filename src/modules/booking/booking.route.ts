import { Router } from "express";
import { bookingController } from "./booking.controller";
import { auth } from "../../middleware/auth";

const router = Router()

router.post("/",  auth("organizer", "attendee"), bookingController.createBooking) ;
router.get("/", auth("organizer", "attendee"), bookingController.getUserBookings) ;
// router.get("/:id", bookingController.getSingleBooking) ;
// router.patch("/:id", bookingController.updateBooking) ;
router.delete("/:id/cancel", auth("organizer", "attendee"), bookingController.deleteBooking) ;

export const bookingRouter = router ;