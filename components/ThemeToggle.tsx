"use client";
import { useSyncExternalStore } from "react";
import Icon from "./Icon";

const subscribe = (onChange: () => void) => {
  const watcher = new MutationObserver(onChange);
  watcher.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  return () => watcher.disconnect();
};

export default function ThemeToggle() {
  const dark = useSyncExternalStore(subscribe, () => document.documentElement.dataset.theme === "dark", () => false);
  const label = dark ? "Switch to light mode" : "Switch to dark mode";
  return (
    <button type="button" className="btn btn-alt !px-2" aria-label={label} title={label}
      onClick={() => {
        const next = dark ? "light" : "dark";
        document.documentElement.dataset.theme = next;
        try { localStorage.setItem("rust-quest.theme", next); } catch { /* choice lasts for this visit */ }
      }}>
      <Icon name={dark ? "sun" : "moon"} />
    </button>
  );
}
