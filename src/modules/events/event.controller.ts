import { NextFunction, Request, Response } from "express";
import { eventService } from "./event.service";
import { join } from "node:path";

const  createEvent = async (req: Request, res: Response, Next:NextFunction) => {
    try {
        // console.log("req.body", req.body) ;
    const userId = req.user?.id;
        const result =await eventService.createEvent(req.body, userId as string) ; 
        // console.log("req.body", result) ;
        res.status(201).json({
            success: true,
            message: "Event created successfully",
            data: result.rows[0] 
        })
    } catch (error: any) {
       Next(error)
    }
}

const getAllEvent = async (req:Request, res:Response, Next: NextFunction) =>{
    try {
        
        const result = await eventService.getAllevent()
        res.status(200).json({
            success: true,
            message: "Events retrieved successfully",
            data: result.rows
        })
        
    } catch (error: any) {
       Next(error)
    }
}

const getSingleEvent = async(req:Request, res: Response, Next: NextFunction) =>{
    try {
        const result = await eventService.getSingleEvent(req.params)
      res.status(200).json({
            success: true,
            message: "Event retrieved successfully",
            data: result.rows
        })
    } catch (error: any) {
       Next(error)
    }
}

const updateEvent = async(req:Request, res: Response, Next: NextFunction) =>{
    try {

        const eventId = req.params.id ;
        // console.log(eventId)
        const result = await eventService.updateEvent(req.body, eventId as string)
      res.status(200).json({
            success: true,
            message: "Event update successfully",
            data: result.rows
        })
    } catch (error: any) {
       Next(error)
    }
}

const deleteEvent = async(req:Request, res: Response) =>{
    try {

        const eventId = req.params.id ;
        // console.log(req.body)
     await eventService.deleteEvent(eventId as string)
      res.status(200).json({
            success: true,
            message: "Event deleted successfully",
            data: null 
        })
    } catch (error: any) {
      res.status(500).json({
            success: false,
            message: error?.message
        })
    }
}

export const eventController = { 
    createEvent,
    getAllEvent,
    getSingleEvent,
    updateEvent,
    deleteEvent
} ;