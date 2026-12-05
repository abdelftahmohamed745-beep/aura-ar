"use client";

import Link from "next/link";
import { PREVIEWS } from "@/components/previews";
import type { ComponentItem } from "@/lib/registry";
import { catLabel } from "@/lib/site";
import { cn } from "@/lib/utils";

export function PreviewPlate({ slug, className, zoom = false }: { slug: string; className?: string; zoom?: boolean }) {
  const P = PREVIEWS[slug];
  return (
    <div className={cn("relative flex min-h-[240px] w-full items-center justify-center overflow-hidden p-6 sm:min-h-[280px] sm:p-10", className)}>
      <div className="plate-dots pointer-events-none absolute inset-0 opacity-40" />
      <div className={cn("relative flex w-full justify-center", zoom ? "scale-[1.02] sm:scale-[1.28]" : "scale-[0.86]")}>{P ? <P /> : null}</div>
    </div>
  );
}

export function ComponentPlate({ item, index }: { item: ComponentItem; index: number }) {
  return (
    <Link href={`/components/${item.slug}`} className="group block border border-line bg-plate transition-colors hover:border-ink">
      <PreviewPlate slug={item.slug} />
      <div className="flex items-baseline gap-3 border-t border-line px-4 py-3">
        <span className="num text-[11px] text-muted">{String(index + 1).padStart(2, "0")}</span>
        <h3 className="text-[14px] font-semibold transition-colors group-hover:text-accent">{item.title}</h3>
        <span className="label ms-auto hidden sm:inline">{catLabel(item.category)}</span>
      </div>
    </Link>
  );
}
