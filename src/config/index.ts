import dotenv from "dotenv"
import type { StringValue } from "ms"
dotenv.config() ;

const config={
 PORT: process.env.PORT,
 DATABASE_URL: process.env.DATABASE_URL,
 JWT_SECRET: process.env.JWT_SECRET as string,
 JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN as StringValue
}

export default config ;