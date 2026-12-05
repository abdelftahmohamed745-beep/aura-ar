"use client";

import { AnimatePresence, animate, motion, useInView, useMotionValue, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/* 01 — عنوان بكلمات متبدّلة */
function KineticHeadlinePreview() {
  const words = ["أسرع", "أنضف", "أوضح"];
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((n) => (n + 1) % words.length), 2300);
    return () => clearInterval(id);
  }, [words.length]);

  return (
    <h3 className="display text-center text-3xl leading-[1.25] sm:text-4xl">
      واجهة عربية{" "}
      <span className="relative inline-block h-[1.15em] overflow-hidden align-bottom text-accent">
        <AnimatePresence mode="wait">
          <motion.span
            key={words[i]}
            className="block"
            initial={{ y: "105%" }}
            animate={{ y: 0 }}
            exit={{ y: "-105%" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            {words[i]}
          </motion.span>
        </AnimatePresence>
      </span>
      <br />
      من أول مرة
    </h3>
  );
}

/* 02 — شريط متحرك */
function TickerPreview() {
  const items = ["خصم ٢٠٪ على الباقة السنوية", "تحديث: ٨ مكوّنات جديدة", "دعم RTL كامل", "كود مفتوح المصدر"];
  const row = [...items, ...items];
  return (
    <div className="w-full overflow-hidden border-y border-line py-3">
      <div className="anim-ticker flex min-w-max items-center gap-8 hover:[animation-play-state:paused]">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-8">
            <span className="label whitespace-nowrap">{t}</span>
            <span className="h-1 w-1 rotate-45 bg-accent" />
          </span>
        ))}
      </div>
    </div>
  );
}

/* 03 — قائمة مرقّمة */
function IndexListPreview() {
  const items = [
    { n: "01", title: "تصميم الواجهة", note: "هوية ومسارات" },
    { n: "02", title: "تطوير الواجهة", note: "React وTailwind" },
    { n: "03", title: "الحركة", note: "Motion وCSS" },
  ];
  return (
    <ul className="w-full max-w-md divide-y divide-line border-y border-line">
      {items.map((it) => (
        <li key={it.n}>
          <div className="group flex cursor-pointer items-baseline gap-4 px-1 py-4 transition-transform duration-300 hover:-translate-x-1">
            <span className="num text-[11px] text-muted">{it.n}</span>
            <span className="text-xl font-semibold">{it.title}</span>
            <span className="label ms-auto hidden sm:inline">{it.note}</span>
            <span className="h-px w-6 bg-line transition-all duration-300 group-hover:w-10 group-hover:bg-accent" />
          </div>
        </li>
      ))}
    </ul>
  );
}

/* 04 — كارت منتج */
function ProductCardPreview() {
  return (
    <article className="group w-56 border border-ink/80 bg-plate">
      <div className="relative aspect-[4/5] overflow-hidden bg-[#e8e3d6] dark:bg-[#1a1714]">
        <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_30%_20%,#cfc7b4_0%,#e8e3d6_45%,#f6f2e8_100%)] dark:bg-[radial-gradient(120%_90%_at_30%_20%,#2a2520_0%,#1a1714_55%,#0f0d0b_100%)]" />
        <div className="absolute inset-x-6 bottom-6 top-8 border border-ink/10 dark:border-paper/10" />
        <button className="absolute inset-x-0 bottom-0 translate-y-full bg-ink py-2.5 text-[11px] font-medium text-paper transition-transform duration-300 group-hover:translate-y-0">
          أضف للسلة
        </button>
      </div>
      <div className="flex items-baseline justify-between p-3.5">
        <h3 className="text-[13px] font-semibold">قميص كتان</h3>
        <p className="num text-[11px] text-muted">450</p>
      </div>
    </article>
  );
}

/* 05 — صف أرقام */
function StatItem({ to, label }: { to: number; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: false, margin: "-20px" });
  const v = useMotionValue(0);
  const text = useTransform(v, (n) => Math.round(n).toString());
  useEffect(() => {
    if (inView) {
      v.set(0);
      animate(v, to, { duration: 1.3, ease: [0.22, 1, 0.36, 1] });
    }
  }, [inView, v, to]);
  return (
    <div ref={ref} className="border-t border-line pt-3">
      <p className="display text-3xl sm:text-4xl" dir="ltr">
        <motion.span>{text}</motion.span>
        <span className="text-accent">+</span>
      </p>
      <p className="label mt-1.5">{label}</p>
    </div>
  );
}

function StatsRowPreview() {
  return (
    <div className="grid w-full max-w-md grid-cols-3 gap-4">
      <StatItem to={120} label="مكوّن" />
      <StatItem to={38} label="دولة" />
      <StatItem to={99} label="رضا" />
    </div>
  );
}

/* 06 — فورم بخطوات */
function StepperFormPreview() {
  const steps = ["الاسم", "البريد", "التأكيد"];
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);
  return (
    <div className="w-full max-w-xs">
      <div className="flex gap-1.5">
        {steps.map((_, i) => (
          <span key={i} className={cn("h-0.5 flex-1 transition-colors", i <= step ? "bg-ink" : "bg-line")} />
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 14 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -14 }}
          transition={{ duration: 0.24 }}
          className="mt-5"
        >
          <p className="label">خطوة {step + 1} من {steps.length}</p>
          <input
            placeholder={steps[step]}
            className="mt-2 w-full border-b border-line bg-transparent py-2 text-base outline-none transition-colors placeholder:text-muted/60 focus:border-ink"
          />
        </motion.div>
      </AnimatePresence>
      <button
        onClick={() => (step < 2 ? setStep(step + 1) : setDone(true))}
        className="mt-5 w-full bg-ink py-2.5 text-[11px] font-medium text-paper transition-opacity hover:opacity-90"
      >
        {done ? "تم الإرسال" : step === 2 ? "إرسال" : "التالي"}
      </button>
    </div>
  );
}

/* 07 — رسم بياني */
function ChartCardPreview() {
  return (
    <div className="w-64 border border-line bg-plate p-4">
      <p className="label">الزيارات — ٧ أيام</p>
      <p className="num mt-1 text-2xl" dir="ltr">12,480</p>
      <svg viewBox="0 0 180 70" className="mt-4 w-full text-accent">
        <line x1="0" y1="62" x2="180" y2="62" stroke="currentColor" strokeOpacity="0.2" />
        <motion.polyline
          points="0,58 30,46 60,50 90,28 120,36 150,12 180,20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: false }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
        />
        <circle cx="150" cy="12" r="2.5" fill="currentColor" />
      </svg>
    </div>
  );
}

/* 08 — أكورديون تحريري */
function EditorialAccordionPreview() {
  const items = [
    { q: "المكوّنات مجانية؟", a: "أيوه، والكود مفتوح المصدر على جيت هوب." },
    { q: "بتشتغل مع Next.js؟", a: "أي مشروع React بيشتغل، من غير أي إعداد." },
    { q: "فيه دعم RTL؟", a: "المكتبة كلها مبنية RTL من الأساس." },
  ];
  const [open, setOpen] = useState(0);
  return (
    <div className="w-full max-w-md divide-y divide-line border-y border-line">
      {items.map((it, i) => (
        <div key={it.q}>
          <button onClick={() => setOpen(open === i ? -1 : i)} className="flex w-full items-center justify-between gap-4 py-3.5 text-start">
            <span className="text-base font-medium">{it.q}</span>
            <span className={cn("num text-lg transition-colors", open === i ? "text-accent" : "text-muted")}>
              {open === i ? "−" : "+"}
            </span>
          </button>
          <AnimatePresence initial={false}>
            {open === i && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden"
              >
                <p className="pb-4 text-[13px] leading-7 text-muted">{it.a}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}

export const FaqPreview = EditorialAccordionPreview;

export const PREVIEWS: Record<string, React.ComponentType> = {
  "kinetic-headline": KineticHeadlinePreview,
  ticker: TickerPreview,
  "index-list": IndexListPreview,
  "product-card": ProductCardPreview,
  "stats-row": StatsRowPreview,
  "stepper-form": StepperFormPreview,
  "chart-card": ChartCardPreview,
  "editorial-accordion": EditorialAccordionPreview,
};
