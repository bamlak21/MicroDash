import {
  boolean,
  jsonb,
  pgTable,
  timestamp,
  uuid,
  varchar,
} from "drizzle-orm/pg-core";
import { users } from "./userSchema";

export const dashboards = pgTable("dashboards", {
  id: uuid("id").primaryKey().notNull(),
  userId: uuid("user_id")
    .notNull()
    .references(() => users.id),
  name: varchar("name", { length: 255 }).notNull(),
  themeSettings: jsonb("theme_settings").$type<{
    colorPalette?: string[];
    background?: string;
    gridStyle?: "tight" | "spacious" | "custom";
    customTheme?: Record<string, any>;
  }>(),
  isPublic: boolean("is_public").default(false).notNull(),
  shareSlug: varchar("share_slug", { length: 64 }).unique(),

  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),

  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});
