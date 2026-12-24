import bcrypt from "bcryptjs";
import { pool } from "../../db";
import jwt from "jsonwebtoken";
import config from "../../config";
import AppError from "../../errors/App.Error";

const createUserIntoDB = async (payload: any) => {
  const { name, email, password, role } = payload;
  if(role !== "attendee" && role !== "organizer"){
      throw  new AppError(400,"Unexpected role")
  }

  const emailExist = await pool.query(`
    SELECT * FROM users WHERE email=$1`, [email])
    if(emailExist.rowCount !==0){
      throw new AppError(400,"Email already registered!")
    }
  const hassPassword = await bcrypt.hash(password, 10);
  // console.log("hassPassword", hassPassword) ;
  const result = await pool.query(
    `
    INSERT INTO users (name, email, password, role) VALUES ($1, $2, $3, $4) RETURNING *
    `,
    [name, email, hassPassword, role ? role : "attendee"],
  );
  //   console.log("result", result.rows[0]) ;
  delete result.rows[0].password;
  return result;
};

const loginUserIntoDB = async (payload: any) => {
  // if user exist
  // check if the password match
  // check the user status
  // if pass  then genarate jwt token
  const { email, password } = payload;
  const user = await pool.query(
    `
        SELECT * FROM users WHERE email = $1
    `,
    [email],
  );
  if (user.rowCount === 0) {
    throw new AppError(404,"User not found");
  }
  // console.log(user.rows[0].password) ;
  const passwordMatch = await bcrypt.compare(password, user.rows[0].password);
  if (!passwordMatch) {
    throw new AppError(400,"Invalid email or password");
  }

  const jwtPayload = {
    id: user.rows[0].id,
    role: user.rows[0].role,
    email: user.rows[0].email,
  };
  const token = jwt.sign(jwtPayload, config.JWT_SECRET, {
    expiresIn: config.JWT_EXPIRES_IN
  });
  delete user.rows[0].password;
  delete user.rows[0].created_at;
  delete user.rows[0].updated_at;
  
  // console.log("result", user) ;
  return { token: token, user: user.rows[0] };
};

export const authService = {
  createUserIntoDB,
  loginUserIntoDB,
};
