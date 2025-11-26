import axios from "axios";
import type { DashboardType } from "../types/dashboard";

const url =
  import.meta.env.VITE_BASE_URL ||
  (() => {
    throw new Error("URL not found");
  })();

const api = axios.create({
  baseURL: url,
  withCredentials: true,
});

export const listDashboards = async () => {
  const token = localStorage.getItem("token");

  const res = await api.get("/dashboard/list", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (res.status !== 200) {
    console.log("Api request failed", res.status);
  }

  return res.data.dashboards;
};

export const createDashboard = async (payload: DashboardType) => {
  const token = localStorage.getItem("token");

  const res = await api.post("/dashboard/create", payload, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return res.data;
};

export const updateDashboard = async (id: string, payload: Partial<DashboardType>) => {
  const token = localStorage.getItem("token");

  const res = await api.patch(`/api/dashboard/${id}`, payload, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return res.data;
};

export const deleteDashboard = async (id: string) => {
  const token = localStorage.getItem("token");

  const res = await api.delete(`/api/dashboard/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return res.data;
};
