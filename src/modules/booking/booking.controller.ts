import { Request, Response } from "express";
import { bookingService } from "./booking.service";

const createBooking = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.id;
    
    // console.log("req user info", req.user);
    const result = await bookingService.createBooking(req.body, userId as string);
   
    res.status(201).json({
      success: true,
      message: "Booking created successfully",
      data: result.rows[0],
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error?.message,
    });
  }
};


const getUserBookings = async (req: Request, res: Response) => {
    try {
        const userId = req.user?.id;

        // console.log("userId", userId);
        const result = await bookingService.getUserBookings(userId as string);
        res.status(200).json({
            success: true,
            message: "User bookings retrieved successfully",
            data: result,
        });
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: error?.message,
        });
    }
};

const deleteBooking = async (req: Request, res: Response) => {
    try {
        const bookingId = req.params.id;
        const userId = req.user?.id;
        console.log("bookingId", bookingId);
        console.log("userId", userId);
        const bookingExists = await bookingService.getUserBookings(userId as string);
        // console.log("bookingExists", bookingExists);
        const result = await bookingService.deleteBooking(bookingId as string, userId as string);
        res.status(200).json({
            success: true,
            message: "Booking deleted successfully",
            data: result.rows[0],
        });
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: error?.message,
        });
    }
};
export const bookingController = {
    createBooking,
    getUserBookings,
    deleteBooking,
};