import { pool } from "../../db";

const createUserIntoDB =async(payload: any) =>{
    const { name, email, password, role } = payload;
    console.log("payload", payload) ;
await pool.query(`
    INSERT INTO users (name, email, password, role) VALUES ($1, $2, $3, $4)
    `,[name, email, password, role])
}


const loginUserIntoDB = async(payload: any) => {
    const { email, password } = payload;
    const result = await pool.query(`
        SELECT * FROM users WHERE email = $1
    `, [email]);
    // console.log("result", result) ;
    return result.rows[0];
};



export const authService = {
    createUserIntoDB,
 loginUserIntoDB
};