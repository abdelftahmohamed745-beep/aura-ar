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

  {
    slug: "icon-button",
    title: "زر أيقونة متوهج",
    category: "buttons",
    description: "زر دائري بأيقونة، بيطلع منه توهج بنفسجي عند الوقوف عليه.",
    tags: ["Tailwind", "Hover"],
    prompt:
      "اعمل زر أيقونة React بـ Tailwind: مربع 48px باستدارة كاملة، حدود رقيقة وخلفية شبه شفافة. جواه عنصر مطلق فيه blur بنفسجي بيظهر بـ opacity عند الـ hover، والأيقونة فوقه بـ relative. ضيف transition ناعم 300ms على الحدود والتوهج.",
    code: `import { Heart } from "lucide-react";

export function IconButton() {
  return (
    <button className="group relative grid h-12 w-12 place-items-center rounded-full border border-white/10 bg-white/5 text-white transition duration-300 hover:border-violet-400/50 hover:bg-white/10">
      <span className="absolute inset-0 rounded-full bg-violet-500/40 opacity-0 blur-xl transition duration-300 group-hover:opacity-100" />
      <Heart className="relative h-5 w-5" />
    </button>
  );
}`,
  },
  {
    slug: "split-button",
    title: "زر منقسم بقائمة",
    category: "buttons",
    description: "إجراء أساسي + سهم بيفتح قائمة خيارات تانية، في زر واحد.",
    tags: ["Tailwind", "Dropdown"],
    prompt:
      "اعمل زر منقسم React: حاوية flex باستدارة كاملة، الجزء الأول إجراء أساسي بخلفية متدرجة، والجزء التاني سهم بحد فاصل رقيق. لما تدوس السهم تفتح قائمة صغيرة بـ shadow وحدود، وتتقفل لما تدوس برة. خلّي القائمة absolute تحت الزر.",
    code: `"use client";
import { ChevronDown } from "lucide-react";
import { useState } from "react";

export function SplitButton() {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative inline-flex">
      <button className="rounded-s-full bg-gradient-to-l from-violet-600 to-cyan-500 px-5 py-2.5 text-sm font-bold text-white">
        نشر
      </button>
      <button
        onClick={() => setOpen((o) => !o)}
        aria-label="خيارات"
        className="rounded-e-full border-s border-white/20 bg-gradient-to-l from-violet-600 to-cyan-500 px-3 text-white"
      >
        <ChevronDown className="h-4 w-4" />
      </button>
      {open && (
        <ul className="absolute top-full mt-2 w-44 rounded-xl border border-white/10 bg-neutral-900 p-1 text-sm text-white shadow-xl">
          <li className="rounded-lg px-3 py-2 hover:bg-white/10">نشر وجدولة</li>
          <li className="rounded-lg px-3 py-2 hover:bg-white/10">حفظ كمسودة</li>
        </ul>
      )}
    </div>
  );
}`,
  },
  {
    slug: "stat-card",
    title: "كارت إحصائية",
    category: "cards",
    description: "رقم كبير + نسبة تغيّر + رسم أعمدة صغير، في كارت واحد.",
    tags: ["Tailwind", "Dashboard"],
    prompt:
      "اعمل كارت إحصائية React بـ Tailwind: عنوان صغير رمادي، رقم كبير عريض، شارة نسبة تغيّر خضراء بخلفية شفافة، وتحتهم 7 أعمدة صغيرة بارتفاعات مختلفة بتدرج بنفسجي-سماوي. خلّي الأعمدة flex-1 مع gap صغير وارتفاع الحاوية ثابت.",
    code: `const bars = [40, 65, 52, 78, 60, 90, 72];

export function StatCard() {
  return (
    <div className="w-64 rounded-3xl border border-white/10 bg-white/[0.04] p-5">
      <p className="text-xs text-white/50">الحجوزات هذا الأسبوع</p>
      <div className="mt-2 flex items-end gap-2">
        <p className="text-3xl font-black text-white">1,284</p>
        <span className="mb-1 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[11px] font-bold text-emerald-400">
          +12%
        </span>
      </div>
      <div className="mt-4 flex h-12 items-end gap-1">
        {bars.map((h, i) => (
          <span
            key={i}
            style={{ height: h + "%" }}
            className="flex-1 rounded-sm bg-gradient-to-t from-violet-600/80 to-cyan-400/80"
          />
        ))}
      </div>
    </div>
  );
}`,
  },
  {
    slug: "profile-card",
    title: "كارت بروفايل",
    category: "cards",
    description: "صورة بحلقة متدرجة، اسم ودور، وزرار متابعة بيتحوّل.",
    tags: ["React", "State"],
    prompt:
      "اعمل كارت بروفايل React: صورة دائرية حواليها حلقة متدرجة (padding + gradient)، اسم بخط عريض، ودور بلون باهت. تحتهم زرار متابعة بيتبدل بين حالتين: خلفية متدرجة «متابعة» وخلفية شفافة بحدود «تتابعه» مع تغيير النص عند الضغط.",
    code: `"use client";
import { useState } from "react";

export function ProfileCard() {
  const [following, setFollowing] = useState(false);

  return (
    <div className="w-64 rounded-3xl border border-white/10 bg-white/[0.04] p-6 text-center">
      <div className="mx-auto w-20 rounded-full bg-gradient-to-tr from-violet-500 to-cyan-400 p-[2px]">
        <div className="grid h-20 w-20 place-items-center rounded-full bg-neutral-900 text-xl font-black text-white">
          م
        </div>
      </div>
      <p className="mt-3 text-base font-bold text-white">محمود سامي</p>
      <p className="text-xs text-white/50">مطور واجهات — القاهرة</p>
      <button
        onClick={() => setFollowing((f) => !f)}
        className={
          following
            ? "mt-4 w-full rounded-full border border-white/15 py-2 text-xs font-bold text-white/70"
            : "mt-4 w-full rounded-full bg-gradient-to-l from-violet-600 to-cyan-500 py-2 text-xs font-bold text-white"
        }
      >
        {following ? "تتابعه" : "متابعة"}
      </button>
    </div>
  );
}`,
  },
  {
    slug: "testimonial-card",
    title: "كارت رأي عميل",
    category: "cards",
    description: "اقتباس بعلامة تنصيص كبيرة، نجوم، وصاحب الرأي في سطر.",
    tags: ["Tailwind", "Social proof"],
    prompt:
      "اعمل كارت رأي عميل React: علامة تنصيص كبيرة بلون البراند بشفافية، نص الاقتباس بخط مريح، 5 نجوم صغيرة بلون أصفر، وفي الآخر صورة دائرية + الاسم والدور. خلّي الكارت بحدود رقيقة وخلفية شبه شفافة.",
    code: `import { Star } from "lucide-react";

export function TestimonialCard() {
  return (
    <figure className="w-72 rounded-3xl border border-white/10 bg-white/[0.04] p-6">
      <span className="font-serif text-5xl leading-none text-violet-400/50">”</span>
      <blockquote className="mt-1 text-sm leading-7 text-white/80">
        الكود نضيف والحركة ناعمة. وفّرت عليّا أسبوع شغل في الصفحة الرئيسية.
      </blockquote>
      <div className="mt-4 flex gap-0.5 text-amber-400">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} className="h-3.5 w-3.5 fill-current" />
        ))}
      </div>
      <figcaption className="mt-4 flex items-center gap-2.5">
        <span className="grid h-8 w-8 place-items-center rounded-full bg-gradient-to-tr from-violet-500 to-cyan-400 text-[11px] font-bold text-white">
          س
        </span>
        <span className="text-xs text-white/60">سارة — مؤسسة استوديو</span>
      </figcaption>
    </figure>
  );
}`,
  },
  {
    slug: "grid-hero",
    title: "هيرو شبكي",
    category: "hero",
    description: "شبكة نقط خفيفة + توهج مركزي، وعنوان في النص.",
    tags: ["Tailwind", "CSS"],
    prompt:
      "اعمل هيرو React بـ Tailwind: خلفية شبكة نقط بـ radial-gradient صغير (16px) وmask بيخفف الأطراف، وتوهج دائري بنفسجي في النص بـ blur. العنوان في النص بخط عريض جداً وتحته سطر وصف وزرارين.",
    code: `export function GridHero() {
  return (
    <section className="relative isolate overflow-hidden rounded-3xl bg-neutral-950 px-6 py-20 text-center">
      <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.12)_1px,transparent_1px)] bg-[size:18px_18px] [mask-image:radial-gradient(ellipse_at_center,#000_35%,transparent_75%)]" />
      <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-600/25 blur-3xl" />
      <div className="relative">
        <h2 className="text-3xl font-black text-white sm:text-4xl">كل اللي تحتاجه في مكان واحد</h2>
        <p className="mx-auto mt-3 max-w-sm text-sm leading-7 text-white/60">
          مكوّنات جاهزة، كود نضيف، وحركة ناعمة.
        </p>
        <button className="mt-6 rounded-full bg-white px-6 py-2.5 text-sm font-bold text-neutral-900">
          ابدأ دلوقتي
        </button>
      </div>
    </section>
  );
}`,
  },
  {
    slug: "split-hero",
    title: "هيرو منقسم",
    category: "hero",
    description: "نص على جنب وكارت واجهة على الجنب التاني، بمسافات مريحة.",
    tags: ["Tailwind", "Layout"],
    prompt:
      "اعمل هيرو منقسم React: شبكة عمودين على الديسكتوب وعمود واحد على الموبايل. العمود الأول فيه شارة صغيرة، عنوان كبير، وصف، وزرارين. العمود التاني فيه كارت واجهة بحقول وخطوط وهمية وتوهج خلفه. استخدم gap كبير و padding سخي.",
    code: `export function SplitHero() {
  return (
    <section className="grid items-center gap-10 rounded-3xl bg-neutral-950 p-8 md:grid-cols-2 md:p-12">
      <div>
        <span className="rounded-full border border-white/10 px-3 py-1 text-[11px] text-white/60">
          نسخة جديدة
        </span>
        <h2 className="mt-4 text-3xl font-black leading-tight text-white">
          واجهة عربية تتحرك صح
        </h2>
        <p className="mt-3 max-w-sm text-sm leading-7 text-white/60">
          مكوّنات جاهزة بكود وبرومبت، من غير ما تعيد بناء نفس الحاجة كل مرة.
        </p>
        <div className="mt-6 flex gap-2">
          <button className="rounded-full bg-white px-5 py-2.5 text-sm font-bold text-neutral-900">جرّب</button>
          <button className="rounded-full border border-white/15 px-5 py-2.5 text-sm font-bold text-white">التفاصيل</button>
        </div>
      </div>
      <div className="relative">
        <div className="absolute inset-0 rounded-2xl bg-violet-600/20 blur-2xl" />
        <div className="relative space-y-3 rounded-2xl border border-white/10 bg-white/[0.04] p-5">
          <div className="h-2 w-1/3 rounded-full bg-white/20" />
          <div className="h-24 rounded-xl bg-gradient-to-tr from-violet-600/40 to-cyan-400/30" />
          <div className="h-2 w-2/3 rounded-full bg-white/10" />
          <div className="h-2 w-1/2 rounded-full bg-white/10" />
        </div>
      </div>
    </section>
  );
}`,
  },
  {
    slug: "bento-grid",
    title: "شبكة بينتو",
    category: "sections",
    description: "أربع خلايا بأحجام مختلفة بتشرح الميزات بشكل بصري.",
    tags: ["Tailwind", "Grid"],
    prompt:
      "اعمل شبكة بينتو React بـ Tailwind: شبكة 4 أعمدة على الديسكتوب، خلية كبيرة بتاخد عمودين وصفين، والتلات التانية بأحجام مختلفة. كل خلية بحدود رقيقة وخلفية شبه شفافة، وفيها عنوان صغير ووصف، وواحدة فيهم فيها شكل توهج. على الموبايل كل الخلايا بعرض كامل.",
    code: `export function BentoGrid() {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 sm:col-span-2 lg:row-span-2">
        <h3 className="text-lg font-bold text-white">كل حاجة جاهزة</h3>
        <p className="mt-2 text-sm leading-7 text-white/60">مكوّنات مبنية RTL من الأساس.</p>
        <div className="mt-6 h-40 rounded-2xl bg-gradient-to-tr from-violet-600/30 to-cyan-400/20" />
      </div>
      <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6">
        <h3 className="text-sm font-bold text-white">نسخ بضغطة</h3>
        <p className="mt-1 text-xs text-white/50">كود وبرومبت لكل مكوّن.</p>
      </div>
      <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6">
        <h3 className="text-sm font-bold text-white">وضع ليلي</h3>
        <p className="mt-1 text-xs text-white/50">ثيم كامل بمتغيرات CSS.</p>
      </div>
      <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 sm:col-span-2">
        <h3 className="text-sm font-bold text-white">حركة ناعمة</h3>
        <p className="mt-1 text-xs text-white/50">Motion + CSS، من غير تقل.</p>
      </div>
    </div>
  );
}`,
  },

  {
    slug: "logo-cloud",
    title: "سحابة شعارات",
    category: "sections",
    description: "شعارات عملاء ثابتة بتوهج خفيف، بتوحي بالثقة من غير زحمة.",
    tags: ["Tailwind", "Social proof"],
    prompt:
      "اعمل قسم شعارات React: عنوان صغير رمادي في النص، وتحتة شبكة 3 أعمدة على الموبايل و5 على الديسكتوب، كل شعار في صندوق بحدود رقيقة وخلفية شبه شفافة، وبلون باهت يبان أوضح عند الـ hover. استخدم نص أو SVG بسيط بدل صور.",
    code: `const logos = ["Dawry", "Nazzel", "Hekaya", "Mizan", "Noor", "Souq"];

export function LogoCloud() {
  return (
    <section className="rounded-3xl border border-white/10 bg-white/[0.02] p-8">
      <p className="text-center text-xs text-white/40">بيستخدموها فرق في 6 دول</p>
      <div className="mt-6 grid grid-cols-3 gap-3 sm:grid-cols-6">
        {logos.map((l) => (
          <div
            key={l}
            className="grid h-14 place-items-center rounded-xl border border-white/10 text-sm font-bold text-white/40 transition hover:border-violet-400/40 hover:text-white"
          >
            {l}
          </div>
        ))}
      </div>
    </section>
  );
}`,
  },
  {
    slug: "feature-list",
    title: "قائمة ميزات",
    category: "sections",
    description: "أيقونات صغيرة في مربعات + عنوان ووصف لكل ميزة.",
    tags: ["Tailwind", "Icons"],
    prompt:
      "اعمل قائمة ميزات React: كل عنصر صف فيه مربع أيقونة 40px باستدارة، وتحته عنوان بخط عريض ووصف بخط باهت. خلّي المسافات بين العناصر 20px، والأيقونة بخلفية بلون البراند بشفافية 10% والنص بلون البراند.",
    code: `import { Zap, Shield, Smartphone } from "lucide-react";

const items = [
  { icon: Zap, title: "سريع", text: "صفحات ثابتة بدون انتظار." },
  { icon: Shield, title: "آمن", text: "مفيش مفاتيح في الواجهة." },
  { icon: Smartphone, title: "موبايل أولاً", text: "بيشتغل من 320px." },
];

export function FeatureList() {
  return (
    <ul className="w-72 space-y-5">
      {items.map(({ icon: Icon, title, text }) => (
        <li key={title} className="flex gap-3">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-violet-500/10 text-violet-400">
            <Icon className="h-4 w-4" />
          </span>
          <div>
            <p className="text-sm font-bold text-white">{title}</p>
            <p className="text-xs leading-6 text-white/50">{text}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}`,
  },
  {
    slug: "cta-banner",
    title: "بانر دعوة للإجراء",
    category: "sections",
    description: "شريط عريض بتوهج وشهب وزرارين، لتقفيل الصفحة.",
    tags: ["Tailwind", "CTA"],
    prompt:
      "اعمل بانر CTA React: حاوية باستدارة كبيرة وخلفية غامقة، توهج بنفسجي في النص بـ blur، عنوان كبير أبيض وسطر وصف رمادي، وزرارين واحد أبيض وواحد بحدود شفافة. ضيف هالة علوية خفيفة عشان البانر يبان منفصل عن الصفحة.",
    code: `export function CtaBanner() {
  return (
    <section className="relative isolate overflow-hidden rounded-3xl bg-neutral-950 px-6 py-14 text-center">
      <div className="absolute inset-x-0 -bottom-24 h-56 bg-violet-600/25 blur-[80px]" />
      <div className="relative">
        <h2 className="text-3xl font-black text-white">جاهز تبدأ؟</h2>
        <p className="mx-auto mt-3 max-w-sm text-sm text-white/60">المكتبة مفتوحة المصدر ومجانية.</p>
        <div className="mt-6 flex justify-center gap-2">
          <button className="rounded-full bg-white px-5 py-2.5 text-sm font-bold text-neutral-900">ابدأ</button>
          <a href="#" className="rounded-full border border-white/15 px-5 py-2.5 text-sm font-bold text-white">
            جيت هوب
          </a>
        </div>
      </div>
    </section>
  );
}`,
  },
  {
    slug: "faq-accordion",
    title: "أسئلة شائعة (أكورديون)",
    category: "sections",
    description: "سؤال بيفتح ويقفل بحركة ارتفاع ناعمة، وزرار بيتحوّل لعلامة ضرب.",
    tags: ["Motion", "Accordion"],
    prompt:
      "اعمل أكورديون React: كل عنصر زرار بعنوان السؤال وأيقونة زائد بتلف 45 درجة لما يفتح. استخدم AnimatePresence و motion.div بحركة height من 0 لـ auto مع opacity، ومدة 0.3 ثانية. اقفل الباقي لما تفتح واحد.",
    code: `"use client";
import { AnimatePresence, motion } from "motion/react";
import { Plus } from "lucide-react";
import { useState } from "react";

const faq = [
  { q: "المكوّنات مجانية؟", a: "أيوه، مفتوحة المصدر بالكامل." },
  { q: "بتشتغل مع Vite؟", a: "أي مشروع React بيشتغل." },
];

export function FaqAccordion() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="w-80 divide-y divide-white/10 rounded-2xl border border-white/10">
      {faq.map((item, i) => (
        <div key={item.q}>
          <button onClick={() => setOpen(open === i ? null : i)} className="flex w-full items-center justify-between gap-3 p-4 text-start">
            <span className="text-sm font-bold text-white">{item.q}</span>
            <Plus className="h-4 w-4 text-white/40 transition-transform" style={{ transform: open === i ? "rotate(45deg)" : "none" }} />
          </button>
          <AnimatePresence initial={false}>
            {open === i && (
              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                <p className="px-4 pb-4 text-xs leading-6 text-white/50">{item.a}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}`,
  },
  {
    slug: "search-input",
    title: "حقل بحث",
    category: "forms",
    description: "حقل باستدارة كاملة وأيقونة، بيفتح نتيجة فورية تحتيه.",
    tags: ["React", "UX"],
    prompt:
      "اعمل حقل بحث React: input باستدارة كاملة، أيقونة بحث على اليمين في RTL (start)، وزرار مسح صغير بيظهر لما يكون فيه نص. تحت الحقل تظهر قائمة نتائج منسدلة بحدود وظل، وبتتقفل لما الحقل يفضى. استخدم dir=rtl والمسافات المنطقية.",
    code: `"use client";
import { Search, X } from "lucide-react";
import { useState } from "react";

const data = ["زر متدرج", "كارت توهج", "هيرو شبكي", "تابس متحركة"];

export function SearchInput() {
  const [q, setQ] = useState("");
  const results = q ? data.filter((d) => d.includes(q)) : [];

  return (
    <div className="relative w-72">
      <Search className="pointer-events-none absolute start-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/40" />
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="دوّر على مكوّن..."
        className="h-12 w-full rounded-full border border-white/10 bg-white/5 ps-11 pe-10 text-sm text-white outline-none focus:border-violet-400/50"
      />
      {q && (
        <button onClick={() => setQ("")} className="absolute end-3 top-1/2 -translate-y-1/2 text-white/40">
          <X className="h-4 w-4" />
        </button>
      )}
      {results.length > 0 && (
        <ul className="absolute top-full mt-2 w-full rounded-2xl border border-white/10 bg-neutral-900 p-1 text-sm text-white shadow-2xl">
          {results.map((r) => (
            <li key={r} className="rounded-xl px-3 py-2 hover:bg-white/10">{r}</li>
          ))}
        </ul>
      )}
    </div>
  );
}`,
  },
  {
    slug: "newsletter-form",
    title: "فورم اشتراك",
    category: "forms",
    description: "حقل إيميل وزرار جواه، مع حالة نجاح بعد الإرسال.",
    tags: ["React", "Forms"],
    prompt:
      "اعمل فورم اشتراك React: حاوية باستدارة كاملة فيها input شفاف وزرار جواها على الطرف. بعد الإرسال استبدل الفورم برسالة نجاح خضراء بأيقونة صح مع حركة fade. تحقق من الإيميل بـ required و type=email.",
    code: `"use client";
import { Check } from "lucide-react";
import { useState } from "react";

export function NewsletterForm() {
  const [done, setDone] = useState(false);

  if (done) {
    return (
      <div className="flex w-72 items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-xs font-bold text-emerald-400">
        <Check className="h-4 w-4" /> تم الاشتراك، شكراً!
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setDone(true);
      }}
      className="flex w-72 items-center gap-2 rounded-full border border-white/10 bg-white/5 p-1.5"
    >
      <input type="email" required placeholder="بريدك الإلكتروني" className="min-w-0 flex-1 bg-transparent px-3 text-xs text-white outline-none" />
      <button className="rounded-full bg-white px-4 py-2 text-xs font-bold text-neutral-900">اشترك</button>
    </form>
  );
}`,
  },
  {
    slug: "breadcrumb",
    title: "مسار تنقل",
    category: "navigation",
    description: "مسار الصفحة بفواصل صغيرة، مع العنصر الحالي بلون أوضح.",
    tags: ["Tailwind", "RTL"],
    prompt:
      "اعمل مسار تنقل React بـ Tailwind: روابط صغيرة بفواصل chevron بينهم، والعنصر الأخير بخط أعرض ولون أوضح من غير لينك. خلّي الفواصل تشير للشمال في RTL (chevron-left)، واستخدم hover:text-white على اللينكات.",
    code: `import { ChevronLeft } from "lucide-react";

const path = ["الرئيسية", "المكوّنات", "كروت"];

export function Breadcrumb() {
  return (
    <nav className="flex items-center gap-1.5 text-[11px] text-white/40">
      {path.map((p, i) => (
        <span key={p} className="flex items-center gap-1.5">
          {i < path.length - 1 ? (
            <a href="#" className="hover:text-white">{p}</a>
          ) : (
            <span className="font-bold text-white">{p}</span>
          )}
          {i < path.length - 1 && <ChevronLeft className="h-3 w-3" />}
        </span>
      ))}
    </nav>
  );
}`,
  },
  {
    slug: "dropdown-menu",
    title: "قائمة منسدلة",
    category: "navigation",
    description: "قائمة بتنفتح بحركة صغيرة، وبتتقفل بالضغط برة أو Esc.",
    tags: ["React", "A11y"],
    prompt:
      "اعمل قائمة منسدلة React: زرار بيفتح قائمة absolute تحته، والقائمة بتظهر بـ opacity و y خفيفين. اقفلها لما تدوس برة (useEffect على document click) أو تدوس Escape. ضيف aria-expanded على الزرار.",
    code: `"use client";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, User, Settings, LogOut } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export function DropdownMenu() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-bold text-white"
      >
        حسابي <ChevronDown className="h-3.5 w-3.5" />
      </button>
      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            className="absolute end-0 top-full z-20 mt-2 w-40 rounded-xl border border-white/10 bg-neutral-900 p-1 text-xs text-white shadow-xl"
          >
            <li className="flex items-center gap-2 rounded-lg px-3 py-2 hover:bg-white/10"><User className="h-3.5 w-3.5" /> حسابي</li>
            <li className="flex items-center gap-2 rounded-lg px-3 py-2 hover:bg-white/10"><Settings className="h-3.5 w-3.5" /> الإعدادات</li>
            <li className="flex items-center gap-2 rounded-lg px-3 py-2 text-rose-400 hover:bg-rose-500/10"><LogOut className="h-3.5 w-3.5" /> خروج</li>
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}`,
  },
];

export const getComponent = (slug: string) => COMPONENTS.find((c) => c.slug === slug);

export const byCategory = (slug: string) => COMPONENTS.filter((c) => c.category === slug);
