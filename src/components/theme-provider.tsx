"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { getStorageItem, setStorageItem } from "@/lib/storage";
import {
  THEME_KEY,
  THEME_LEGACY_KEYS,
  applyResolvedTheme,
  getSystemTheme,
  isThemePreference,
  resolveTheme,
  type ResolvedTheme,
  type ThemePreference,
} from "@/lib/theme";

type ThemeContextValue = {
  preference: ThemePreference;
  resolved: ResolvedTheme;
  setPreference: (preference: ThemePreference) => void;
  toggleResolved: () => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [preference, setPreferenceState] = useState<ThemePreference>("system");
  const [resolved, setResolved] = useState<ResolvedTheme>("light");

  useEffect(() => {
    const stored = getStorageItem(THEME_KEY, THEME_LEGACY_KEYS);
    const next = isThemePreference(stored) ? stored : "system";
    setPreferenceState(next);
    const theme = resolveTheme(next);
    setResolved(theme);
    applyResolvedTheme(theme);
  }, []);

  useEffect(() => {
    if (preference !== "system") return;
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const sync = () => {
      const theme = getSystemTheme();
      setResolved(theme);
      applyResolvedTheme(theme);
    };
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, [preference]);

  const setPreference = useCallback((next: ThemePreference) => {
    setPreferenceState(next);
    setStorageItem(THEME_KEY, next, THEME_LEGACY_KEYS);
    const theme = resolveTheme(next);
    setResolved(theme);
    applyResolvedTheme(theme);
  }, []);

  const toggleResolved = useCallback(() => {
    setPreference(resolved === "dark" ? "light" : "dark");
  }, [resolved, setPreference]);

  const value = useMemo(
    () => ({ preference, resolved, setPreference, toggleResolved }),
    [preference, resolved, setPreference, toggleResolved],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const value = useContext(ThemeContext);
  if (!value) throw new Error("useTheme must be used within ThemeProvider");
  return value;
}
