import { AuthReq } from "../types/jwt";
import { Response, NextFunction } from "express";
import { verifyToken } from "../utils/jwtUtils";

export const authMiddleWare = async (
  req: AuthReq,
  res: Response,
  next: NextFunction
): Promise<Response | void> => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Authorization header missing" });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = verifyToken(token);

    if (!decoded) {
      return res.status(403).json({ message: "Token verification failed" });
    }

    req.user = decoded;
    next();
  } catch (error) {
    console.error("Authorization failed: ", error);
    return res.status(403).json({ message: "Invalid or malformed token" });
  }
};
