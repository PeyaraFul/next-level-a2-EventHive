
import express from "express";
import { authRouter } from "./modules/authentications/auth.route";
import { eventRouter } from "./modules/events/event.route";
import { bookingRouter } from "./modules/booking/booking.route";
import globalErrorHandler from "./middleware/globalErrorHandler";
const app = express()
app.use(express.json()) ;
app.use("/api/v1/auth", authRouter)
app.use("/api/v1/events", eventRouter)
app.use("/api/v1/bookings", bookingRouter)



app.get('/', (req, res) => {

  res.send('Hello World!')
})
app.use(globalErrorHandler)
export default app ;  