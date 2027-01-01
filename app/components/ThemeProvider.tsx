"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import {
  applyTheme,
  getBootThemeIndex,
  pickRandomThemeIndex,
  stopThemeTransition,
  theme,
  transitionTheme,
} from "../theme";

type ThemeContextValue = {
  shuffleTheme: () => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);
const useIsomorphicLayoutEffect =
  typeof window === "undefined" ? useEffect : useLayoutEffect;

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [themeIndex, setThemeIndex] = useState(() =>
    typeof document === "undefined" ? 0 : getBootThemeIndex(),
  );
  const hasAppliedTheme = useRef(false);

  const shuffleTheme = useCallback(() => {
    setThemeIndex((current) => pickRandomThemeIndex(current));
  }, []);

  useIsomorphicLayoutEffect(() => {
    const pair = theme.themes[themeIndex];

    if (!hasAppliedTheme.current) {
      hasAppliedTheme.current = true;
      applyTheme(pair);
      return;
    }

    transitionTheme(pair);
    return () => stopThemeTransition();
  }, [themeIndex]);

  useEffect(() => {
    const pressedKeys = new Set<string>();
    let chordActive = false;

    function isTypingTarget(target: EventTarget | null) {
      return (
        target instanceof HTMLElement &&
        (target.isContentEditable ||
          target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT")
      );
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.metaKey || event.ctrlKey || event.altKey) {
        return;
      }

      if (isTypingTarget(event.target)) {
        return;
      }

      const key = event.key.toLowerCase();
      if (key !== "y" && key !== "b") {
        return;
      }

      pressedKeys.add(key);

      if (pressedKeys.has("y") && pressedKeys.has("b") && !chordActive) {
        chordActive = true;
        event.preventDefault();
        shuffleTheme();
      }
    }

    function onKeyUp(event: KeyboardEvent) {
      const key = event.key.toLowerCase();
      pressedKeys.delete(key);

      if (!pressedKeys.has("y") || !pressedKeys.has("b")) {
        chordActive = false;
      }
    }

    function onBlur() {
      pressedKeys.clear();
      chordActive = false;
    }

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    window.addEventListener("blur", onBlur);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      window.removeEventListener("blur", onBlur);
    };
  }, [shuffleTheme]);

  const value = useMemo(() => ({ shuffleTheme }), [shuffleTheme]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error("useTheme must be used within ThemeProvider");
  }

  return context;
}
