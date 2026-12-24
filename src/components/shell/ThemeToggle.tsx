"use client";
import { Moon, Sun } from "lucide-react";
import { useSyncExternalStore } from "react";

const root = () => document.documentElement;
const isDark = () => root().dataset.theme === "dark";
const apply = (dark: boolean) => { if (dark) root().dataset.theme = "dark"; else delete root().dataset.theme; };

/** Watches <html data-theme>, and follows a change made in another tab. */
function subscribe(changed: () => void) {
  const seen = new MutationObserver(changed);
  seen.observe(root(), { attributeFilter: ["data-theme"] });
  const other = (e: StorageEvent) => { if (e.key === "theme") apply(e.newValue === "dark"); };
  addEventListener("storage", other);
  return () => { seen.disconnect(); removeEventListener("storage", other); };
}

/** The saved choice is applied before first paint by the script in Intro.tsx. */
export function ThemeToggle() {
  const dark = useSyncExternalStore(subscribe, isDark, () => false);
  const toggle = () => {
    const next = !isDark();
    try { localStorage.theme = next ? "dark" : "light"; } catch {}
    if (document.startViewTransition && !matchMedia("(prefers-reduced-motion: reduce)").matches) document.startViewTransition(() => apply(next));
    else apply(next);
  };
  return (
    <button type="button" onClick={toggle} aria-label="Dark mode" aria-pressed={dark} title={dark ? "Switch to light" : "Switch to dark"} className="grid size-11 cursor-pointer place-items-center transition-colors hover:text-gold">
      <Moon className="moon" size={20} strokeWidth={1.4} /><Sun className="sun" size={20} strokeWidth={1.4} />
    </button>
  );
}
