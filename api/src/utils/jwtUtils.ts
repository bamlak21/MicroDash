import jwt from "jsonwebtoken";
import { JWTPayload } from "../types/jwt";
import { config } from "../config";

export const generateToken = (payload: JWTPayload) => {
  return jwt.sign(payload, config.secret, { expiresIn: "23h" });
};

export const verifyToken = (token: string) => {
  try {
    return jwt.verify(token, config.secret) as JWTPayload;
  } catch (error) {
    console.error("Invalid Token: ", error);
    throw error;
  }
};
