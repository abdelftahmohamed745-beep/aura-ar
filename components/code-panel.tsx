"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CopyText } from "@/components/ui";
import { cn } from "@/lib/utils";

const RE =
  /("(?:[^"\\]|\\.)*")|(\/\/[^\n]*)|(&lt;\/?[A-Za-z][\w.]*)|\b(const|let|export|function|return|import|from|if|else|await|async|new|type|interface|default)\b|\b(\d+)\b/g;

function hl(line: string) {
  const esc = line.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  return esc.replace(RE, (m, str, com, tag, kw, num) => {
    if (str) return `<span class="text-[#c9a227]">${str}</span>`;
    if (com) return `<span class="opacity-40">${com}</span>`;
    if (tag) return `<span class="text-[#7fb7a3]">${tag}</span>`;
    if (kw) return `<span class="text-[#d9704f]">${kw}</span>`;
    if (num) return `<span class="text-[#9c8f78]">${num}</span>`;
    return m;
  });
}

export function CodePanel({ code, prompt }: { code: string; prompt: string }) {
  const [tab, setTab] = useState<"code" | "prompt">("code");
  const lines = code.split("\n");

  return (
    <div className="border border-line">
      <div className="flex items-center justify-between gap-3 border-b border-line px-3 py-2">
        <div className="flex gap-0">
          {(["code", "prompt"] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={cn(
                "label relative px-3 py-1.5 transition-colors",
                tab === t ? "text-ink" : "text-muted hover:text-ink",
              )}
            >
              {t === "code" ? "الكود" : "البرومبت"}
              {tab === t && <motion.span layoutId="cp-underline" className="absolute inset-x-2 -bottom-[9px] h-px bg-accent" />}
            </button>
          ))}
        </div>
        <CopyText text={tab === "code" ? code : prompt} label={tab === "code" ? "نسخ الكود" : "نسخ البرومبت"} />
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={tab}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2 }}
        >
          {tab === "code" ? (
            <pre dir="ltr" className="max-h-[420px] overflow-auto bg-[#12110d] p-4 text-left text-[12px] leading-[1.75] text-[#e6e0d2]">
              <code>
                {lines.map((line, i) => (
                  <div key={i} className="flex gap-4">
                    <span className="w-5 shrink-0 select-none text-right text-white/20">{i + 1}</span>
                    <span className="whitespace-pre-wrap break-words" dangerouslySetInnerHTML={{ __html: hl(line) || "&nbsp;" }} />
                  </div>
                ))}
              </code>
            </pre>
          ) : (
            <div className="bg-plate p-5">
              <p className="label">برومبت جاهز</p>
              <p className="mt-3 text-[13.5px] leading-8 text-ink/85">{prompt}</p>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
