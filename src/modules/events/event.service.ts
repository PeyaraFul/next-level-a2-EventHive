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

      

        if(result.rowCount===0){
            throw new Error ("not found event")
        }
        return result ;
}

const updateEvent = async(payload:JwtPayload, id:string) =>{
    console.log(payload)
    // "title": "TypeScript Advanced Architecture",
    //         "description": "Deep dive into enterprise TS patterns and modular design.",
    //         "category": "tech",
    //         "date": "2026-12-10T04:00:00.000Z",
    //         "location": "Dhaka Tech Hub",
    //         "total_seats": 50,
    //         "available_seats": null,
    //         "price": "1500.00",
    const {title, description, category, location, price} = payload

    const result = await pool.query(
    `
        UPDATE events
        SET
        title = COALESCE($1, title),
        description = COALESCE($2, description),
        category = COALESCE($3, category),
        location = COALESCE($4, location),
        price = COALESCE($5, price),
        updated_at = NOW()
         WHERE id=$6 RETURNING *
        `,
    [title ?? null, description ?? null, category ?? null, location ?? null, price?? null, id],
  );
        return result ;
}


const deleteEvent = async(id: string) =>{
    const result = await pool.query(`
        DELETE FROM events WHERE id=$1 RETURNING *
        `, [id])
    return result ;
}

export const eventService = {
    createEvent,
    getAllevent,
    getSingleEvent,
    updateEvent,
    deleteEvent
}