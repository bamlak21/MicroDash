import { Response } from "express";
import { create, list } from "../services/dashboard.service";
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
