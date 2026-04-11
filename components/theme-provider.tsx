"use client";

import * as React from "react";

type Theme = "light" | "dark" | "system";

type ThemeProviderProps = {
  children: React.ReactNode;
  attribute?: "class" | "data-theme";
  defaultTheme?: Theme;
  enableSystem?: boolean;
  disableTransitionOnChange?: boolean;
};

type ThemeContextValue = {
  theme: Theme;
  resolvedTheme: "light" | "dark";
  setTheme: (theme: Theme) => void;
};

const ThemeContext = React.createContext<ThemeContextValue | undefined>(
  undefined,
);

function resolveTheme(theme: Theme, enableSystem: boolean): "light" | "dark" {
  if (theme === "system" && enableSystem) {
    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }
  return theme === "dark" ? "dark" : "light";
}

export function ThemeProvider({
  children,
  attribute = "class",
  defaultTheme = "system",
  enableSystem = true,
  disableTransitionOnChange = false,
}: ThemeProviderProps) {
  const [theme, setThemeState] = React.useState<Theme>(defaultTheme);
  const [resolvedTheme, setResolvedTheme] = React.useState<"light" | "dark">(
    "light",
  );

  React.useEffect(() => {
    const stored = window.localStorage.getItem("theme") as Theme | null;
    const nextTheme = stored ?? defaultTheme;
    setThemeState(nextTheme);
  }, [defaultTheme]);

  React.useEffect(() => {
    const applyTheme = () => {
      const nextResolved = resolveTheme(theme, enableSystem);
      setResolvedTheme(nextResolved);

      const root = document.documentElement;

      if (disableTransitionOnChange) {
        const style = document.createElement("style");
        style.appendChild(
          document.createTextNode("* { transition: none !important; }"),
        );
        document.head.appendChild(style);
        // Force browser to flush style changes before removal.
        window.getComputedStyle(document.body);
        setTimeout(() => {
          document.head.removeChild(style);
        }, 0);
      }

      if (attribute === "class") {
        root.classList.remove("light", "dark");
        root.classList.add(nextResolved);
      } else {
        root.setAttribute(attribute, nextResolved);
      }
    };

    applyTheme();

    if (!enableSystem || theme !== "system") {
      return;
    }

    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const listener = () => applyTheme();
    media.addEventListener("change", listener);

    return () => media.removeEventListener("change", listener);
  }, [attribute, disableTransitionOnChange, enableSystem, theme]);

  const setTheme = React.useCallback((nextTheme: Theme) => {
    setThemeState(nextTheme);
    window.localStorage.setItem("theme", nextTheme);
  }, []);

  return (
    <ThemeContext.Provider value={{ theme, resolvedTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = React.useContext(ThemeContext);

  if (!context) {
    return {
      theme: "system" as Theme,
      resolvedTheme: "light" as const,
      setTheme: () => {},
    };
  }

  return context;
}
