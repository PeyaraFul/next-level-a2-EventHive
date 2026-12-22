import { Request, Response } from "express";
import { bookingService } from "./booking.service";
import { JwtPayload } from 'jsonwebtoken';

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
        // const result = await bookingService.getUserBookings(userId as string);
        res.status(200).json({
            success: true,
            message: "User bookings retrieved successfully",
            // data: result.rows,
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
};