"use client";

import { createTheme } from "@mui/material/styles";

export function createChainlinksTheme(mode: "dark" | "light") {
  const light = mode === "light";
  return createTheme({
    palette: {
      mode,
      primary: { main: light ? "#06754d" : "#18e299", contrastText: light ? "#ffffff" : "#071b12" },
      background: { default: light ? "#f5f7f5" : "#070908", paper: light ? "#ffffff" : "#101311" },
      text: { primary: light ? "#141a15" : "#f6f8f6", secondary: light ? "#545b56" : "#a0aaa3" },
      error: { main: light ? "#b4232c" : "#ff7279" },
      divider: light ? "#dce2dd" : "#29312b",
    },
    typography: {
      fontFamily: 'var(--chainlinks-font, "Manrope Variable", sans-serif)',
      fontWeightLight: 300,
      fontWeightRegular: 400,
      fontWeightMedium: 600,
      fontWeightBold: 800,
      button: { textTransform: "none", fontWeight: 700 },
    },
    shape: { borderRadius: 10 },
    components: {
      MuiButton: { defaultProps: { disableElevation: true }, styleOverrides: { root: { textTransform: "none" } } },
      MuiButtonBase: { styleOverrides: { root: { "&.Mui-focusVisible": { outline: "2px solid var(--admin-green, #18e299)", outlineOffset: 3 } } } },
      MuiTextField: { defaultProps: { size: "small", fullWidth: true, variant: "outlined" } },
    },
  });
}
