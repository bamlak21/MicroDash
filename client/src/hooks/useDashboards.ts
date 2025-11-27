import { useEffect, useState } from "react";
import type { DashboardType } from "../types/dashboard";
import { listDashboards, createDashboard, updateDashboard } from "../api/Dashboards";

export const useDashboard = () => {
  const [dashboards, setDashboards] = useState<DashboardType[]>([]);

  const loadDashboards = async () => {
    const data = await listDashboards();
    setDashboards(data);
  };

  useEffect(() => {
    loadDashboards();
  }, []);

  const createNewDashboard = async (name: string) => {
    const newDashboard: DashboardType = {
      userId: "", // placeholder, backend will set correct userId
      name,
      themeSettings: {},
    };
    const created = await createDashboard(newDashboard);
    setDashboards([...dashboards, created]);
    await loadDashboards(); // Ensure the list is refreshed
    return created;
  };

  const updateDashboardSettings = async (id: string, updates: Partial<DashboardType>) => {
    await updateDashboard(id, updates);
    setDashboards(dashboards.map(d => d.id === id ? { ...d, ...updates } : d));
  };

  return { dashboards, setDashboards, createNewDashboard, updateDashboardSettings, loadDashboards };
};
