import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
  type JSX
} from "react";

export type ThemeMode = "light" | "dark";

type ThemeContextValue = {
  theme: ThemeMode;
  toggleTheme: () => void;
};

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

// index.html has a small script that does the same as readSavedTheme() ?? readSystemTheme()
// before the page is drawn, so dark-mode visitors don't see a white flash. Keep the two in step.
const STORAGE_KEY = "theme";
const DARK_QUERY = "(prefers-color-scheme: dark)";

// Browsers can refuse access to storage (e.g. when site data is blocked) and throw.
// Then the theme still works; it just isn't remembered.
function readSavedTheme(): ThemeMode | null {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved === "light" || saved === "dark" ? saved : null;
  } catch {
    return null;
  }
}

function saveTheme(theme: ThemeMode): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // Not remembered for the next visit; nothing else to do.
  }
}

function readSystemTheme(): ThemeMode {
  return window.matchMedia(DARK_QUERY).matches ? "dark" : "light";
}

// The site follows the system's light/dark setting, until the visitor picks one with the
// toggle. That choice is saved and wins from then on.
export function ThemeProvider({ children }: { children: ReactNode }): JSX.Element {
  const [savedTheme, setSavedTheme] = useState<ThemeMode | null>(readSavedTheme);
  const [systemTheme, setSystemTheme] = useState<ThemeMode>(readSystemTheme);
  const theme = savedTheme ?? systemTheme;
  const transitionTimeoutRef = useRef<number | null>(null);

  // Fade colours briefly while the theme switches, instead of jumping.
  const scheduleThemeTransition = () => {
    const root = document.documentElement;
    root.classList.add("theme-transition");
    if (transitionTimeoutRef.current !== null) {
      window.clearTimeout(transitionTimeoutRef.current);
    }
    transitionTimeoutRef.current = window.setTimeout(() => {
      root.classList.remove("theme-transition");
      transitionTimeoutRef.current = null;
    }, 300);
  };

  useEffect(() => {
    return () => {
      if (transitionTimeoutRef.current !== null) {
        window.clearTimeout(transitionTimeoutRef.current);
        transitionTimeoutRef.current = null;
      }
      document.documentElement.classList.remove("theme-transition");
    };
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  useEffect(() => {
    const mediaQuery = window.matchMedia(DARK_QUERY);
    const handleChange = (event: MediaQueryListEvent) => {
      if (savedTheme === null) {
        scheduleThemeTransition();
      }
      setSystemTheme(event.matches ? "dark" : "light");
    };
    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, [savedTheme]);

  const value = useMemo<ThemeContextValue>(
    () => ({
      theme,
      toggleTheme: () => {
        const next = theme === "dark" ? "light" : "dark";
        scheduleThemeTransition();
        saveTheme(next);
        setSavedTheme(next);
      },
    }),
    [theme],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return ctx;
}
