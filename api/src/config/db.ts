import { Pool } from "pg";
import { pgConfig } from ".";
import { sql } from "drizzle-orm";
import * as schema from "../drizzle/schemas";
import { drizzle } from "drizzle-orm/node-postgres";

const pool = new Pool({
  user: pgConfig.user,
  host: pgConfig.host,
  database: pgConfig.database,
  password: pgConfig.password,
  port: pgConfig.port,
});

export const db = drizzle(pool, { schema });

export const connectDB = async () => {
  try {
    await db.execute(sql`SELECT 1`);
    console.log("Database Connected!");
  } catch (error) {
    console.error("Database connection Failed: ", error);
    process.exit(1);
  }
};
