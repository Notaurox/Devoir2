import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { CssBaseline, ThemeProvider, createTheme } from "@mui/material";
import App from "./App.jsx";

const theme = createTheme({
  palette: {
    mode: "light",
    primary: { main: "#146c63", dark: "#0d4f49", light: "#d9f0ec" },
    secondary: { main: "#e8793e" },
    background: { default: "#f4f7f5", paper: "#ffffff" },
    text: { primary: "#17324d", secondary: "#60758a" },
  },
  typography: {
    fontFamily: 'Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif',
    h1: { fontWeight: 750, letterSpacing: "-0.04em" },
    h2: { fontWeight: 700, letterSpacing: "-0.025em" },
    button: { fontWeight: 700, textTransform: "none" },
  },
  shape: { borderRadius: 16 },
  components: {
    MuiButton: { styleOverrides: { root: { borderRadius: 12, boxShadow: "none" } } },
    MuiTextField: { defaultProps: { variant: "outlined" } },
  },
});

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <App />
    </ThemeProvider>
  </StrictMode>,
);
