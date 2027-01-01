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
  isValidThemeIndex,
  persistThemeIndex,
  pickRandomThemeIndex,
  stopThemeTransition,
  THEME_STORAGE_KEY,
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
    persistThemeIndex(themeIndex);

    if (!hasAppliedTheme.current) {
      hasAppliedTheme.current = true;
      applyTheme(pair);
      return;
    }

    transitionTheme(pair);
    return () => stopThemeTransition();
  }, [themeIndex]);

  useEffect(() => {
    function onStorage(event: StorageEvent) {
      if (event.key !== THEME_STORAGE_KEY || event.newValue === null) {
        return;
      }

      const nextIndex = Number(event.newValue);
      if (!isValidThemeIndex(nextIndex)) {
        return;
      }

      setThemeIndex(nextIndex);
    }

    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  useEffect(() => {
    let pointerStart: { x: number; y: number } | null = null;

    function isThemeLockedTarget(target: Element) {
      return Boolean(
        target.closest(
          "a, button, input, textarea, select, nextjs-portal, [data-theme-lock]",
        ),
      );
    }

    function onPointerDown(event: PointerEvent) {
      pointerStart = { x: event.clientX, y: event.clientY };
    }

    function onPointerUp(event: PointerEvent) {
      if (event.pointerType === "mouse" && event.button !== 0) {
        pointerStart = null;
        return;
      }

      if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) {
        pointerStart = null;
        return;
      }

      if (pointerStart) {
        const dx = event.clientX - pointerStart.x;
        const dy = event.clientY - pointerStart.y;
        pointerStart = null;

        if (dx * dx + dy * dy > 100) {
          return;
        }
      }

      const target = event.target;
      if (!(target instanceof Element) || isThemeLockedTarget(target)) {
        return;
      }

      shuffleTheme();
    }

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("pointerup", onPointerUp);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("pointerup", onPointerUp);
    };
  }, [shuffleTheme]);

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
