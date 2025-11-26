import axios from "axios";
import type { Widget, WidgetType } from "../types/widgets";
const url =
  import.meta.env.VITE_BASE_URL ||
  (() => {
    throw new Error("URL not found");
  })();

const api = axios.create({
  baseURL: url,
  withCredentials: true,
});

export const fetchWidgets = async (dashboardId: string) => {
  const token = localStorage.getItem("token");
  const res = await api.get(`/widget/${dashboardId}/widgets`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  console.log(res.data);

  return res.data;
};

export const createWidget = async (
  dashboardId: string,
  payload: Widget
) => {
  const res = await api.post(`/widget/${dashboardId}/widgets`, payload);
  return res.data;
};

export const updateWidget = async (
  dashboardId: string,
  widgetId: string,
  payload: Widget
) => {
  const res = await api.patch(
    `/widget/${dashboardId}/widgets/${widgetId}`,
    payload
  );
  return res.data;
};

export const deleteWidget = async (dashboardId: string, widgetId: string) => {
  const res = await api.delete(`/widget/${dashboardId}/widgets/${widgetId}`);
  return res.data;
};
