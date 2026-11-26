import type { NextFunction, Request, Response } from "express";
import jwt, { type JwtPayload } from "jsonwebtoken";
import config from "../config";
import { pool } from "../db";

const auth = (...roles:any) => {
  async (req: Request, res: Response, next: NextFunction) => {
    const token = req.headers.authorization;
    if (!token) {
      res.status(401).json({
        success: false,
        message: "Unauthorized!",
      });
    }

    const decode = jwt.verify(
      token as string,
      config.jwt_secret as string,
    ) as JwtPayload;

    const user = await pool.query(
      `
    
    SELECT * FROM users WHERE email=$1
    
    `,
      [decode.email],
    );

    if (user.rowCount === 0) {
      res.status(404).json({
        success: false,
        message: "User not found",
      });
    }
    if (!user.rows[0].is_active) {
      res.status(403).json({
        success: false,
        message: "Forbidden",
      });
    }

    req.user = decode;
    console.log(req);
    next();
  };
};

export default auth;
