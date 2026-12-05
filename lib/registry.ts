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
    slug: "shimmer-button",
    title: "زر متدرج بلمعة",
    category: "buttons",
    description: "زر بخلفية متدرجة ولمعة بيضاء تعبر الزر عند الوقوف عليه، مع ظل ملوّن ناعم.",
    tags: ["Tailwind", "CSS", "بدون مكتبات"],
    featured: true,
    prompt:
      "اعمل زر React بـ Tailwind: خلفية متدرجة من البنفسجي إلى السماوي، نص أبيض عريض، واستدارة كاملة. ضيف لمعة بيضاء شفافة تعبر الزر من اليمين للشمال في 700ms عند الـ hover باستخدام overflow-hidden و translate. وضيف ظل بنفسجي ناعم تحت الزر.",
    code: `export function ShimmerButton({ children }: { children: React.ReactNode }) {
  return (
    <button className="group relative overflow-hidden rounded-full bg-gradient-to-l from-violet-600 to-cyan-500 px-7 py-3 text-sm font-bold text-white shadow-[0_12px_40px_-14px_rgba(139,92,246,0.8)] transition hover:brightness-110">
      <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-l from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
      <span className="relative">{children}</span>
    </button>
  );
}`,
  },
  {
    slug: "magnetic-button",
    title: "زر مغناطيسي",
    category: "buttons",
    description: "الزر يتحرك ناحية المؤشر بنعومة ويرجع لمكانه لما تسيبه.",
    tags: ["Motion", "React"],
    featured: true,
    prompt:
      "اعمل زر مغناطيسي في React باستخدام framer-motion: استخدم useMotionValue و useSpring، واحسب إزاحة المؤشر عن مركز الزر في onPointerMove واضربها في 0.3، وارجع القيم لصفر في onPointerLeave. خلّي الحركة ناعمة (stiffness 200, damping 15).",
    code: `"use client";
import { motion, useMotionValue, useSpring } from "motion/react";
import { useRef } from "react";

export function MagneticButton({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLButtonElement>(null);
  const x = useSpring(useMotionValue(0), { stiffness: 200, damping: 15 });
  const y = useSpring(useMotionValue(0), { stiffness: 200, damping: 15 });

  return (
    <motion.button
      ref={ref}
      style={{ x, y }}
      onPointerMove={(e) => {
        const r = ref.current!.getBoundingClientRect();
        x.set((e.clientX - (r.left + r.width / 2)) * 0.3);
        y.set((e.clientY - (r.top + r.height / 2)) * 0.3);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
      className="rounded-full border border-white/15 bg-white/5 px-7 py-3 text-sm font-bold text-white backdrop-blur"
    >
      {children}
    </motion.button>
  );
}`,
  },
  {
    slug: "loading-button",
    title: "زر بحالة تحميل",
    category: "buttons",
    description: "الزر يتحول لسبينر وبعدين علامة صح، مع انتقال سلس بين الحالات.",
    tags: ["React", "AnimatePresence"],
    prompt:
      "اعمل زر React بحالات: idle و loading و done. لما تدوس عليه يتحول لسبينر دوّار وبعد 1.5 ثانية يظهر علامة صح خضراء، وبعدها يرجع لحالته الأصلية. استخدم AnimatePresence في framer-motion عشان الانتقال بين الأيقونات يكون ناعم، وخلّي الزر محتفظ بعرضه.",
    code: `"use client";
import { AnimatePresence, motion } from "motion/react";
import { Check, Loader2 } from "lucide-react";
import { useState } from "react";

type State = "idle" | "loading" | "done";

export function LoadingButton() {
  const [state, setState] = useState<State>("idle");

  async function run() {
    setState("loading");
    await new Promise((r) => setTimeout(r, 1500));
    setState("done");
    setTimeout(() => setState("idle"), 1800);
  }

  return (
    <button
      onClick={run}
      disabled={state !== "idle"}
      className="inline-flex h-11 w-44 items-center justify-center gap-2 rounded-full bg-white text-sm font-bold text-neutral-900 transition hover:bg-neutral-200 disabled:opacity-90"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={state}
          initial={{ y: 8, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -8, opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="flex items-center gap-2"
        >
          {state === "idle" && "احجز الآن"}
          {state === "loading" && <Loader2 className="h-4 w-4 animate-spin" />}
          {state === "done" && (
            <>
              <Check className="h-4 w-4 text-emerald-600" /> تم الحجز
            </>
          )}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}`,
  },
  {
    slug: "glow-card",
    title: "كارت بتوهج يتبع المؤشر",
    category: "cards",
    description: "كارت زجاجي فيه بقعة ضوء بتتحرك مع الماوس وحدود بتلمع.",
    tags: ["Tailwind", "CSS vars"],
    featured: true,
    prompt:
      "اعمل كارت React بـ Tailwind: خلفية شبه شفافة مع blur، حدود رقيقة، واستدارة كبيرة. في onMouseMove احسب إحداثيات المؤشر داخل الكارت وخزّنها في CSS variables (--x و --y)، وارسم radial-gradient بقطر 250px عند النقطة دي بلون بنفسجي شفاف. خلّي التوهج يظهر بنعومة في 300ms.",
    code: `"use client";
import { useRef } from "react";

export function GlowCard() {
  const ref = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={ref}
      onMouseMove={(e) => {
        const r = ref.current!.getBoundingClientRect();
        ref.current!.style.setProperty("--x", (e.clientX - r.left) + "px");
        ref.current!.style.setProperty("--y", (e.clientY - r.top) + "px");
      }}
      className="group relative w-72 overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl"
    >
      <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 bg-[radial-gradient(250px_circle_at_var(--x)_var(--y),rgba(139,92,246,0.28),transparent_70%)]" />
      <h3 className="relative text-lg font-bold text-white">سعر ثابت</h3>
      <p className="relative mt-2 text-sm leading-6 text-white/60">
        من غير عمولة على الحجوزات، وتقدر تلغي في أي وقت.
      </p>
    </div>
  );
}`,
  },
  {
    slug: "tilt-card",
    title: "كارت ثلاثي الأبعاد",
    category: "cards",
    description: "الكارت يميل في اتجاه الماوس بمنظور 3D ويرجع لمكانه بهدوء.",
    tags: ["Motion", "3D"],
    prompt:
      "اعمل كارت React بميلان ثلاثي الأبعاد: في onMouseMove احسب موضع المؤشر نسبة لعرض وارتفاع الكارت، وطبّق rotateX و rotateY بقيمة أقصاها 12 درجة مع perspective 900px. استخدم useSpring في framer-motion عشان الحركة تبقى ناعمة، وارجع القيم صفر في onPointerLeave.",
    code: `"use client";
import { motion, useMotionValue, useSpring } from "motion/react";
import { useRef } from "react";

export function TiltCard() {
  const ref = useRef<HTMLDivElement>(null);
  const rx = useSpring(useMotionValue(0), { stiffness: 180, damping: 18 });
  const ry = useSpring(useMotionValue(0), { stiffness: 180, damping: 18 });

  return (
    <motion.div
      ref={ref}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      onPointerMove={(e) => {
        const r = ref.current!.getBoundingClientRect();
        ry.set(((e.clientX - r.left) / r.width - 0.5) * 14);
        rx.set(-((e.clientY - r.top) / r.height - 0.5) * 14);
      }}
      onPointerLeave={() => {
        rx.set(0);
        ry.set(0);
      }}
      className="w-72 rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 to-white/[0.02] p-6"
    >
      <p className="text-sm text-white/60">لوحة التحكم</p>
      <p className="mt-2 text-3xl font-black text-white">+38%</p>
    </motion.div>
  );
}`,
  },
  {
    slug: "beam-card",
    title: "كارت بحدود متحركة",
    category: "cards",
    description: "حدود الكارت فيها شعاع ضوء بيلف حول الحواف باستمرار.",
    tags: ["CSS", "conic-gradient"],
    prompt:
      "اعمل كارت React بحدود متحركة: حاوية overflow-hidden، وجواها عنصر مطلق بـ conic-gradient (من البنفسجي للسماوي) بقياس 200%، بيلف 360 درجة كل 5 ثواني بـ animation. فوقه طبقة تانية فيها المحتوى بخلفية غامقة، وبكده يبان شعاع لامع على الحدود بس.",
    code: `export function BeamCard({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative w-72 overflow-hidden rounded-3xl p-[1.5px]">
      <div className="absolute inset-[-50%] animate-[spin_5s_linear_infinite] bg-[conic-gradient(from_0deg,transparent_0%,#8b5cf6_25%,#22d3ee_50%,transparent_75%)]" />
      <div className="relative rounded-[22px] bg-neutral-950 p-6">
        <p className="text-xs font-semibold text-cyan-300">الخطة الاحترافية</p>
        <p className="mt-3 text-3xl font-black text-white">299 ج.م</p>
        <p className="mt-1 text-sm text-white/50">شهرياً — كل المزايا</p>
        {children}
      </div>
    </div>
  );
}`,
  },
  {
    slug: "spotlight-hero",
    title: "هيرو بشعاع ضوئي",
    category: "hero",
    description: "قسم افتتاحي فيه بقعة ضوء بتتبع الماوس فوق خلفية شبكية.",
    tags: ["Tailwind", "Pointer"],
    featured: true,
    prompt:
      "اعمل هيرو React بـ Tailwind: خلفية شبكية خفيفة (linear-gradient 64px) مع mask بيخففها من الأطراف، وعنوان كبير ونص فرعي وزرارين. ضيف طبقة radial-gradient بقطر 600px بتتحرك مع الماوس باستخدام onPointerMove و CSS variables، وخلّي التوهج بنفسجي شفاف.",
    code: `"use client";
import { useRef } from "react";

export function SpotlightHero() {
  const ref = useRef<HTMLDivElement>(null);

  return (
    <section
      ref={ref}
      onPointerMove={(e) => {
        const r = ref.current!.getBoundingClientRect();
        ref.current!.style.setProperty("--x", (e.clientX - r.left) + "px");
        ref.current!.style.setProperty("--y", (e.clientY - r.top) + "px");
      }}
      className="relative isolate flex min-h-[420px] flex-col items-center justify-center overflow-hidden rounded-3xl border border-white/10 bg-neutral-950 px-6 text-center"
    >
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:56px_56px]" />
      <div className="absolute inset-0 bg-[radial-gradient(600px_circle_at_var(--x,50%)_var(--y,30%),rgba(139,92,246,0.22),transparent_65%)]" />
      <h1 className="relative max-w-xl text-4xl font-black leading-tight text-white">
        ابني موقعك في ساعة
      </h1>
      <p className="relative mt-4 max-w-md text-sm leading-7 text-white/60">
        قوالب جاهزة، حركة ناعمة، وواجهة عربية من غير وجع.
      </p>
      <button className="relative mt-7 rounded-full bg-white px-6 py-3 text-sm font-bold text-neutral-900">
        ابدأ مجاناً
      </button>
    </section>
  );
}`,
  },
  {
    slug: "aurora-hero",
    title: "هيرو بخلفية شفق",
    category: "hero",
    description: "ثلاث بقع ضوء كبيرة بتتحرك ببطء ورا المحتوى وتعطي إحساس بالعمق.",
    tags: ["CSS", "keyframes"],
    prompt:
      "اعمل خلفية شفق في React بـ Tailwind: 3 عناصر دائرية كبيرة بـ blur 110px بألوان بنفسجي وسماوي ووردي، كل واحد بـ animation مختلف (18 ثانية، ease-in-out، infinite) بيحركها ويكبّرها شوية. حطهم absolute ورا المحتوى بـ overflow-hidden و opacity منخفض.",
    code: `export function AuroraHero({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative isolate overflow-hidden rounded-3xl bg-neutral-950 px-6 py-20">
      <div className="absolute -top-32 right-0 h-96 w-96 rounded-full bg-violet-600/35 blur-[110px] animate-[aurora_18s_ease-in-out_infinite]" />
      <div className="absolute -top-20 left-0 h-80 w-80 rounded-full bg-cyan-500/30 blur-[110px] animate-[aurora_22s_ease-in-out_infinite_-6s]" />
      <div className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-pink-500/25 blur-[120px] animate-[aurora_26s_ease-in-out_infinite_-11s]" />
      <div className="relative z-10 text-center">{children}</div>
      {/* @keyframes aurora في globals.css */}
    </div>
  );
}`,
  },
  {
    slug: "shimmer-heading",
    title: "عنوان متدرج متحرك",
    category: "text",
    description: "نص بتدرج لوني بيتحرك عليه باستمرار من غير ما يتقطع.",
    tags: ["Tailwind", "background-clip"],
    prompt:
      "اعمل عنوان React بتدرج متحرك: background-image linear-gradient بأربع درجات (بنفسجي، سماوي، وردي، بنفسجي)، background-clip: text مع لون شفاف، background-size 200%، وanimation بيحرك background-position من 0% لـ 200% في 4 ثواني بشكل خطي ومستمر.",
    code: `export function ShimmerHeading() {
  return (
    <h2 className="bg-[linear-gradient(100deg,#8b5cf6,#22d3ee_35%,#f472b6_55%,#8b5cf6_80%)] bg-[length:200%_auto] bg-clip-text text-4xl font-black leading-tight text-transparent animate-[shimmer_4s_linear_infinite]">
      تصميم عربي يستاهل يتشاف
    </h2>
  );
}`,
  },
  {
    slug: "typewriter-text",
    title: "نص بكتابة حرفية",
    category: "text",
    description: "النص بيتكتب حرف حرف بمؤشر ومكانش بيتحرك",
    tags: ["React", "Motion"],
    prompt:
      "اعمل مكوّن React بيكتب نص حرف حرف: state للعدد الظاهر من الحروف، useEffect بـ setInterval كل 60ms، ومؤشر شفاف بيلمع (blink). لما يخلص يفضل المؤشر يرمش. خلّي ارتفاع السطر ثابت عشان مفيش قفزة في التصميم.",
    code: `"use client";
import { useEffect, useState } from "react";

export function TypewriterText({ text }: { text: string }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (count >= text.length) return;
    const id = setTimeout(() => setCount((c) => c + 1), 60);
    return () => clearTimeout(id);
  }, [count, text]);

  return (
    <p className="min-h-[3rem] text-2xl font-bold text-white">
      {text.slice(0, count)}
      <span className="ms-0.5 inline-block h-6 w-[2px] animate-pulse bg-cyan-400 align-middle" />
    </p>
  );
}`,
  },
  {
    slug: "counter-stats",
    title: "عدّاد أرقام",
    category: "animation",
    description: "الأرقام بتعد لحد القيمة النهائية أول ما تظهر على الشاشة.",
    tags: ["Motion", "useInView"],
    prompt:
      "اعمل عدّاد React: استخدم useInView من framer-motion عشان يبدأ لما يظهر في الشاشة، و animate على useMotionValue من 0 للرقم المطلوب في 1.6 ثانية، واعرض القيمة بـ useTransform. ضيف لاحقة زي + أو %.",
    code: `"use client";
import { animate, motion, useInView, useMotionValue, useTransform } from "motion/react";
import { useEffect, useRef } from "react";

export function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const value = useMotionValue(0);
  const text = useTransform(value, (v) => Math.round(v).toString());

  useEffect(() => {
    if (inView) animate(value, to, { duration: 1.6, ease: [0.22, 1, 0.36, 1] });
  }, [inView, value, to]);

  return (
    <span ref={ref} className="text-5xl font-black tabular-nums text-white">
      <motion.span>{text}</motion.span>
      {suffix}
    </span>
  );
}`,
  },
  {
    slug: "infinite-marquee",
    title: "شريط لا نهائي",
    category: "animation",
    description: "شريط بيلف من غير نهاية، بيقف لما تحط الماوس عليه.",
    tags: ["CSS", "Tailwind"],
    prompt:
      "اعمل شريط لا نهائي بـ Tailwind: كرر العناصر مرتين جوا div بـ min-w-max، و animation translateX من 0 لـ -50% في 32 ثانية بشكل خطي ومستمر. ضيف mask-image بتخفف الأطراف، و group-hover:[animation-play-state:paused] عشان يقف عند الوقوف عليه.",
    code: `export function InfiniteMarquee({ items }: { items: string[] }) {
  const row = [...items, ...items];
  return (
    <div className="group relative flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_12%,#000_88%,transparent)]">
      <div className="flex min-w-max animate-[marquee_32s_linear_infinite] items-center gap-10 group-hover:[animation-play-state:paused]">
        {row.map((item, i) => (
          <span key={i} className="whitespace-nowrap text-sm text-white/50">
            {item}
          </span>
        ))}
      </div>
      {/* @keyframes marquee في globals.css */}
    </div>
  );
}`,
  },
  {
    slug: "animated-tabs",
    title: "تابس بمؤشر متحرك",
    category: "navigation",
    description: "المؤشر بينزلق من تاب لتاب بحركة سبرينج، مش بيختفي ويظهر.",
    tags: ["Motion", "layoutId"],
    featured: true,
    prompt:
      "اعمل تابس React: خلفية دوارة بيلزق على التاب النشط باستخدام layoutId في framer-motion، وانتقال سبرينج (stiffness 380, damping 32). المحتوى بيتغير بـ AnimatePresence مع fade و slide خفيف.",
    code: `"use client";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

const tabs = ["All", "Buttons", "Cards", "Motion"];

export function AnimatedTabs() {
  const [active, setActive] = useState(tabs[0]);

  return (
    <div className="w-full max-w-sm">
      <div className="flex gap-1 rounded-full border border-white/10 bg-white/5 p-1">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActive(tab)}
            className="relative flex-1 rounded-full px-4 py-2 text-xs font-semibold text-white/70"
          >
            {active === tab && (
              <motion.span
                layoutId="tab-pill"
                className="absolute inset-0 rounded-full bg-white"
                transition={{ type: "spring", stiffness: 380, damping: 32 }}
              />
            )}
            <span className={active === tab ? "relative text-neutral-900" : "relative"}>{tab}</span>
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.p
          key={active}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          className="mt-4 text-sm text-white/50"
        >
          محتوى قسم: {active}
        </motion.p>
      </AnimatePresence>
    </div>
  );
}`,
  },
  {
    slug: "floating-input",
    title: "حقل بليبل عائم",
    category: "forms",
    description: "الليبل بيطلع لفوق لما تكتب أو تركز، والحقل بيلمع.",
    tags: ["Tailwind", "Forms"],
    prompt:
      "اعمل حقل إدخال React بـ Tailwind: الليبل جوه الحقل، ولما الحقل يتركز أو يكون فيه نص بيطلع لفوق ويتصغر وياخد لون البراند. استخدم peer و peer-focus و peer-[:not(:placeholder-shown)] في Tailwind، وضيف حلقة توهج بنفسجية على الحقل عند التركيز.",
    code: `export function FloatingInput({ label, type = "text" }: { label: string; type?: string }) {
  return (
    <div className="relative w-72">
      <input
        id="field"
        type={type}
        placeholder=" "
        className="peer h-14 w-full rounded-2xl border border-white/10 bg-white/[0.03] px-4 pt-5 text-sm text-white outline-none transition focus:border-violet-400/60 focus:ring-4 focus:ring-violet-500/15"
      />
      <label
        htmlFor="field"
        className="pointer-events-none absolute start-4 top-1/2 -translate-y-1/2 text-sm text-white/40 transition-all peer-focus:top-3.5 peer-focus:text-[11px] peer-focus:text-violet-300 peer-[:not(:placeholder-shown)]:top-3.5 peer-[:not(:placeholder-shown)]:text-[11px]"
      >
        {label}
      </label>
    </div>
  );
}`,
  },
];

export const getComponent = (slug: string) => COMPONENTS.find((c) => c.slug === slug);

export const byCategory = (slug: string) => COMPONENTS.filter((c) => c.category === slug);
