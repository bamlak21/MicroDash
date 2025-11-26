import { Request, Response } from "express";
import { createUser, loginUser } from "../services/user.service";
import { generateToken } from "../utils/jwtUtils";

export const register = async (
  req: Request,
  res: Response
): Promise<Response> => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ message: "Missing required fields" });
  }

  try {
    const user = await createUser(name, email, password);
    const payload = {
      id: user.id,
      name: user.name,
      email: user.email,
    };
    const token = generateToken(payload);
    return res.status(201).json({ message: "Success", user, token: token });
  } catch (error) {
    console.error("Failed to register user: ", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

export const login = async (
  req: Request,
  res: Response
): Promise<Response> => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required" });
  }

  try {
    const user = await loginUser(email, password);
    if (!user) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const payload = {
      id: user.id,
      name: user.name,
      email: user.email,
    };
    const token = generateToken(payload);

    return res.status(200).json({
      message: "User logged in successfully",
      user,
      token
    });
  } catch (error) {
    console.error("Login failed: ", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};
