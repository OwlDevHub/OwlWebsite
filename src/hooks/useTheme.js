import { useSyncExternalStore } from "react";

/**
 * Shared theme store.
 *
 * The theme lives on <html class="light"> plus localStorage, so any component
 * (Header, CommandPalette, ...) can read and change it and stay in sync.
 */

const listeners = new Set();

const getSnapshot = () => {
  if (typeof document === "undefined") return "dark";
  return document.documentElement.classList.contains("light") ? "light" : "dark";
};

const getServerSnapshot = () => "dark";

const subscribe = (listener) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

const emit = () => {
  listeners.forEach((listener) => listener());
};

export const applyTheme = (name) => {
  document.documentElement.classList.toggle("light", name === "light");
  localStorage.setItem("theme", name);
  emit();
};

export const toggleTheme = () => {
  applyTheme(getSnapshot() === "dark" ? "light" : "dark");
};

const useTheme = () => {
  const themeName = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  return {
    themeName,
    isDarkMode: themeName === "dark",
    applyTheme,
    toggleTheme,
  };
};

export default useTheme;
