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

  return res.data.widgets.map((w: any) => ({
    id: w.id,
    type: w.type,
    position: { x: w.positionX, y: w.positionY },
    size: { width: w.width, height: w.height },
    data: w.data,
  }));
};

export const createWidget = async (
  dashboardId: string,
  payload: Widget
) => {
  const token = localStorage.getItem("token");
  const serverPayload = {
    type: payload.type,
    positionX: payload.position.x,
    positionY: payload.position.y,
    width: payload.size.width,
    height: payload.size.height,
    data: payload.data,
  };
  const res = await api.post(`/widget/${dashboardId}/widgets`, serverPayload, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  const widget = res.data.widget;
  return {
    id: widget.id,
    type: widget.type,
    position: { x: widget.positionX, y: widget.positionY },
    size: { width: widget.width, height: widget.height },
    data: widget.data,
  };
};

export const updateWidget = async (
  dashboardId: string,
  widgetId: string,
  payload: Widget
) => {
  const token = localStorage.getItem("token");
  const serverPayload = {
    type: payload.type,
    positionX: payload.position.x,
    positionY: payload.position.y,
    width: payload.size.width,
    height: payload.size.height,
    data: payload.data,
  };
  const res = await api.patch(
    `/widget/${dashboardId}/widgets/${widgetId}`,
    serverPayload,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
  const widget = res.data.widget;
  return {
    id: widget.id,
    type: widget.type,
    position: { x: widget.positionX, y: widget.positionY },
    size: { width: widget.width, height: widget.height },
    data: widget.data,
  };
};

export const deleteWidget = async (dashboardId: string, widgetId: string) => {
  const token = localStorage.getItem("token");
  const res = await api.delete(`/widget/${dashboardId}/widgets/${widgetId}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return res.data;
};
