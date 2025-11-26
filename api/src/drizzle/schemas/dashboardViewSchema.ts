import { pgTable, timestamp, uuid, varchar } from "drizzle-orm/pg-core";
import { dashboards } from "./dashboardSchema";

export const dashboardViews = pgTable("dashboard_views", {
  id: uuid("id").defaultRandom().primaryKey(),

  dashboardId: uuid("dashboard_id")
    .references(() => dashboards.id)
    .notNull(),

  viewSlug: varchar("view_slug", { length: 64 }).notNull().unique(),

  accessLevel: varchar("access_level", {
    enum: ["viewer", "read-only"],
    length: 20,
  })
    .notNull()
    .default("viewer"),

  expiresAt: timestamp("expires_at", { withTimezone: true }),

  createdAt: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
});
