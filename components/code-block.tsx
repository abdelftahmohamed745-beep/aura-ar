"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, Copy, Sparkles, Code2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { highlight } from "@/lib/highlight";

export function CopyChip({ text, label, icon = "copy" }: { text: string; label: string; icon?: "copy" | "prompt" }) {
  const [done, setDone] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    setDone(true);
    setTimeout(() => setDone(false), 1900);
  }
  return (
    <button
      type="button"
      onClick={copy}
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[11px] font-bold transition",
        done
          ? "border-emerald-500/50 bg-emerald-500/10 text-emerald-500"
          : "border-line bg-surface text-muted hover:border-brand/40 hover:text-ink",
      )}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={done ? "done" : "idle"}
          initial={{ scale: 0.7, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.7, opacity: 0 }}
          transition={{ duration: 0.15 }}
          className="flex items-center gap-1.5"
        >
          {done ? <Check className="h-3.5 w-3.5" /> : icon === "prompt" ? <Sparkles className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
          {done ? "تم النسخ" : label}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}

export function CodeBlock({ code, title = "component.tsx" }: { code: string; title?: string }) {
  const lines = code.split("\n");
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-[#0a0a12]">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
          <span className="ms-3 flex items-center gap-1.5 text-[11px] text-white/40">
            <Code2 className="h-3 w-3" /> {title}
          </span>
        </div>
        <CopyChip text={code} label="نسخ الكود" />
      </div>
      <div className="relative">
        <pre dir="ltr" className="max-h-[520px] overflow-auto p-4 text-left text-[12.5px] leading-6">
          <code>
            {lines.map((line, i) => (
              <div key={i} className="flex gap-4">
                <span className="w-6 shrink-0 select-none text-right text-white/20">{i + 1}</span>
                <span className="whitespace-pre-wrap break-words text-white/80" dangerouslySetInnerHTML={{ __html: highlight(line) || "&nbsp;" }} />
              </div>
            ))}
          </code>
        </pre>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#0a0a12] to-transparent" />
      </div>
    </div>
  );
}
