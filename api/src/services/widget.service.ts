import { eq } from "drizzle-orm";
import { db } from "../config/db";
import { widgets } from "../drizzle/schemas/widgetSchema";
import { WidgetType, UpdateWidgetType } from "../types/widget";

export const listWidgets = async (dashboardId: string) => {
  try {
    return await db.select().from(widgets).where(eq(widgets.dashboardId, dashboardId));
  } catch (error) {
    console.error("Failed to list widgets: ", error);
    throw error;
  }
};

export const createWidget = async (payload: WidgetType) => {
  try {
    const [widget] = await db
      .insert(widgets)
      .values({
        dashboardId: payload.dashboardId,
        type: payload.type,
        positionX: payload.positionX,
        positionY: payload.positionY,
        width: payload.width,
        height: payload.height,
        zIndex: payload.zIndex,
        data: payload.data,
      })
      .returning();

    return widget;
  } catch (error) {
    console.error("Failed to create widget: ", error);
    throw error;
  }
};

export const updateWidget = async (id: string, payload: UpdateWidgetType) => {
  try {
    const [widget] = await db
      .update(widgets)
      .set({
        type: payload.type,
        positionX: payload.positionX,
        positionY: payload.positionY,
        width: payload.width,
        height: payload.height,
        zIndex: payload.zIndex,
        data: payload.data,
        updatedAt: new Date(),
      })
      .where(eq(widgets.id, id))
      .returning();

    return widget;
  } catch (error) {
    console.error("Failed to update widget: ", error);
    throw error;
  }
};

export const deleteWidget = async (id: string) => {
  try {
    await db.delete(widgets).where(eq(widgets.id, id));
  } catch (error) {
    console.error("Failed to delete widget: ", error);
    throw error;
  }
};

