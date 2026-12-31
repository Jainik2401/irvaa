"use client";
import { Moon, Sun } from "lucide-react";

/** Switches between the dark and light theme and remembers the choice. */
export default function ThemeToggle() {
  function toggle() {
    const root = document.documentElement;
    const next = root.dataset.theme === "light" ? "dark" : "light";
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {} // storage can be blocked; the switch still works for this visit
    window.dispatchEvent(new Event("themechange"));
  }

  // Both icons are rendered and CSS shows one, so server and browser markup always match.
  return (
    <button type="button" className="theme-toggle" onClick={toggle} aria-label="Switch between light and dark theme" title="Light / dark theme">
      <Sun className="sun" aria-hidden="true" />
      <Moon className="moon" aria-hidden="true" />
    </button>
  );
}
