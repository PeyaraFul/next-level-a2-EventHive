import { Request, Response } from "express";
import { pool } from "../../db";

const createEvent = async (payload: any) => {
const {id, title, description, category, date, location, total_seats, organizer_id, price} = payload;
const result = await pool.query(`
    INSERT INTO events (title, description, category, date, location, organizer_id, total_seats, price) VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *
    `,[ title, description, category, date, location, organizer_id, total_seats, price])
return result;
}

export const eventService = {
    createEvent
}