
import express from "express";
import { authRouter } from "./modules/authentications/auth.route";
const app = express()
app.use(express.json()) ;
app.use("/api/v1/auth", authRouter)


app.get('/', (req, res) => {

  res.send('Hello World!')
})

export default app ;