import { eq } from "drizzle-orm";
import { db } from "../config/db";
import { dashboards } from "../drizzle/schemas/dashboardSchema";
import { DashboardType } from "../types/dashboard";

export const list = async (id: string) => {
  try {
    return await db.select().from(dashboards).where(eq(dashboards.userId, id));
  } catch (error) {
    console.error("Failed to list dashboards: ", error);
    throw error;
  }
};

export const create = async (payload: DashboardType) => {
  try {
    const [dashboard] = await db
      .insert(dashboards)
      .values({
        userId: payload.userId,
        name: payload.name,
        themeSettings: payload.themeSettings,
        isPublic: payload.isPublic,
      })
      .returning();

    return dashboard;
  } catch (error) {
    console.error("Failed to create Dashboard: ", error);
    throw error;
  }
};
