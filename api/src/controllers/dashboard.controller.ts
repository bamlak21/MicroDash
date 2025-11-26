import { Response } from "express";
import { create, list, update, deleteDashboard } from "../services/dashboard.service";
import { AuthReq } from "../types/jwt";

export const getDashboards = async (req: AuthReq, res: Response) => {
  const userId = req.user?.id;
  if (!userId) {
    return res.status(403).json({ message: "Unauthorized access" });
  }
  try {
    const dashboards = await list(userId);

    return res.status(200).json({ message: "Success", dashboards });
  } catch (error) {
    console.error("Failed to get dashboards: ", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

export const createDashboard = async (req: AuthReq, res: Response) => {
  const userId = req.user?.id;

  if (!userId) {
    return res.status(403).json({ message: "Unauthorized access" });
  }
  try {
    const payload = {
      userId: userId,
      name: req.body.name,
      themeSettings: req.body.themeSettings,
      isPublic: req.body.isPublic,
    };
    const dashboard = await create(payload);

    return res.status(201).json({ message: "Dashboard created", dashboard });
  } catch (error) {
    console.error("Failed to create dashboard: ", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

export const updateDashboard = async (req: AuthReq, res: Response) => {
  const userId = req.user?.id;
  const { id } = req.params;

  if (!userId) {
    return res.status(403).json({ message: "Unauthorized access" });
  }
  try {
    const payload = req.body;
    const dashboard = await update(id, payload);

    return res.status(200).json({ message: "Dashboard updated", dashboard });
  } catch (error) {
    console.error("Failed to update dashboard: ", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

export const deleteDashboardController = async (req: AuthReq, res: Response) => {
  const userId = req.user?.id;
  const { id } = req.params;

  if (!userId) {
    return res.status(403).json({ message: "Unauthorized access" });
  }
  try {
    await deleteDashboard(id);
    return res.status(200).json({ message: "Dashboard deleted" });
  } catch (error) {
    console.error("Failed to delete dashboard: ", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};
