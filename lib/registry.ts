export type ComponentItem = {
  slug: string;
  title: string;
  category: string;
  description: string;
  tags: string[];
  prompt: string;
  code: string;
  featured?: boolean;
};

export const COMPONENTS: ComponentItem[] = [
  {
    slug: "kinetic-headline",
    title: "عنوان بكلمات متبدّلة",
    category: "text",
    description: "كلمة واحدة في العنوان بتتبدل بكلمة تانية بحركة قناع، من غير ما السطر يتزحزح.",
    tags: ["React", "Motion"],
    featured: true,
    prompt:
      "اعمل عنوان React فيه كلمة متغيّرة: مصفوفة كلمات، كل 2.5 ثانية الكلمة الحالية تطلع لفوق وتختفي واللي بعدها تدخل من تحت، جوه حاوية overflow-hidden بارتفاع سطر ثابت عشان مفيش قفزة في التصميم. استخدم AnimatePresence mode=wait و motion.span بـ y من 100% لـ 0.",
    code: `"use client";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

const words = ["أسرع", "أنضف", "أرخص"];

export function KineticHeadline() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setI((n) => (n + 1) % words.length), 2400);
    return () => clearInterval(id);
  }, []);

  return (
    <h1 className="text-5xl font-extrabold leading-[1.1]">
      واجهة عربية{" "}
      <span className="inline-block h-[1.1em] overflow-hidden align-bottom text-red-700">
        <AnimatePresence mode="wait">
          <motion.span
            key={words[i]}
            className="block"
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            {words[i]}
          </motion.span>
        </AnimatePresence>
      </span>{" "}
      من أول مرة
    </h1>
  );
}`,
  },
  {
    slug: "ticker",
    title: "شريط متحرك",
    category: "animation",
    description: "شريط أفقي بيتحرك باستمرار وبيقف عند اللمس، للعروض أو التنبيهات.",
    tags: ["CSS", "Tailwind"],
    featured: true,
    prompt:
      "اعمل شريط متحرك في React بـ Tailwind: كرر العناصر مرتين جوه div بـ min-w-max، وحرّكه بـ animation translateX من 0 لـ -50% في 40 ثانية linear infinite. حط عليه حدود رقيقة فوق وتحت، وخلّيه يقف عند الـ hover بـ animation-play-state: paused. ضيف فاصل صغير معيّن الشكل بين كل عنصرين.",
    code: `const items = ["خصم 20% على الباقة السنوية", "تحديث جديد", "مكوّنات جديدة كل أسبوع"];

export function Ticker() {
  const row = [...items, ...items];
  return (
    <div className="flex overflow-hidden border-y border-neutral-300">
      <div className="flex min-w-max animate-[ticker_40s_linear_infinite] items-center gap-8 py-3 hover:[animation-play-state:paused]">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-8 text-xs tracking-widest">
            {t}
            <span className="h-1 w-1 rotate-45 bg-red-700" />
          </span>
        ))}
      </div>
    </div>
  );
}`,
  },
  {
    slug: "index-list",
    title: "قائمة مرقّمة",
    category: "navigation",
    description: "قائمة بأرقام كبيرة، الصف بيفتح ويلمع عند الوقوف عليه — بديل أنيق للكروت.",
    tags: ["React", "Editorial"],
    featured: true,
    prompt:
      "اعمل قائمة مرقّمة React: كل صف فيه رقم بخط mono صغير، عنوان كبير بخط display، ووصف قصير، وسهم في الطرف. عند الـ hover يظهر خط سفلي بلون البراند وتتحرك القائمة شوية لليسار. على الموبايل الصفوف تتكدس برقم فوق العنوان.",
    code: `const items = [
  { n: "01", title: "تصميم الواجهة", note: "هوية ومسارات" },
  { n: "02", title: "تطوير الواجهة", note: "React وTailwind" },
  { n: "03", title: "الحركة", note: "Motion وCSS" },
];

export function IndexList() {
  return (
    <ul className="divide-y divide-neutral-300 border-y border-neutral-300">
      {items.map((it) => (
        <li key={it.n}>
          <a href="#" className="group flex items-baseline gap-4 px-1 py-5 transition-transform duration-300 hover:-translate-x-1">
            <span className="font-mono text-xs text-neutral-500">{it.n}</span>
            <span className="text-2xl font-bold">{it.title}</span>
            <span className="ms-auto text-xs text-neutral-500">{it.note}</span>
            <span className="h-px w-6 bg-neutral-400 transition-all duration-300 group-hover:w-10 group-hover:bg-red-700" />
          </a>
        </li>
      ))}
    </ul>
  );
}`,
  },
  {
    slug: "product-card",
    title: "كارت منتج بحدود",
    category: "cards",
    description: "كارت بحدود صلبة وصورة بمساحة كبيرة، التفاصيل بتظهر عند الوقوف عليه.",
    tags: ["Tailwind", "Hover"],
    featured: true,
    prompt:
      "اعمل كارت منتج React: حدود 1px بلون غامق، بدون ظل ولا استدارة كبيرة، مساحة صورة بنسبة 4:5 بخلفية فاتحة، وتحتها الاسم والسعر بخط mono. ضيف زر بيظهر من تحت عند الـ hover بحركة translate، وخلّي الكارت كله يتحرك 2px لفوق.",
    code: `export function ProductCard() {
  return (
    <article className="group w-64 border border-neutral-800 bg-white">
      <div className="relative aspect-[4/5] overflow-hidden bg-neutral-100">
        <div className="absolute inset-0 bg-gradient-to-br from-neutral-200 to-neutral-300 transition-transform duration-500 group-hover:scale-105" />
        <button className="absolute inset-x-0 bottom-0 translate-y-full bg-neutral-900 py-2.5 text-xs font-bold text-white transition-transform duration-300 group-hover:translate-y-0">
          أضف للسلة
        </button>
      </div>
      <div className="flex items-baseline justify-between p-4">
        <h3 className="text-sm font-bold">قميص كتان</h3>
        <p className="font-mono text-xs">450 ج.م</p>
      </div>
    </article>
  );
}`,
  },
  {
    slug: "stats-row",
    title: "صف أرقام",
    category: "sections",
    description: "أرقام ضخمة بتعدّ لما تظهر، بخطوط فاصلة رقيقة وليبل صغير.",
    tags: ["Motion", "useInView"],
    prompt:
      "اعمل صف أرقام React: 3 أو 4 أعمدة بخط علوي رقيق، الرقم بخط display ضخم بيتعدّ من صفر لما يظهر في الشاشة (useInView + animate على useMotionValue)، وتحته ليبل صغير بحروف متباعدة. خلّي الأرقام tabular-nums واتجاهها ltr.",
    code: `"use client";
import { animate, motion, useInView, useMotionValue, useTransform } from "motion/react";
import { useEffect, useRef } from "react";

function Stat({ to, label }: { to: number; label: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const inView = useInView(ref, { once: true });
  const v = useMotionValue(0);
  const text = useTransform(v, (n) => Math.round(n).toString());

  useEffect(() => {
    if (inView) animate(v, to, { duration: 1.4 });
  }, [inView, v, to]);

  return (
    <div className="border-t border-neutral-300 pt-3">
      <p ref={ref} className="font-mono text-4xl tabular-nums" dir="ltr">
        <motion.span>{text}</motion.span>+
      </p>
      <p className="mt-2 text-[10px] tracking-widest text-neutral-500">{label}</p>
    </div>
  );
}

export function StatsRow() {
  return (
    <div className="grid grid-cols-3 gap-6">
      <Stat to={120} label="مكوّن" />
      <Stat to={38} label="دولة" />
      <Stat to={99} label="رضا" />
    </div>
  );
}`,
  },
  {
    slug: "stepper-form",
    title: "فورم بخطوات",
    category: "forms",
    description: "ثلاث خطوات بشريط تقدم، والانتقال بينهم بحركة أفقية.",
    tags: ["React", "Forms"],
    prompt:
      "اعمل فورم React من 3 خطوات: شريط تقدم فوق بثلاث شرطات بتتلوّن حسب الخطوة، والمحتوى بيتغير بحركة fade وslide أفقي. الزرار الأساسي بيتحول لـ تم الإرسال في الآخر. خلّي كل خطوة فيها حقل واحد بس، والحالة في useState واحد.",
    code: `"use client";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

const steps = ["الاسم", "البريد", "التأكيد"];

export function StepperForm() {
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);

  return (
    <div className="w-80">
      <div className="flex gap-1.5">
        {steps.map((_, i) => (
          <span key={i} className={"h-0.5 flex-1 " + (i <= step ? "bg-neutral-900" : "bg-neutral-300")} />
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -16 }}
          transition={{ duration: 0.25 }}
          className="mt-6"
        >
          <p className="text-[10px] tracking-widest text-neutral-500">
            خطوة {step + 1} من {steps.length}
          </p>
          <input
            placeholder={steps[step]}
            className="mt-2 w-full border-b border-neutral-300 bg-transparent py-2 text-lg outline-none focus:border-neutral-900"
          />
        </motion.div>
      </AnimatePresence>

      <button
        onClick={() => (step < 2 ? setStep(step + 1) : setDone(true))}
        className="mt-6 w-full bg-neutral-900 py-2.5 text-xs font-bold text-white"
      >
        {done ? "تم الإرسال" : step === 2 ? "إرسال" : "التالي"}
      </button>
    </div>
  );
}`,
  },
  {
    slug: "chart-card",
    title: "رسم بياني متحرك",
    category: "cards",
    description: "خط SVG بيرسم نفسه عند الظهور، بنقط وقيم ظاهرة.",
    tags: ["SVG", "Motion"],
    prompt:
      "اعمل كارت رسم بياني React: مسار SVG واحد بقيم ثابتة، بيرسم نفسه عند الظهور باستخدام strokeDasharray و strokeDashoffset مع animation. حط خط شبكة أفقي خفيف، وقيمة كبيرة فوق، وليبل صغير تحت. خلّي المسار متدرج اللون من البراند لشفاف.",
    code: `"use client";
import { motion } from "motion/react";

const points = "0,60 30,48 60,52 90,30 120,38 150,14 180,22";

export function ChartCard() {
  return (
    <div className="w-72 border border-neutral-300 p-4">
      <p className="text-[10px] tracking-widest text-neutral-500">الزيارات — 7 أيام</p>
      <p className="mt-1 font-mono text-3xl" dir="ltr">12,480</p>
      <svg viewBox="0 0 180 70" className="mt-4 w-full">
        <line x1="0" y1="60" x2="180" y2="60" stroke="currentColor" strokeOpacity="0.15" />
        <motion.polyline
          points={points}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease: "easeInOut" }}
        />
      </svg>
    </div>
  );
}`,
  },
  {
    slug: "editorial-accordion",
    title: "أكورديون تحريري",
    category: "sections",
    description: "أسئلة بخط كبير وفواصل رقيقة، بتفتح بسلاسة من غير صناديق.",
    tags: ["React", "Motion"],
    prompt:
      "اعمل أكورديون React بشكل تحريري: بدون كروت ولا خلفيات، بس فواصل رقيقة بين الصفوف. السؤال بخط كبير (18-20px)، والزرار بياخد عرض الصف كله، والإجابة بتفتح بحركة height من 0 لـ auto. الأيقونة زائد بتتحول لخط ناقص بلون البراند.",
    code: `"use client";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

const items = [
  { q: "المكوّنات مجانية؟", a: "أيوه، والكود مفتوح المصدر." },
  { q: "بتشتغل مع Next.js؟", a: "أي مشروع React بيشتغل." },
];

export function EditorialAccordion() {
  const [open, setOpen] = useState(0);
  return (
    <div className="divide-y divide-neutral-300 border-y border-neutral-300">
      {items.map((it, i) => (
        <div key={it.q}>
          <button
            onClick={() => setOpen(open === i ? -1 : i)}
            className="flex w-full items-center justify-between gap-4 py-4 text-start"
          >
            <span className="text-lg font-semibold">{it.q}</span>
            <span className="font-mono text-lg text-neutral-400">{open === i ? "−" : "+"}</span>
          </button>
          <AnimatePresence initial={false}>
            {open === i && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <p className="pb-4 text-sm leading-7 text-neutral-600">{it.a}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}`,
  },
];

export const getComponent = (slug: string) => COMPONENTS.find((c) => c.slug === slug);
export const byCategory = (slug: string) => COMPONENTS.filter((c) => c.category === slug);
