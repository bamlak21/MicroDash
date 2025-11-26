import {
  pgTable,
  integer,
  jsonb,
  timestamp,
  uuid,
  pgEnum,
} from "drizzle-orm/pg-core";
import { dashboards } from "./dashboardSchema";

export const widgetEnum = pgEnum("widget_type", [
  "todo",
  "notes",
  "links",
  "analytics",
]);

export const widgets = pgTable("widgets", {
  id: uuid("id").primaryKey().defaultRandom(),

  dashboardId: uuid("dashboard_id")
    .notNull()
    .references(() => dashboards.id),

  // todo, notes, links, analytics
  type: widgetEnum("type").default("todo").notNull(),

  positionX: integer("position_x").notNull().default(0),
  positionY: integer("position_y").notNull().default(0),

  width: integer("width").notNull().default(4),
  height: integer("height").notNull().default(4),

  zIndex: integer("z_index").notNull().default(1),

  data: jsonb("data").notNull().default({}),

  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),

  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});
