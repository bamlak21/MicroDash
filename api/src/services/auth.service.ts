import { eq } from "drizzle-orm";
import { db } from "../config/db";
import { users } from "../drizzle/schemas";
import bcrypt from "bcrypt";

export const createUser = async (
  name: string,
  email: string,
  password: string
) => {
  try {
    let user = await db.query.users.findFirst({
      where: eq(users.email, email),
    });

    if (!user) {
      const hashedPassword = await bcrypt.hash(password, 10);
      const [newUser] = await db
        .insert(users)
        .values({
          name,
          email,
          password: hashedPassword,
        })
        .returning({
          id: users.id,
          name: users.name,
          email: users.email,
        });

      return newUser;
    }

    throw new Error("user already exists");
  } catch (error) {
    console.error("Failed to create user: ", error);
    throw error;
  }
};

export const loginUser = async (email: string, password: string) => {
  try {
    const user = await db.query.users.findFirst({
      where: eq(users.email, email),
    });

    if (!user) {
      return null; // User not found
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return null; // Invalid password
    }

    // Return user without password for security
    const { password: _, ...userWithoutPassword } = user;
    return userWithoutPassword;
  } catch (error) {
    console.error("Failed to authenticate user: ", error);
    throw error;
  }
};
