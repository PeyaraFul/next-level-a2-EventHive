
import express from "express";
import { authRouter } from "./modules/authentications/auth.route";
import { eventRouter } from "./modules/events/event.route";
const app = express()
app.use(express.json()) ;
app.use("/api/v1/auth", authRouter)
app.use("/api/v1/events", eventRouter)


app.get('/', (req, res) => {

  res.send('Hello World!')
})

export default app ;