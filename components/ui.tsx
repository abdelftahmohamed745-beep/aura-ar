"use client";

import { motion, useInView, useMotionValue, useSpring, useTransform, animate } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

/** سطر بيطلع من تحت قناع — الإحساس التحريري الأساسي في الموقع */
export function MaskLine({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -5% 0px" });
  return (
    <span ref={ref} className="block overflow-hidden pb-[0.06em]">
      <motion.span
        className={cn("block", className)}
        initial={{ y: "112%" }}
        animate={inView ? { y: "0%" } : { y: "112%" }}
        transition={{ duration: 0.9, delay, ease: EASE }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export function Reveal({
  children,
  delay = 0,
  y = 16,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

export function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-30px" });
  const v = useMotionValue(0);
  const text = useTransform(v, (n) => Math.round(n).toString());
  useEffect(() => {
    if (inView) animate(v, to, { duration: 1.4, ease: EASE });
  }, [inView, v, to]);
  return (
    <span ref={ref} className="num inline-block" dir="ltr">
      <motion.span>{text}</motion.span>
      {suffix}
    </span>
  );
}

export function Ticker({ items, className }: { items: string[]; className?: string }) {
  const row = [...items, ...items];
  return (
    <div className={cn("relative flex overflow-hidden border-y border-line", className)}>
      <div className="anim-ticker flex min-w-max items-center gap-8 py-2.5 hover:[animation-play-state:paused]">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-8">
            <span className="label !text-[10px] whitespace-nowrap">{t}</span>
            <span className="h-1 w-1 rotate-45 bg-accent" />
          </span>
        ))}
      </div>
    </div>
  );
}

/** رقم كبير بيعدّ + وصف — بيستخدم في صف الأرقام */
export function Stat({ value, label, suffix = "" }: { value: number; label: string; suffix?: string }) {
  return (
    <div className="border-t border-line pt-3">
      <p className="display text-4xl sm:text-5xl">
        <Counter to={value} suffix={suffix} />
      </p>
      <p className="label mt-2">{label}</p>
    </div>
  );
}

export function CopyText({ text, label = "نسخ" }: { text: string; label?: string }) {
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
    setTimeout(() => setDone(false), 1700);
  }
  return (
    <button
      onClick={copy}
      className={cn(
        "label border px-2.5 py-1.5 transition-colors",
        done ? "border-accent text-accent" : "border-line text-muted hover:border-ink hover:text-ink",
      )}
    >
      {done ? "تم النسخ" : label}
    </button>
  );
}
