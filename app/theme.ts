import type { CSSProperties } from "react";

export type ThemePair = {
  /** Label for identifying this pair. Unused by the site. */
  tag?: string;
  background: string;
  text: string;
};

export const theme = {
  /**
   * Add background/text color pairs here.
   * A random pair is chosen on each visit.
   * `tag` is only a label so you can tell the pairs apart.
   * Omit it and one is generated from the colors, e.g. "blue-on-black".
   */
  themes: withThemeTags([
    // f1 themes
    { tag: "scuderia-ferrari", background: "#F91001", text: "#FFFFFF" },
    { tag: "red-bull-racing", background: "#122047", text: "#FFC907" },
    { tag: "mercedes-amg", background: "#111111", text: "#00cfc8" },
    { tag: "aston-martin", background: "#013530", text: "#ecfc03" },
    
    // light on dark
    { tag: "white-on-navy", background: "#222A46", text: "#FFFFFF" },
    { tag: "mint-on-forest", background: "#14201a", text: "#e4efe6" },
    { tag: "ice-on-charcoal", background: "#141820", text: "#dce4ee" },
    { tag: "white-on-maroon", background: "#770000", text: "#ffffff" },
    { tag: "gold-on-gray", background: "#525252", text: "#f6d19a" },
    { tag: "cream-on-espresso", background: "#2B1D17", text: "#F3E6D3" },
    { tag: "peach-on-plum", background: "#2E1A36", text: "#FFD9C2" },
    { tag: "sky-on-midnight", background: "#0D1B2A", text: "#B8DCF5" },
    { tag: "butter-on-teal", background: "#0F3D3E", text: "#FBE8A6" },
    { tag: "blush-on-wine", background: "#4A1528", text: "#F9DCE3" },
    { tag: "lime-on-graphite", background: "#1F2124", text: "#D4F08C" },
    { tag: "lavender-on-indigo", background: "#241F4D", text: "#DDD6FA" },
    { tag: "sand-on-slate", background: "#2F3B45", text: "#F2E3C6" },
    { tag: "aqua-on-deep-sea", background: "#06333D", text: "#BFF0EA" },
    { tag: "apricot-on-cocoa", background: "#3B2418", text: "#FFC999" },
    { tag: "coral-on-navy", background: "#16213A", text: "#FF9E8A" },
    { tag: "mint-on-plum", background: "#321C3F", text: "#A8F0C6" },
    { tag: "gold-on-forest", background: "#163326", text: "#F2C66D" },
    { tag: "peach-on-teal", background: "#0E3B43", text: "#FFCBA4" },
    { tag: "lime-on-indigo", background: "#1E1B4B", text: "#CDEB8B" },
    { tag: "pink-on-charcoal", background: "#222226", text: "#FFA8C5" },

    // dark on light
    { tag: "black-on-white", background: "#ffffff", text: "#0a0a0a" },
    { tag: "navy-on-ice", background: "#e7eef3", text: "#1b2833" },
    { tag: "espresso-on-cream", background: "#F7F0E1", text: "#3A261C" },
    { tag: "forest-on-sage", background: "#DDE8D8", text: "#1E3D2B" },
    { tag: "plum-on-lilac", background: "#EDE4F5", text: "#3F1D5C" },
    { tag: "navy-on-butter", background: "#FCF0C2", text: "#1B2A5C" },
    { tag: "wine-on-blush", background: "#FBE4E6", text: "#6B1532" },
    { tag: "teal-on-mint", background: "#DDF4EC", text: "#0B4A46" },
    { tag: "rust-on-linen", background: "#F5EDE3", text: "#8A3210" },
    { tag: "cobalt-on-white", background: "#FFFFFF", text: "#1740B0" },
    { tag: "charcoal-on-peach", background: "#FFDDC7", text: "#2B2B2F" },
    { tag: "ink-on-sky", background: "#D8ECFA", text: "#10304F" },
    { tag: "maroon-on-sage", background: "#DCE6D2", text: "#6E1423" },
    { tag: "indigo-on-sand", background: "#F2E6CB", text: "#2E2A7A" },
    { tag: "navy-on-peach", background: "#FFE0CC", text: "#1F2A56" },
    { tag: "plum-on-mint", background: "#DCF2E6", text: "#4B1D52" },
  ]),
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

function withThemeTags(pairs: ThemePair[]): ThemePair[] {
  const used = new Map<string, number>();

  return pairs.map((pair) => {
    const base = pair.tag?.trim() || deriveThemeTag(pair);
    const count = used.get(base) ?? 0;
    used.set(base, count + 1);

    return {
      ...pair,
      tag: count === 0 ? base : `${base}-${count + 1}`,
    };
  });
}

function deriveThemeTag(pair: Pick<ThemePair, "background" | "text">) {
  return `${nameColor(pair.text)}-on-${nameColor(pair.background)}`;
}

function nameColor(color: string) {
  const { red, green, blue } = parseColor(color);
  const { h, s, l } = rgbToHsl(red, green, blue);

  if (l <= 0.08) {
    return "black";
  }

  if (l >= 0.94 && s < 0.2) {
    return "white";
  }

  if (s < 0.12) {
    if (l < 0.25) {
      return "charcoal";
    }
    if (l < 0.45) {
      return "gray";
    }
    if (l < 0.82) {
      return "silver";
    }
    return "light-gray";
  }

  const hue = hueName(h);

  if (hue === "blue" && l <= 0.12) {
    return "charcoal";
  }
  if (hue === "blue" && l < 0.28) {
    return "navy";
  }
  if (hue === "red" && l < 0.3) {
    return "maroon";
  }
  if (hue === "green" && l < 0.25) {
    return "forest";
  }
  if (l < 0.25) {
    return `dark-${hue}`;
  }
  if (l > 0.82) {
    if (hue === "green") {
      return "mint";
    }
    if (hue === "blue" || hue === "cyan") {
      return "ice";
    }
    return `light-${hue}`;
  }
  if ((hue === "orange" || hue === "yellow") && l > 0.68) {
    return "gold";
  }

  return hue;
}

function hueName(h: number) {
  if (h < 15 || h >= 345) {
    return "red";
  }
  if (h < 45) {
    return "orange";
  }
  if (h < 70) {
    return "yellow";
  }
  if (h < 160) {
    return "green";
  }
  if (h < 200) {
    return "cyan";
  }
  if (h < 255) {
    return "blue";
  }
  if (h < 290) {
    return "purple";
  }
  return "pink";
}

function rgbToHsl(red: number, green: number, blue: number) {
  const r = red / 255;
  const g = green / 255;
  const b = blue / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;
  const d = max - min;
  let h = 0;
  let s = 0;

  if (d) {
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);

    switch (max) {
      case r:
        h = (g - b) / d + (g < b ? 6 : 0);
        break;
      case g:
        h = (b - r) / d + 2;
        break;
      default:
        h = (r - g) / d + 4;
    }

    h *= 60;
  }

  return { h, s, l };
}

export function getTextOpacities() {
  const primaryOpacity = clampOpacity(theme.text.primaryOpacity);
  const secondaryOpacity = clampOpacity(
    primaryOpacity * theme.text.secondaryScale,
  );

  return { primaryOpacity, secondaryOpacity };
}

export function getThemeCssVars(pair: ThemePair): CSSProperties {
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

export function pickRandomThemeIndex(currentIndex?: number) {
  if (theme.themes.length <= 1) {
    return 0;
  }

  if (currentIndex === undefined) {
    return Math.floor(Math.random() * theme.themes.length);
  }

  let nextIndex = currentIndex;
  while (nextIndex === currentIndex) {
    nextIndex = Math.floor(Math.random() * theme.themes.length);
  }

  return nextIndex;
}

export function getBootThemeIndex() {
  const index = Number(document.documentElement.dataset.themeIndex);

  if (
    Number.isInteger(index) &&
    index >= 0 &&
    index < theme.themes.length
  ) {
    return index;
  }

  return pickRandomThemeIndex();
}

export function getThemeBootScript() {
  const payload = theme.themes.map((pair) => ({
    background: pair.background,
    text: pair.text,
    colorScheme: isDarkColor(pair.background) ? "dark" : "light",
  }));

  return `(function(){try{var themes=${JSON.stringify(payload)};var i=Math.floor(Math.random()*themes.length);var t=themes[i];var r=document.documentElement;r.dataset.themeIndex=String(i);r.style.setProperty("--background",t.background);r.style.setProperty("--foreground",t.text);r.style.setProperty("--accent",t.text);r.style.colorScheme=t.colorScheme;}catch(e){}})();`;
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
    background:
      styles.getPropertyValue("--background").trim() || theme.themes[0].background,
    text: styles.getPropertyValue("--foreground").trim() || theme.themes[0].text,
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
