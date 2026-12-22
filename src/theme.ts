import { createTheme } from "@groooh/react-native-webify/tokens";

export const appTheme = createTheme({
  mode: "light",
  fontFamily: {
    sans: "Parkinsans",
    serif: "Parkinsans",
    mono: "JetBrains Mono",
  },
  radius: 0,
  colors: {
    primary: "#e3ff00",
    secondary: "#0f172a",
    success: "#22c55e",
    warning: "#f59e0b",
    error: "#ef4444",
    gray: "#64748b",
    light: "#ffffff",
    dark: "#0f172a",
  },
  semantic: {
    text: {
      brand: "#0f172a",
      link: "#0f172a",
    },
    border: {
      default: "#cbd5e1",
      strong: "#0f172a",
      focus: "#0f172a",
    },
  },
});
