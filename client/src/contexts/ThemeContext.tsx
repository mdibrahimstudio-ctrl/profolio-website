import React, { createContext, useContext, useEffect, useState } from "react";

type Theme = "light" | "dark";
type ThemeMode = "auto" | "manual";

interface ThemeContextType {
  theme: Theme;
  mode: ThemeMode;
  toggleTheme: () => void;
  setAuto: () => void;
  switchable: boolean;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

interface ThemeProviderProps {
  children: React.ReactNode;
  defaultTheme?: Theme;
  switchable?: boolean;
}

function scheduledTheme(): Theme {
  const hour = new Date().getHours();
  return hour >= 20 || hour < 8 ? "dark" : "light";
}

function readStoredPreference(defaultTheme: Theme): { theme: Theme; mode: ThemeMode } {
  if (typeof window === "undefined") return { theme: defaultTheme, mode: "auto" };
  const storedMode = localStorage.getItem("themeMode");
  const storedTheme = localStorage.getItem("theme");
  if (storedMode === "manual" && (storedTheme === "light" || storedTheme === "dark")) {
    return { theme: storedTheme, mode: "manual" };
  }
  return { theme: scheduledTheme(), mode: "auto" };
}

export function ThemeProvider({ children, defaultTheme = "light", switchable = false }: ThemeProviderProps) {
  const initial = readStoredPreference(defaultTheme);
  const [theme, setTheme] = useState<Theme>(switchable ? initial.theme : defaultTheme);
  const [mode, setMode] = useState<ThemeMode>(switchable ? initial.mode : "manual");

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", theme === "dark");
    root.dataset.theme = theme;
    root.dataset.themeMode = mode;

    if (switchable) {
      localStorage.setItem("theme", theme);
      localStorage.setItem("themeMode", mode);
    }
  }, [theme, mode, switchable]);

  useEffect(() => {
    if (!switchable || mode !== "auto") return;
    const refreshScheduledTheme = () => {
      const nextTheme = scheduledTheme();
      setTheme((current) => current === nextTheme ? current : nextTheme);
    };
    refreshScheduledTheme();
    const timer = window.setInterval(refreshScheduledTheme, 60_000);
    return () => window.clearInterval(timer);
  }, [mode, switchable]);

  const toggleTheme = () => {
    setMode("manual");
    setTheme((prev) => prev === "light" ? "dark" : "light");
  };

  const setAuto = () => {
    setMode("auto");
    setTheme(scheduledTheme());
  };

  return <ThemeContext.Provider value={{ theme, mode, toggleTheme, setAuto, switchable }}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme must be used within ThemeProvider");
  return context;
}
