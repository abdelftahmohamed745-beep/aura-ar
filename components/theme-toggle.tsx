"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/components/theme";

export function ThemeToggle() {
  const { theme, toggle } = useTheme();
  const dark = theme === "dark";
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? "وضع نهاري" : "وضع ليلي"}
      className="flex h-9 items-center gap-1.5 border border-line px-2.5 text-muted transition-colors hover:border-ink hover:text-ink"
    >
      {dark ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
      <span className="label !text-[9px]">{dark ? "نهاري" : "ليلي"}</span>
    </button>
  );
}
