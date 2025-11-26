export const lightTheme = {
  background: "#f4f4f7",
  card: "#ffffff",
  text: "#111",
  border: "#e3e3e6",
  primary: "#4f46e5",
  danger: "#dc2626",
  success: "#10b981",
};

export const darkTheme = {
  background: "#0d0d0f",
  card: "#1a1a1d",
  text: "#fafafa",
  border: "#2d2d31",
  primary: "#4f46e5",
  danger: "#dc2626",
  success: "#10b981",
};

export type ThemeType = typeof lightTheme & {
  primary: string;
  danger: string;
  success: string;
};
