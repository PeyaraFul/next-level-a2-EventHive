import bcrypt from "bcryptjs";
import { pool } from "../../db";

const createUserIntoDB =async(payload: any) =>{
    const { name, email, password, role } = payload;
    const hassPassword = await bcrypt.hash(password, 10);
    // console.log("hassPassword", hassPassword) ;
const result = await pool.query(`
    INSERT INTO users (name, email, password, role) VALUES ($1, $2, $3, $4) RETURNING *
    `,[name, email, hassPassword, role? role : "attendee"]);
//   console.log("result", result.rows[0]) ;
    delete result.rows[0].password ;
    return result;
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