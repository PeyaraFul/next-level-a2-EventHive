import { Request, Response } from "express";
import { eventService } from "./event.service";

const  createEvent = async (req: Request, res: Response) => {
    try {
        // console.log("req.body", req.body) ;
        console.log("req.params", req.params) ;
        const result =await eventService.createEvent(req.body); 
        // console.log("req.body", result) ;
        res.status(201).json({
            success: true,
            message: "Event created successfully",
            data: result.rows[0] 
        })
    } catch (error: any) {
        console.error("Error creating event:", error);
        res.status(500).json({
            success: false,
            message: error?.message
        })
    }
}

export const eventController = { 
    createEvent 
} ;