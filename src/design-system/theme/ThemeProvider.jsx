"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { colorTokens, radiusTokens, shadowTokens, spacingTokens, typographyTokens } from "../tokens";

const ThemeContext = createContext(null);

function applyVars(vars) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  Object.entries(vars).forEach(([name, value]) => {
    root.style.setProperty(name, value);
  });
}

export function ThemeProvider({ children, initialTheme = "light" }) {
  const [theme, setTheme] = useState(initialTheme);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  useEffect(() => {
    applyVars(typographyTokens);
    applyVars(spacingTokens);
    applyVars(radiusTokens);
    applyVars(shadowTokens);
    applyVars(colorTokens[theme]);
    if (typeof document !== "undefined") {
      document.documentElement.dataset.theme = theme;
    }
  }, [theme]);

  const value = useMemo(() => ({ theme, setTheme, toggleTheme }), [theme]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme must be used inside ThemeProvider.");
  return context;
}
