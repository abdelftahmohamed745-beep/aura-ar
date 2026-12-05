"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Search, X } from "lucide-react";
import { useSearchParams } from "next/navigation";
import type { ComponentItem } from "@/lib/registry";
import { CATEGORIES } from "@/lib/site";
import { ComponentCard } from "@/components/component-card";
import { cn } from "@/lib/utils";

export function BrowseClient({ items }: { items: ComponentItem[] }) {
  const params = useSearchParams();
  const initial = params.get("cat") ?? "all";
  const [cat, setCat] = useState(initial);
  const [q, setQ] = useState("");

  const filtered = useMemo(() => {
    return items.filter((it) => {
      const matchCat = cat === "all" || it.category === cat;
      const t = q.trim();
      const matchQ =
        !t ||
        it.title.includes(t) ||
        it.description.includes(t) ||
        it.tags.some((tag) => tag.toLowerCase().includes(t.toLowerCase()));
      return matchCat && matchQ;
    });
  }, [items, cat, q]);

  const tabs = [{ slug: "all", label: "الكل" }, ...CATEGORIES];

  return (
    <div>
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex min-w-0 flex-wrap gap-1.5 md:flex-1">
          {tabs.map((t) => {
            const active = cat === t.slug;
            return (
              <button
                key={t.slug}
                onClick={() => setCat(t.slug)}
                className={cn(
                  "relative rounded-full px-4 py-2 text-xs font-bold transition-colors",
                  active ? "text-bg" : "text-muted hover:text-ink",
                )}
              >
                {active && (
                  <motion.span
                    layoutId="cat-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-ink"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                {t.label}
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-64">
          <Search className="pointer-events-none absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="دوّر على مكوّن..."
            className="h-11 w-full rounded-full border border-line bg-surface ps-10 pe-10 text-sm outline-none transition placeholder:text-muted/70 focus:border-brand/50 focus:ring-4 focus:ring-brand/10"
          />
          {q && (
            <button onClick={() => setQ("")} className="absolute end-3 top-1/2 -translate-y-1/2 text-muted hover:text-ink" aria-label="مسح">
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      <p className="mt-5 text-xs text-muted">
        {filtered.length} مكوّن {cat !== "all" && `في ${CATEGORIES.find((c) => c.slug === cat)?.label}`}
      </p>

      <motion.div layout className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {filtered.map((item, i) => (
            <motion.div
              key={item.slug}
              layout
              initial={{ opacity: 0, y: 18, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.35, delay: Math.min(i * 0.03, 0.2) }}
              className="min-w-0"
            >
              <ComponentCard item={item} index={i} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {filtered.length === 0 && (
        <div className="mt-16 rounded-3xl border border-dashed border-line p-12 text-center">
          <p className="text-sm font-bold">مفيش نتايج للبحث ده</p>
          <p className="mt-2 text-xs text-muted">جرّب كلمة تانية أو اختار «الكل».</p>
        </div>
      )}
    </div>
  );
}
