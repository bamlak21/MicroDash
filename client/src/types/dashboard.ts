export interface DashboardType {
  id?: string;
  userId: string;
  name: string;
  themeSettings: {
    colorPalette?: string[];
    background?: string;
    gridStyle?: "tight" | "spacious" | "custom";
  };
  isPublic?: boolean;
}
