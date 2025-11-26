export type WidgetType = "todo" | "notes" | "links" | "analytics";

export type Widget = {
  id?: string;
  type: WidgetType;
  position: { x: number; y: number };
  size: { width: number; height: number };
  data?: any;
};
