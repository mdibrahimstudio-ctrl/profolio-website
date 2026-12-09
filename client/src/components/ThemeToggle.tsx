import { Moon, RotateCcw, Sun } from "lucide-react";
import { useTheme } from "../contexts/ThemeContext";

export default function ThemeToggle() {
  const { theme, mode, toggleTheme, setAuto } = useTheme();
  const isDark = theme === "dark";

  return (
    <div className="theme-control">
      <button className={`theme-switch ${isDark ? "is-dark" : ""}`} onClick={toggleTheme} aria-label={`Switch to ${isDark ? "light" : "dark"} mode`} title={`Switch to ${isDark ? "light" : "dark"} mode`}>
        <span className="theme-switch-track"><span className="theme-switch-thumb">{isDark ? <Moon size={12} /> : <Sun size={12} />}</span></span>
        <span className="theme-switch-label">{isDark ? "Dark" : "Light"}</span>
      </button>
      {mode === "manual" && <button className="auto-reset" onClick={setAuto} title="Follow the 8pm–8am dark mode schedule"><RotateCcw size={12} /> Auto</button>}
    </div>
  );
}
