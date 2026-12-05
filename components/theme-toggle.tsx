"use client";

import { motion } from "motion/react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/components/theme";
import { cn } from "@/lib/utils";

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, toggle } = useTheme();
  const dark = theme === "dark";
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? "الوضع النهاري" : "الوضع الليلي"}
      aria-pressed={dark}
      className={cn(
        "relative h-9 w-[68px] shrink-0 rounded-full border border-line bg-surface transition-colors hover:bg-surface2",
        className,
      )}
    >
      <span className="pointer-events-none absolute inset-0 flex items-center justify-between px-2.5 text-muted/70">
        <Moon className="h-3.5 w-3.5" />
        <Sun className="h-3.5 w-3.5" />
      </span>
      <motion.span
        animate={{ x: dark ? 0 : -34 }}
        transition={{ type: "spring", stiffness: 420, damping: 32 }}
        className={cn(
          "absolute start-1 top-1 flex h-7 w-7 items-center justify-center rounded-full text-white shadow-[0_4px_14px_-4px_rgba(0,0,0,.5)]",
          dark ? "bg-[linear-gradient(140deg,#6d4df6,#22d3ee)]" : "bg-[linear-gradient(140deg,#f59e0b,#f472b6)]",
        )}
      >
        <motion.span
          key={dark ? "moon" : "sun"}
          initial={{ rotate: -80, scale: 0.5, opacity: 0 }}
          animate={{ rotate: 0, scale: 1, opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="flex"
        >
          {dark ? <Moon className="h-3.5 w-3.5" /> : <Sun className="h-3.5 w-3.5" />}
        </motion.span>
      </motion.span>
    </button>
  );
}
