import dotenv from "dotenv";

dotenv.config(); // Load .env variables

export const config = {
  port:
    process.env.PORT ||
    (() => {
      throw new Error("Server Port not found");
    }),
  secret:
    process.env.JWT_SECRET ||
    (() => {
      throw new Error("Jwt secret not found");
    })(),
};

export const pgConfig = {
  user:
    process.env.PGUSER ||
    (() => {
      throw new Error("Missing PGUSER");
    })(),
  host:
    process.env.PGHOST ||
    (() => {
      throw new Error("Missing PGHOST");
    })(),
  database:
    process.env.PGDATABASE ||
    (() => {
      throw new Error("Missing PGDATABASE");
    })(),
  password:
    process.env.PGPASSWORD ||
    (() => {
      throw new Error("Missing PGPASSWORD");
    })(),
  port:
    Number(process.env.PGPORT) ||
    (() => {
      throw new Error("Missing PGPORT");
    })(),
  ssl: { rejectUnauthorized: false },
};
