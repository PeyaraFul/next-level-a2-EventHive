import { pool } from "../../db";
import AppError from "../../errors/App.Error";



const createBooking = async (payload: any, userId: string) => {
  const { event_id, tickets_booked } = payload;

  //     Find the event by event_id. If not found, return 404 Not Found.
  // If the event's organizer_id equals req.user.id, return 403 Forbidden (organizers cannot book their own events).
  // If the event date has already passed, return 400 Bad Request.
  // Check if available_seats >= tickets_booked. If insufficient, return 400 Bad Request (Sold Out / Insufficient seats).
  // Calculate total_price = event.price * tickets_booked.
  // Decrement available_seats on the event and insert the booking record with status confirmed.
  const eventExists = await pool.query(
    `
        SELECT * FROM events WHERE id = $1
    `,
    [event_id],
  );
  if (eventExists.rowCount === 0) {
    throw new AppError(404,"Not Found");
  }
  const eventOrganizerId = eventExists.rows[0].organizer_id;
  if (eventOrganizerId === parseInt(userId)) {
    throw new AppError(403, "Organizers cannot book their own events", );
  }
  if (new Date(eventExists.rows[0].date) < new Date()) {
    throw new AppError(400,"Event date has already passed");
  }
  // console.log("eventOrganizerId", eventOrganizerId);
  // console.log(eventExists.rows[0])

  const totalPrice = eventExists.rows[0].price * tickets_booked;
  if (eventExists.rows[0].available_seats < tickets_booked) {
    throw new AppError(400,"Insufficient seats");
  }
  const result = await pool.query(
    `
        INSERT INTO bookings (event_id, attendee_id, tickets_booked, total_price) VALUES ($1, $2, $3, $4) RETURNING *
    `,
    [event_id, userId, tickets_booked, totalPrice],
  );

  await pool.query(
    `
        UPDATE events SET available_seats = available_seats - $1 WHERE id = $2
    `,
    [tickets_booked, event_id],
  );

  return result;
};

const getUserBookings = async (userId: string) => {
  const result = await pool.query(
    `
  SELECT
      bookings.id,
      json_build_object(
          'id', events.id,
          'title', events.title,
          'date', events.date,
          'location', events.location
      ) AS event,
      bookings.tickets_booked,
      bookings.total_price,
      bookings.status,
      bookings.created_at

  FROM bookings

  JOIN events
  ON bookings.event_id = events.id

  WHERE bookings.attendee_id = $1

  ORDER BY bookings.created_at DESC
  `,
    [userId],
  );

  return result.rows;
};


const cancelBooking = async (bookingId: string, userId: string) => {
  const bookingExists = await pool.query(
    `
      SELECT * FROM bookings WHERE id = $1 
        `,
    [bookingId],
  );

  if (bookingExists.rowCount === 0) {
    throw new AppError(404,"Not Found");
  }

  if (bookingExists.rows[0].attendee_id !== parseInt(userId)) {
    throw new AppError(403,"Bad request");
  }
  if (bookingExists.rows[0].status !== "confirmed") {
    throw new AppError(409,"Only confirmed bookings can be canceled");
  }
  if (new Date(bookingExists.rows[0].date) < new Date()) {
    throw new AppError(400,"The Booking date has already passed!");
  }
  await pool.query(
    `
      UPDATE events SET available_seats = available_seats + $1 WHERE id = $2
      `,
    [bookingExists.rows[0].tickets_booked, bookingExists.rows[0].event_id],
  );

   await pool.query(
    `
        UPDATE bookings SET status = 'canceled' WHERE id = $1
    `,
    [bookingId],
  );
const updatedBooking = await pool.query(
    `
      SELECT * FROM bookings WHERE id = $1 
        `,
    [bookingId],
  );
  return updatedBooking;
};
export const bookingService = {
  createBooking,
  getUserBookings,
  cancelBooking,
};
