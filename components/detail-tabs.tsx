"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Code2, Sparkles, Check } from "lucide-react";
import { CopyChip } from "@/components/code-block";
import { cn } from "@/lib/utils";
import { highlight } from "@/lib/highlight";

export function DetailTabs({ code, prompt }: { code: string; prompt: string; title?: string }) {
  const [tab, setTab] = useState<"code" | "prompt">("code");
  const lines = code.split("\n");

  return (
    <div className="overflow-hidden rounded-3xl border border-line bg-surface">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 py-3">
        <div className="flex gap-1 rounded-full border border-line bg-bg p-1">
          {[
            { id: "code" as const, label: "الكود", icon: Code2 },
            { id: "prompt" as const, label: "البرومبت", icon: Sparkles },
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={cn("relative rounded-full px-4 py-1.5 text-xs font-bold transition-colors", tab === t.id ? "text-bg" : "text-muted hover:text-ink")}
            >
              {tab === t.id && (
                <motion.span
                  layoutId="detail-tab"
                  className="absolute inset-0 -z-10 rounded-full bg-ink"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
              <span className="flex items-center gap-1.5">
                <t.icon className="h-3.5 w-3.5" /> {t.label}
              </span>
            </button>
          ))}
        </div>
        <CopyChip text={tab === "code" ? code : prompt} label={tab === "code" ? "نسخ الكود" : "نسخ البرومبت"} icon={tab === "code" ? "copy" : "prompt"} />
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={tab}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.22 }}
        >
          {tab === "code" ? (
            <div className="relative bg-[#0a0a12]">
              <pre dir="ltr" className="max-h-[560px] overflow-auto p-5 text-left text-[12.5px] leading-6">
                <code>
                  {lines.map((line, i) => (
                    <div key={i} className="flex gap-4">
                      <span className="w-6 shrink-0 select-none text-right text-white/20">{i + 1}</span>
                      <span className="whitespace-pre-wrap break-words text-white/80" dangerouslySetInnerHTML={{ __html: highlight(line) || "&nbsp;" }} />
                    </div>
                  ))}
                </code>
              </pre>
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#0a0a12] to-transparent" />
            </div>
          ) : (
            <div className="p-6">
              <p className="text-xs font-bold text-brand">برومبت جاهز — الصقه في أي مساعد ذكاء اصطناعي</p>
              <p className="mt-4 rounded-2xl border border-line bg-bg p-5 text-sm leading-8 text-muted">{prompt}</p>
              <ul className="mt-5 space-y-2 text-[11px] text-muted">
                {["بيوصف الحركة والتوقيت بالظبط", "بيحدد الألوان والمسافات والاستدارة", "بيشتغل مع Claude و ChatGPT وأي مساعد تاني"].map((t) => (
                  <li key={t} className="flex items-center gap-2">
                    <Check className="h-3.5 w-3.5 text-emerald-500" /> {t}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
