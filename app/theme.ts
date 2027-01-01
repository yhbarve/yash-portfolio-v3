import type { CSSProperties } from "react";

export type ThemePair = {
  background: string;
  text: string;
};

export const theme = {
  /**
   * Add background/text color pairs here.
   * The first pair is the default theme.
   */
  themes: [
    { background: "#ffffff", text: "#0a0a0a" },
    { background: "#0a0a0a", text: "#ededed" },
    { background: "#f4efe6", text: "#2b241c" },
    { background: "#e7eef3", text: "#1b2833" },
    { background: "#14201a", text: "#e4efe6" },
    { background: "#141820", text: "#dce4ee" },
  ] satisfies ThemePair[],
  transitionMs: 240,
  text: {
    /** Opacity of default/primary text. */
    primaryOpacity: 0.9,
    /**
     * Secondary text opacity relative to primary text.
     * 0.9 = 10% less; 1.1 = 10% more.
     */
    secondaryScale: 0.9,
  },
} as const;

function clampOpacity(value: number) {
  return Math.min(1, Math.max(0, value));
}

export function getTextOpacities() {
  const primaryOpacity = clampOpacity(theme.text.primaryOpacity);
  const secondaryOpacity = clampOpacity(
    primaryOpacity * theme.text.secondaryScale,
  );

  return { primaryOpacity, secondaryOpacity };
}

export function getDefaultTheme(): ThemePair {
  return theme.themes[0];
}

export function getThemeCssVars(
  pair: ThemePair = getDefaultTheme(),
): CSSProperties {
  const { primaryOpacity, secondaryOpacity } = getTextOpacities();

  return {
    "--background": pair.background,
    "--foreground": pair.text,
    "--accent": pair.text,
    "--text-primary-opacity": String(primaryOpacity),
    "--text-secondary-opacity": String(secondaryOpacity),
    "--theme-transition-duration": `${theme.transitionMs}ms`,
  } as CSSProperties;
}

export function pickRandomThemeIndex(currentIndex: number) {
  if (theme.themes.length <= 1) {
    return 0;
  }

  let nextIndex = currentIndex;
  while (nextIndex === currentIndex) {
    nextIndex = Math.floor(Math.random() * theme.themes.length);
  }

  return nextIndex;
}

let themeAnimationFrame = 0;

export function applyTheme(pair: ThemePair) {
  const root = document.documentElement;
  const vars = getThemeCssVars(pair);

  for (const [key, value] of Object.entries(vars)) {
    if (typeof value === "string") {
      root.style.setProperty(key, value);
    }
  }

  root.style.colorScheme = isDarkColor(pair.background) ? "dark" : "light";
}

export function transitionTheme(next: ThemePair) {
  cancelAnimationFrame(themeAnimationFrame);

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    applyTheme(next);
    return;
  }

  const from = readCurrentTheme();
  const start = performance.now();

  const tick = (now: number) => {
    const progress = Math.min(1, (now - start) / theme.transitionMs);
    const eased = 1 - (1 - progress) ** 3;

    applyTheme({
      background: mixColors(from.background, next.background, eased),
      text: mixColors(from.text, next.text, eased),
    });

    if (progress < 1) {
      themeAnimationFrame = requestAnimationFrame(tick);
    }
  };

  themeAnimationFrame = requestAnimationFrame(tick);
}

export function stopThemeTransition() {
  cancelAnimationFrame(themeAnimationFrame);
}

function readCurrentTheme(): ThemePair {
  const styles = getComputedStyle(document.documentElement);

  return {
    background: styles.getPropertyValue("--background").trim() || getDefaultTheme().background,
    text: styles.getPropertyValue("--foreground").trim() || getDefaultTheme().text,
  };
}

function mixColors(from: string, to: string, amount: number) {
  const start = parseColor(from);
  const end = parseColor(to);

  const red = Math.round(start.red + (end.red - start.red) * amount);
  const green = Math.round(start.green + (end.green - start.green) * amount);
  const blue = Math.round(start.blue + (end.blue - start.blue) * amount);

  return `rgb(${red} ${green} ${blue})`;
}

function parseColor(value: string) {
  const rgbMatch = value.match(
    /^rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)/i,
  );

  if (rgbMatch) {
    return {
      red: Number(rgbMatch[1]),
      green: Number(rgbMatch[2]),
      blue: Number(rgbMatch[3]),
    };
  }

  const hex = value.replace("#", "");
  const normalized =
    hex.length === 3
      ? hex
          .split("")
          .map((char) => char + char)
          .join("")
      : hex;

  return {
    red: Number.parseInt(normalized.slice(0, 2), 16),
    green: Number.parseInt(normalized.slice(2, 4), 16),
    blue: Number.parseInt(normalized.slice(4, 6), 16),
  };
}

function isDarkColor(color: string) {
  const { red, green, blue } = parseColor(color);
  return (red * 299 + green * 587 + blue * 114) / 1000 < 140;
}
