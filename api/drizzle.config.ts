import { defineConfig } from "drizzle-kit";
import { pgConfig } from "./src/config/index";

export default defineConfig({
  dialect: "postgresql",
  out: "./src/drizzle/migrations",
  schema: "./src/drizzle/schemas/index.ts",
  verbose: true,
  strict: true,
  dbCredentials: pgConfig,
});
