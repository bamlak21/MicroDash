export interface DashboardType {
  userId: string;
  name: string;
  themeSettings: {
    colorPalette?: string[];
    background?: string;
    gridStyle?: "tight" | "spacious" | "custom";
  };
  isPublic?: boolean;
}
