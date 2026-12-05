"use client";

import Link from "next/link";
import { ArrowUpLeft } from "lucide-react";
import { PREVIEWS } from "@/components/previews";
import type { ComponentItem } from "@/lib/registry";
import { catLabel } from "@/lib/site";
import { cn } from "@/lib/utils";

export function PreviewStage({ slug, className }: { slug: string; className?: string }) {
  const P = PREVIEWS[slug];
  return (
    <div className={cn("relative flex min-h-[230px] w-full items-center justify-center overflow-hidden p-6", className)}>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(var(--line)_1px,transparent_1px)] bg-[size:18px_18px] opacity-70" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,var(--surface2),transparent_72%)]" />
      <div className="relative flex w-full justify-center">{P ? <P /> : null}</div>
    </div>
  );
}

export function ComponentCard({ item, index = 0 }: { item: ComponentItem; index?: number }) {
  return (
    <Link
      href={`/components/${item.slug}`}
      className="group relative flex flex-col overflow-hidden rounded-3xl border border-line bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-brand/40 hover:shadow-[0_30px_80px_-50px_var(--ring)]"
    >
      <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-brand3/70" />
          <span className="h-2 w-2 rounded-full bg-amber-400/70" />
          <span className="h-2 w-2 rounded-full bg-emerald-400/70" />
        </div>
        <span className="text-[10px] text-muted">{catLabel(item.category)}</span>
      </div>
      <PreviewStage slug={item.slug} />
      <div className="mt-auto flex items-start justify-between gap-3 border-t border-line p-4">
        <div className="min-w-0">
          <h3 className="truncate text-sm font-bold transition-colors group-hover:text-brand">{item.title}</h3>
          <p className="mt-1 truncate text-xs text-muted">{item.description}</p>
        </div>
        <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-line bg-bg text-muted transition-all group-hover:border-brand/40 group-hover:text-brand">
          <ArrowUpLeft className="h-3.5 w-3.5" />
        </span>
      </div>
    </Link>
  );
}
