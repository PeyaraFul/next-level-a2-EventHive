import { Request, Response } from "express";
import { pool } from "../../db";
import { JwtPayload } from 'jsonwebtoken';

const createEvent = async (payload: any) => {
const {id, title, description, category, date, location, total_seats, organizer_id, price} = payload;
const result = await pool.query(`
    INSERT INTO events (title, description, category, date, location, organizer_id, total_seats, price) VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *
    `,[ title, description, category, date, location, organizer_id, total_seats, price])
return result;
}

const getAllevent = async () => {
    const result = await pool.query(`
        SELECT * FROM   events 
        `)
        // console.log(result) ;
    return result ;
    
}

const getSingleEvent = async(payload:JwtPayload) =>{
    // console.log(payload.id)
    const result = await pool.query(`
        SELECT *  FROM  events WHERE id=$1`, [payload.id])
        return result ;
}

export const eventService = {
    createEvent,
    getAllevent,
    getSingleEvent
}