"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useSearchParams } from "next/navigation";
import type { ComponentItem } from "@/lib/registry";
import { CATEGORIES, catLabel } from "@/lib/site";
import { cn } from "@/lib/utils";

export function BrowseList({ items }: { items: ComponentItem[] }) {
  const params = useSearchParams();
  const [cat, setCat] = useState(params.get("cat") ?? "all");

  const filtered = useMemo(() => (cat === "all" ? items : items.filter((i) => i.category === cat)), [items, cat]);
  const tabs = [{ slug: "all", label: "الكل" }, ...CATEGORIES];

  return (
    <div>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-y border-line py-3">
        {tabs.map((t) => {
          const n = t.slug === "all" ? items.length : items.filter((i) => i.category === t.slug).length;
          return (
            <button
              key={t.slug}
              onClick={() => setCat(t.slug)}
              className={cn(
                "group flex items-baseline gap-1.5 text-[13px] transition-colors",
                cat === t.slug ? "text-ink" : "text-muted hover:text-ink",
              )}
            >
              <span className={cn("relative", cat === t.slug && "after:absolute after:-bottom-0.5 after:start-0 after:h-px after:w-full after:bg-accent")}>
                {t.label}
              </span>
              <span className="num text-[9px] opacity-50">{String(n).padStart(2, "0")}</span>
            </button>
          );
        })}
      </div>

      <ul className="divide-y divide-line">
        <AnimatePresence mode="popLayout" initial={false}>
          {filtered.map((item, i) => {
            return (
              <motion.li
                key={item.slug}
                layout
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3, delay: Math.min(i * 0.02, 0.15) }}
              >
                <Link href={`/components/${item.slug}`} className="group grid grid-cols-[2.2rem_1fr] items-baseline gap-4 py-6 sm:grid-cols-[3rem_1fr_9rem] sm:gap-6">
                  <span className="num text-[11px] text-muted">{String(i + 1).padStart(2, "0")}</span>
                  <div className="min-w-0">
                    <h3 className="text-2xl font-semibold transition-transform duration-300 group-hover:-translate-x-1 group-hover:text-accent sm:text-[32px]">{item.title}</h3>
                    <p className="mt-1.5 text-[12.5px] leading-6 text-muted">{item.description}</p>
                    <p className="label mt-2 sm:hidden">{catLabel(item.category)}</p>
                  </div>
                  <span className="hidden items-center justify-end gap-3 sm:flex">
                    <span className="label">{catLabel(item.category)}</span>
                    <span className="text-muted transition-transform duration-300 group-hover:-translate-x-1 group-hover:text-accent">←</span>
                  </span>
                </Link>
              </motion.li>
            );
          })}
        </AnimatePresence>
      </ul>
      {filtered.length === 0 && <p className="py-16 text-center text-sm text-muted">مفيش مكوّنات في الفئة دي لسه.</p>}
    </div>
  );
}
