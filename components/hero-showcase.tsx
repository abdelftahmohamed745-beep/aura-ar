"use client";

import { motion } from "motion/react";
import { Copy, Sparkles } from "lucide-react";
import { PreviewStage } from "@/components/component-card";

export function HeroShowcase() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto mt-14 max-w-4xl overflow-x-clip"
    >
      <div className="pointer-events-none absolute -inset-x-8 -top-8 bottom-6 rounded-[3rem] bg-brand/15 blur-3xl" />
      <div className="relative overflow-hidden rounded-[1.75rem] border border-line bg-surface shadow-[0_50px_140px_-70px_rgba(0,0,0,0.9)] backdrop-blur-xl">
        <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-brand3/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
          </div>
          <span className="rounded-full border border-line bg-bg/60 px-3 py-1 text-[10px] text-muted" dir="ltr">
            mokawwanat.dev/components
          </span>
          <span className="w-12" />
        </div>

        <div className="grid md:grid-cols-[1.35fr_1fr]">
          <div className="border-b border-line md:border-b-0 md:border-e">
            <PreviewStage slug="animated-tabs" className="min-h-[290px]" />
          </div>
          <div className="flex flex-col divide-y divide-line">
            <PreviewStage slug="shimmer-heading" className="min-h-[145px]" />
            <PreviewStage slug="loading-button" className="min-h-[145px]" />
          </div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.8, duration: 0.7 }}
        className="anim-float absolute -bottom-6 -start-4 hidden items-center gap-2 rounded-2xl border border-line bg-surface2 px-3.5 py-2.5 text-[11px] font-semibold shadow-xl backdrop-blur sm:flex"
      >
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-500">
          <Copy className="h-3 w-3" />
        </span>
        انسخ الكود في ثانية
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1, duration: 0.7 }}
        className="anim-float absolute -top-5 -end-3 hidden items-center gap-2 rounded-2xl border border-line bg-surface2 px-3.5 py-2.5 text-[11px] font-semibold shadow-xl backdrop-blur sm:flex"
        style={{ animationDelay: "-2.5s" }}
      >
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand/15 text-brand">
          <Sparkles className="h-3 w-3" />
        </span>
        برومبت جاهز مع كل مكوّن
      </motion.div>
    </motion.div>
  );
}
