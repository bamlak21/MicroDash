import { Request } from "express";

export interface JWTPayload {
  id: string;
  name: string;
  email: string;
}

export interface AuthReq extends Request {
  user?: JWTPayload | null;
}
