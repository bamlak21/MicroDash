export interface WidgetType {
  dashboardId: string;
  type: "todo" | "notes" | "links" | "analytics";
  positionX?: number;
  positionY?: number;
  width?: number;
  height?: number;
  zIndex?: number;
  data?: any;
}

export interface UpdateWidgetType {
  type?: "todo" | "notes" | "links" | "analytics";
  positionX?: number;
  positionY?: number;
  width?: number;
  height?: number;
  zIndex?: number;
  data?: any;
}