import { useSyncExternalStore } from "react";

type Theme = "light" | "dark";
const THEME_KEY = "connecteo-theme";
const CHANGE_EVENT = "connecteo-theme-change";

function readTheme(): Theme {
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

function subscribe(callback: () => void) {
  function syncStorage(event: StorageEvent) {
    if (event.key !== THEME_KEY && event.key !== null) return;
    document.documentElement.dataset.theme = event.newValue === "dark" ? "dark" : "light";
    callback();
  }
  window.addEventListener(CHANGE_EVENT, callback);
  window.addEventListener("storage", syncStorage);
  return () => {
    window.removeEventListener(CHANGE_EVENT, callback);
    window.removeEventListener("storage", syncStorage);
  };
}

export function useTheme() {
  const theme = useSyncExternalStore(subscribe, readTheme, () => "light" as Theme);
  function toggleTheme() {
    const next = readTheme() === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem(THEME_KEY, next); } catch { /* Le thème fonctionne sans stockage. */ }
    window.dispatchEvent(new Event(CHANGE_EVENT));
  }
  return { theme, toggleTheme };
}
