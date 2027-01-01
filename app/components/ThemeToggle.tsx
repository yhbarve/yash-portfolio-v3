"use client";

import { useTheme } from "./ThemeProvider";

export default function ThemeToggle() {
  const { shuffleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={shuffleTheme}
      aria-label="Change theme"
      title="Change theme (Y+B)"
      className="inline-flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-full bg-secondary text-[12px] font-semibold leading-none text-background"
    >
      YB
    </button>
  );
}
