import {
  pgTable,
  integer,
  varchar,
  jsonb,
  timestamp,
  index,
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

export const widgets = pgTable(
  "widgets",
  {
    id: uuid("id").primaryKey(),

    dashboardId: integer("dashboard_id")
      .notNull()
      .references(() => dashboards.id, { onDelete: "cascade" }),

    // todo, notes, links, analytics
    type: varchar("type", { length: 50 }).notNull(),

    // layout
    positionX: integer("position_x").notNull().default(0),
    positionY: integer("position_y").notNull().default(0),

    width: integer("width").notNull().default(4),
    height: integer("height").notNull().default(4),

    zIndex: integer("z_index").notNull().default(1),

    // JSON data varies per widget type
    data: jsonb("data").notNull().default({}),

    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),

    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => {
    return {
      dashboardIndex: index("widgets_dashboard_idx").on(table.dashboardId),
      typeIndex: index("widgets_type_idx").on(table.type),
    };
  }
);
