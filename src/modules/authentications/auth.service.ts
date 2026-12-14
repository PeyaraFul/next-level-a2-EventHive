import { pool } from "../../db";

const createUserIntoDB =async(payload: any) =>{
    const { name, email, password, role } = payload;
    console.log("payload", payload) ;
await pool.query(`
    INSERT INTO users (name, email, password, role) VALUES ($1, $2, $3, $4)
    `,[name, email, password, role])
}
export const authService = {
    createUserIntoDB
}