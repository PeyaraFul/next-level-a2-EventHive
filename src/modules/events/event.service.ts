import { pool } from "../../db";
import { JwtPayload } from "jsonwebtoken";
import AppError from "../../errors/App.Error";

const createEvent = async (payload: any, userId: string) => {
  const { title, description, category, date, location, total_seats, price } =
    payload;
  const result = await pool.query(
    `
    INSERT INTO events (title, description, category, date, location, organizer_id, total_seats, available_seats, price) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9) RETURNING *
    `,
    [
      title,
      description,
      category,
      date,
      location,
      userId,
      total_seats,
      total_seats,
      price,
    ],
  );
  return result;
};

const getAllevent = async () => {
  const result = await pool.query(`
        SELECT * FROM   events 
         ORDER BY created_at DESC 
        `);
  // console.log(result) ;
  return result;
};

const getSingleEvent = async (payload: JwtPayload) => {
  // console.log(payload.id)
  const result = await pool.query(
    `
    SELECT 
      events.id,
      events.title,
      events.description,
      events.category,
      events.location,
      events.total_seats,
      events.available_seats,
      events.price,
      events.organizer_id,
      json_build_object(
        'id', users.id,
        'name', users.name,
        'email', users.email
      ) AS organizer,
      events.created_at,
      events.updated_at

    FROM events
    JOIN users ON events.organizer_id = users.id
    WHERE events.id = $1
  `,
    [payload.id],
  );

  if (result.rowCount === 0) {
    throw new AppError(404,"Not found event");
  }
  return result;
};

const updateEvent = async (payload: JwtPayload, eventId: string) => {
  
  const { title, description, category, date, location, total_seats, price } = payload;

  const eventExist = await pool.query(`
    SELECT * FROM events WHERE id=$1
    `, [eventId])

  if(eventExist.rowCount ===0){
    throw new AppError(404,'Not found Event')
  }

 const fields = [
  title,
  description,
  category,
  date,
  location,
  total_seats,
  price
];

if (fields.every(value => value === undefined )) {
  throw new AppError(400,"At least one property is required");
}
//  console.log(eventExist)
  const soldSeats = eventExist.rows[0].total_seats - eventExist.rows[0].available_seats
//   console.log(soldSeats)
if( total_seats < soldSeats){
    throw new AppError(409,"Bad request!")
}
  let availableSeats = eventExist.rows[0].available_seats ;
  if(total_seats){
     availableSeats = total_seats- soldSeats 
    }

  const result = await pool.query(
    `
        UPDATE events
        SET
        title = COALESCE($1, title),
        description = COALESCE($2, description),
        category = COALESCE($3, category),  
        date = COALESCE($4, date),
        location = COALESCE($5, location),
        total_seats = COALESCE($6, total_seats),
        available_seats = COALESCE($7, available_seats),
        price = COALESCE($8, price),
        updated_at = NOW()
         WHERE id=$9 RETURNING *
        `,
    [
      title ?? null,
      description ?? null,
      category ?? null,
      date ?? null,
      location ?? null,
      total_seats ?? null,
      availableSeats,
      price ?? null,
      eventId,
    ],
  );
  return result;
};

const deleteEvent = async (eventId: string) => {

  const eventExixt = await pool.query(`
    SELECT * FROM events WHERE id=$1`,[eventId])
    if(eventExixt.rowCount === 0 ){
      throw new AppError(404,'Not found the event')
    }
  const confirmBookingExist = await pool.query(`
      SELECT * FROM bookings WHERE event_id = $1 AND status= 'confirmed' `,[eventId])
      // console.log(confirmBookingExist.rowCount)
      
      if(confirmBookingExist.rowCount !==0 ){
          throw new AppError(400,"The event is already booked!")
      }
  const result = await pool.query(
    `
        DELETE FROM events WHERE id=$1 RETURNING *
        `,
    [eventId],
  );
  return result;
};

export const eventService = {
  createEvent,
  getAllevent,
  getSingleEvent,
  updateEvent,
  deleteEvent,
};
