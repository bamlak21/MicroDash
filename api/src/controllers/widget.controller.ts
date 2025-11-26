import { Response } from "express";
import { AuthReq } from "../types/jwt";
import {
  listWidgets,
  createWidget,
  updateWidget,
  deleteWidget,
} from "../services/widget.service";

export const getWidgets = async (req: AuthReq, res: Response) => {
  const userId = req.user?.id;
  if (!userId) {
    return res.status(403).json({ message: "Unauthorized access" });
  }

  const { dashboardId } = req.params;
  if (!dashboardId) {
    return res.status(400).json({ message: "Dashboard ID is required" });
  }

  try {
    const widgets = await listWidgets(dashboardId);
    return res.status(200).json({ message: "Success", widgets });
  } catch (error) {
    console.error("Failed to get widgets: ", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

export const createWidgetController = async (req: AuthReq, res: Response) => {
  const userId = req.user?.id;
  if (!userId) {
    return res.status(403).json({ message: "Unauthorized access" });
  }

  const { dashboardId } = req.params;
  if (!dashboardId) {
    return res.status(400).json({ message: "Dashboard ID is required" });
  }

  try {
    const payload = {
      dashboardId,
      type: req.body.type,
      positionX: req.body.positionX,
      positionY: req.body.positionY,
      width: req.body.width,
      height: req.body.height,
      zIndex: req.body.zIndex,
      data: req.body.data,
    };
    const widget = await createWidget(payload);

    return res.status(201).json({ message: "Widget created", widget });
  } catch (error) {
    console.error("Failed to create widget: ", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

export const updateWidgetController = async (req: AuthReq, res: Response) => {
  const userId = req.user?.id;
  if (!userId) {
    return res.status(403).json({ message: "Unauthorized access" });
  }

  const { widgetId } = req.params;
  if (!widgetId) {
    return res.status(400).json({ message: "Widget ID is required" });
  }

  try {
    const payload = {
      type: req.body.type,
      positionX: req.body.positionX,
      positionY: req.body.positionY,
      width: req.body.width,
      height: req.body.height,
      zIndex: req.body.zIndex,
      data: req.body.data,
    };
    const widget = await updateWidget(widgetId, payload);

    return res.status(200).json({ message: "Widget updated", widget });
  } catch (error) {
    console.error("Failed to update widget: ", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

export const deleteWidgetController = async (req: AuthReq, res: Response) => {
  const userId = req.user?.id;
  if (!userId) {
    return res.status(403).json({ message: "Unauthorized access" });
  }

  const { widgetId } = req.params;
  if (!widgetId) {
    return res.status(400).json({ message: "Widget ID is required" });
  }

  try {
    await deleteWidget(widgetId);
    return res.status(200).json({ message: "Widget deleted" });
  } catch (error) {
    console.error("Failed to delete widget: ", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

