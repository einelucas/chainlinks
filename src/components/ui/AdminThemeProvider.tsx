"use client";

import { useEffect, useState, type ReactNode } from "react";
import { ThemeProvider } from "@mui/material/styles";
import { createChainlinksTheme } from "./theme";

const themes = { light: createChainlinksTheme("light"), dark: createChainlinksTheme("dark") };

export default function AdminThemeProvider({ initialTheme, children }: { initialTheme: "light" | "dark"; children: ReactNode }) {
  const [mode, setMode] = useState(initialTheme);
  useEffect(() => {
    const root = document.querySelector(".admin-root");
    if (!root) return;
    const sync = () => setMode(root.getAttribute("data-theme") === "light" ? "light" : "dark");
    const observer = new MutationObserver(sync);
    observer.observe(root, { attributes: true, attributeFilter: ["data-theme"] });
    sync();
    return () => observer.disconnect();
  }, []);
  return <ThemeProvider theme={themes[mode]}>{children}</ThemeProvider>;
}
