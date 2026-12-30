"use client";

import { faCircleHalfStroke } from "@fortawesome/free-solid-svg-icons";
import { Icon } from "../ui/Icon";

export function toggleMode() {
  const root = document.documentElement;
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = next;
  try {
    localStorage.setItem("atelier-mode", next);
  } catch {
    return;
  }
}

export function ThemeToggle() {
  return (
    <button type="button" className="icon-btn" onClick={toggleMode} aria-label="Toggle light or dark room" title="Toggle room">
      <Icon icon={faCircleHalfStroke} />
    </button>
  );
}
