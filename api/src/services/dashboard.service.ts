import { eq } from "drizzle-orm";
import { db } from "../config/db";
import { dashboards } from "../drizzle/schemas/dashboardSchema";
import { widgets } from "../drizzle/schemas/widgetSchema";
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

export const update = async (id: string, payload: Partial<DashboardType>) => {
  try {
    const [updated] = await db.update(dashboards).set(payload).where(eq(dashboards.id, id)).returning();
    return updated;
  } catch (error) {
    console.error("Failed to update dashboard: ", error);
    throw error;
  }
};

export const deleteDashboard = async (id: string) => {
  try {
    // First delete all widgets associated with the dashboard
    await db.delete(widgets).where(eq(widgets.dashboardId, id));
    // Then delete the dashboard
    await db.delete(dashboards).where(eq(dashboards.id, id));
  } catch (error) {
    console.error("Failed to delete dashboard: ", error);
    throw error;
  }
};
