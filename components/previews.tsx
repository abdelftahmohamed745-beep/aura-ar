"use client";

import { AnimatePresence, animate, motion, useInView, useMotionValue, useSpring, useTransform } from "motion/react";
import { Check, Loader2, ArrowLeft, Heart, Share2, Bell, ChevronDown, Star } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

function ShimmerButtonPreview() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <button className="group relative overflow-hidden rounded-full bg-gradient-to-l from-violet-600 to-cyan-500 px-7 py-3 text-sm font-bold text-white shadow-[0_12px_40px_-14px_rgba(139,92,246,0.85)] transition hover:brightness-110">
        <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-l from-transparent via-white/45 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
        <span className="relative">ابدأ مجاناً</span>
      </button>
      <button className="group relative overflow-hidden rounded-full border border-line bg-surface px-7 py-3 text-sm font-bold transition hover:bg-surface2">
        <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-l from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
        <span className="relative">شوف الأمثلة</span>
      </button>
    </div>
  );
}

function MagneticButtonPreview() {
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
      className="rounded-full border border-brand/40 bg-brand/10 px-8 py-3.5 text-sm font-bold backdrop-blur transition-colors hover:bg-brand/15"
    >
      حرّك الماوس عليّا
    </motion.button>
  );
}

function LoadingButtonPreview() {
  const [state, setState] = useState<"idle" | "loading" | "done">("idle");
  async function run() {
    setState("loading");
    await new Promise((r) => setTimeout(r, 1400));
    setState("done");
    setTimeout(() => setState("idle"), 1600);
  }
  return (
    <button
      onClick={run}
      disabled={state !== "idle"}
      className="inline-flex h-11 w-44 items-center justify-center gap-2 rounded-full bg-ink text-sm font-bold text-bg transition hover:opacity-90 disabled:opacity-90"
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
              <Check className="h-4 w-4 text-emerald-500" /> تم الحجز
            </>
          )}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}

function GlowCardPreview() {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div
      ref={ref}
      onMouseMove={(e) => {
        const r = ref.current!.getBoundingClientRect();
        ref.current!.style.setProperty("--x", e.clientX - r.left + "px");
        ref.current!.style.setProperty("--y", e.clientY - r.top + "px");
      }}
      className="group relative w-72 overflow-hidden rounded-3xl border border-line bg-surface p-6 backdrop-blur-xl"
    >
      <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 bg-[radial-gradient(250px_circle_at_var(--x)_var(--y),color-mix(in_oklab,var(--brand)_28%,transparent),transparent_70%)]" />
      <p className="relative text-xs font-semibold text-brand">الخطة الأساسية</p>
      <h3 className="relative mt-2 text-lg font-bold">سعر ثابت من غير عمولة</h3>
      <p className="relative mt-2 text-sm leading-6 text-muted">تقدر تلغي في أي وقت، ومن غير أي رسوم مخفية.</p>
      <div className="relative mt-5 flex items-center gap-2 text-xs text-muted">
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> متاح دلوقتي
      </div>
    </div>
  );
}

function TiltCardPreview() {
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
      className="w-72 rounded-3xl border border-line bg-gradient-to-br from-surface2 to-surface p-6 shadow-[0_20px_60px_-30px_rgba(0,0,0,.6)]"
    >
      <p className="text-xs text-muted">لوحة التحكم</p>
      <p className="mt-2 text-3xl font-black text-grad">+38%</p>
      <p className="mt-1 text-xs text-muted">زيادة في الحجوزات</p>
      <div className="mt-5 flex h-14 items-end gap-1.5">
        {[30, 55, 42, 70, 58, 88, 96].map((h, i) => (
          <motion.span
            key={i}
            initial={{ height: 0 }}
            animate={{ height: h + "%" }}
            transition={{ delay: 0.1 + i * 0.06, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="flex-1 rounded-md bg-gradient-to-t from-brand/70 to-brand2/70"
          />
        ))}
      </div>
    </motion.div>
  );
}

function BeamCardPreview() {
  return (
    <div className="relative w-72 overflow-hidden rounded-3xl p-[1.5px]">
      <div className="anim-beam absolute inset-[-50%] bg-[conic-gradient(from_0deg,transparent_0%,var(--brand)_22%,var(--brand2)_45%,transparent_65%)]" />
      <div className="relative rounded-[22px] bg-bg p-6">
        <p className="text-xs font-semibold text-brand2">الخطة الاحترافية</p>
        <p className="mt-3 text-3xl font-black">
          299 <span className="text-sm font-medium text-muted">ج.م / شهر</span>
        </p>
        <ul className="mt-4 space-y-2 text-xs text-muted">
          {["حجوزات غير محدودة", "تقارير مالية", "دعم على واتساب"].map((t) => (
            <li key={t} className="flex items-center gap-2">
              <Check className="h-3.5 w-3.5 text-emerald-500" /> {t}
            </li>
          ))}
        </ul>
        <button className="mt-5 w-full rounded-xl bg-ink py-2.5 text-xs font-bold text-bg">اشترك</button>
      </div>
    </div>
  );
}

function SpotlightHeroPreview() {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div
      ref={ref}
      onPointerMove={(e) => {
        const r = ref.current!.getBoundingClientRect();
        ref.current!.style.setProperty("--x", e.clientX - r.left + "px");
        ref.current!.style.setProperty("--y", e.clientY - r.top + "px");
      }}
      className="relative isolate flex h-full min-h-[280px] w-full flex-col items-center justify-center overflow-hidden px-6 text-center"
    >
      <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--line)_1px,transparent_1px),linear-gradient(to_bottom,var(--line)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_at_center,#000_35%,transparent_75%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(420px_circle_at_var(--x,50%)_var(--y,40%),color-mix(in_oklab,var(--brand)_22%,transparent),transparent_65%)]" />
      <span className="relative rounded-full border border-line bg-surface px-3 py-1 text-[11px] text-muted">جديد — نسخة 2026</span>
      <h3 className="relative mt-4 max-w-sm text-2xl font-black leading-snug">ابني موقعك في ساعة واحدة</h3>
      <p className="relative mt-2 max-w-xs text-xs leading-6 text-muted">قوالب جاهزة وحركة ناعمة من غير وجع.</p>
      <button className="relative mt-5 rounded-full bg-ink px-5 py-2.5 text-xs font-bold text-bg">ابدأ مجاناً</button>
    </div>
  );
}

function AuroraHeroPreview() {
  return (
    <div className="relative isolate flex h-full min-h-[280px] w-full items-center justify-center overflow-hidden px-6 text-center">
      <div className="anim-aurora absolute -top-24 right-0 h-72 w-72 rounded-full bg-brand/40 blur-[90px]" />
      <div className="anim-aurora absolute -top-16 left-0 h-64 w-64 rounded-full bg-brand2/35 blur-[90px]" style={{ animationDelay: "-6s" }} />
      <div className="anim-aurora absolute bottom-0 left-1/3 h-56 w-56 rounded-full bg-brand3/30 blur-[90px]" style={{ animationDelay: "-11s" }} />
      <div className="relative">
        <h3 className="text-2xl font-black leading-snug">تصميم يخلّي الزائر يقف</h3>
        <p className="mx-auto mt-2 max-w-xs text-xs leading-6 text-muted">خلفية شفق بتتحرك بهدوء ورا المحتوى.</p>
        <div className="mt-5 flex justify-center gap-2">
          <button className="rounded-full bg-ink px-5 py-2.5 text-xs font-bold text-bg">جرّبها</button>
          <button className="rounded-full border border-line bg-surface px-5 py-2.5 text-xs font-bold">التفاصيل</button>
        </div>
      </div>
    </div>
  );
}

function ShimmerHeadingPreview() {
  return (
    <div className="text-center">
      <h3 className="mx-auto max-w-[16rem] bg-[linear-gradient(100deg,var(--brand),var(--brand2)_35%,var(--brand3)_55%,var(--brand)_80%)] bg-[length:200%_auto] bg-clip-text text-xl font-black leading-snug text-transparent anim-shimmer sm:text-2xl">
        تصميم عربي يستاهل يتشاف
      </h3>
      <p className="mt-3 text-xs text-muted">تدرج بيتحرك على النص من غير ما يتقطع.</p>
    </div>
  );
}

function TypewriterPreview() {
  const phrases = ["موقع عربي نضيف.", "حركة ناعمة على الموبايل.", "كود تنسخه وتركبه."];
  const [index, setIndex] = useState(0);
  const [count, setCount] = useState(0);
  const text = phrases[index];

  useEffect(() => {
    if (count < text.length) {
      const id = setTimeout(() => setCount((c) => c + 1), 65);
      return () => clearTimeout(id);
    }
    const id = setTimeout(() => {
      setCount(0);
      setIndex((i) => (i + 1) % phrases.length);
    }, 1600);
    return () => clearTimeout(id);
  }, [count, text, phrases.length]);

  return (
    <p className="min-h-[2.5rem] text-center text-xl font-bold">
      {text.slice(0, count)}
      <span className="ms-0.5 inline-block h-5 w-[2px] animate-pulse bg-brand align-middle" />
    </p>
  );
}

function CounterItem({ to, suffix, label }: { to: number; suffix: string; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: false, margin: "-40px" });
  const value = useMotionValue(0);
  const text = useTransform(value, (v) => Math.round(v).toString());
  useEffect(() => {
    if (inView) {
      value.set(0);
      animate(value, to, { duration: 1.6, ease: [0.22, 1, 0.36, 1] });
    }
  }, [inView, value, to]);
  return (
    <div ref={ref} className="text-center">
      <p className="text-4xl font-black tabular-nums" dir="ltr">
        <motion.span>{text}</motion.span>
        {suffix}
      </p>
      <p className="mt-1 text-[11px] text-muted">{label}</p>
    </div>
  );
}

function CounterPreview() {
  const items = [
    { to: 120, suffix: "+", label: "مكوّن جاهز" },
    { to: 38, suffix: "k", label: "تحميل شهري" },
    { to: 99, suffix: "%", label: "رضا المطورين" },
  ];
  return (
    <div className="flex flex-wrap items-center justify-center gap-8">
      {items.map((it) => (
        <CounterItem key={it.label} {...it} />
      ))}
    </div>
  );
}

function MarqueePreview() {
  const items = ["عيادة", "متجر", "مطعم", "أكاديمية", "تطبيق", "لوحة تحكم", "متجر إلكتروني", "منصة تعليم"];
  const row = [...items, ...items];
  return (
    <div className="group relative flex w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_12%,#000_88%,transparent)]">
      <div className="anim-marquee flex min-w-max items-center gap-6 group-hover:[animation-play-state:paused]">
        {row.map((item, i) => (
          <span key={i} className="flex items-center gap-6 whitespace-nowrap rounded-full border border-line bg-surface px-4 py-2 text-xs text-muted">
            {item}
            <span className="h-1 w-1 rounded-full bg-brand/60" />
          </span>
        ))}
      </div>
    </div>
  );
}

function TabsPreview() {
  const tabs = ["الكل", "أزرار", "كروت", "حركة"];
  const [active, setActive] = useState(tabs[0]);
  return (
    <div className="w-full max-w-sm">
      <div className="flex gap-1 rounded-full border border-line bg-surface p-1">
        {tabs.map((tab) => (
          <button key={tab} onClick={() => setActive(tab)} className="relative flex-1 rounded-full px-4 py-2 text-xs font-semibold">
            {active === tab && (
              <motion.span
                layoutId="preview-tab-pill"
                className="absolute inset-0 rounded-full bg-ink"
                transition={{ type: "spring", stiffness: 380, damping: 32 }}
              />
            )}
            <span className={cn("relative transition-colors", active === tab ? "text-bg" : "text-muted")}>{tab}</span>
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.p
          key={active}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          className="mt-4 text-center text-xs text-muted"
        >
          بتعرض دلوقتي: {active}
        </motion.p>
      </AnimatePresence>
    </div>
  );
}

function FloatingInputPreview() {
  return (
    <div className="w-full max-w-xs space-y-3">
      <div className="relative">
        <input
          id="preview-name"
          placeholder=" "
          className="peer h-14 w-full rounded-2xl border border-line bg-surface px-4 pt-5 text-sm outline-none transition focus:border-brand/60 focus:ring-4 focus:ring-brand/15"
        />
        <label
          htmlFor="preview-name"
          className="pointer-events-none absolute start-4 top-1/2 -translate-y-1/2 text-sm text-muted transition-all peer-focus:top-3.5 peer-focus:text-[11px] peer-focus:text-brand peer-[:not(:placeholder-shown)]:top-3.5 peer-[:not(:placeholder-shown)]:text-[11px]"
        >
          الاسم بالكامل
        </label>
      </div>
      <div className="relative">
        <input
          id="preview-mail"
          type="email"
          placeholder=" "
          className="peer h-14 w-full rounded-2xl border border-line bg-surface px-4 pt-5 text-sm outline-none transition focus:border-brand/60 focus:ring-4 focus:ring-brand/15"
        />
        <label
          htmlFor="preview-mail"
          className="pointer-events-none absolute start-4 top-1/2 -translate-y-1/2 text-sm text-muted transition-all peer-focus:top-3.5 peer-focus:text-[11px] peer-focus:text-brand peer-[:not(:placeholder-shown)]:top-3.5 peer-[:not(:placeholder-shown)]:text-[11px]"
        >
          البريد الإلكتروني
        </label>
      </div>
      <button className="flex w-full items-center justify-center gap-2 rounded-2xl bg-ink py-3 text-xs font-bold text-bg">
        ابعت <ArrowLeft className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}


function IconButtonPreview() {
  return (
    <div className="flex items-center gap-4">
      <button className="group relative grid h-12 w-12 place-items-center rounded-full border border-line bg-surface text-ink transition duration-300 hover:border-brand/50 hover:bg-surface2">
        <span className="absolute inset-0 rounded-full bg-brand/40 opacity-0 blur-xl transition duration-300 group-hover:opacity-100" />
        <Heart className="relative h-5 w-5" />
      </button>
      <button className="group relative grid h-12 w-12 place-items-center rounded-full border border-line bg-surface text-ink transition duration-300 hover:border-brand2/50 hover:bg-surface2">
        <span className="absolute inset-0 rounded-full bg-brand2/40 opacity-0 blur-xl transition duration-300 group-hover:opacity-100" />
        <Share2 className="relative h-5 w-5" />
      </button>
      <button className="group relative grid h-12 w-12 place-items-center rounded-full border border-line bg-surface text-ink transition duration-300 hover:border-brand3/50 hover:bg-surface2">
        <span className="absolute inset-0 rounded-full bg-brand3/40 opacity-0 blur-xl transition duration-300 group-hover:opacity-100" />
        <Bell className="relative h-5 w-5" />
      </button>
    </div>
  );
}

function SplitButtonPreview() {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative inline-flex">
      <button className="rounded-s-full bg-[linear-gradient(100deg,var(--brand),var(--brand2))] px-5 py-2.5 text-sm font-bold text-white">
        نشر
      </button>
      <button
        onClick={() => setOpen((o) => !o)}
        aria-label="خيارات"
        className="rounded-e-full border-s border-white/25 bg-[linear-gradient(100deg,var(--brand),var(--brand2))] px-3 text-white"
      >
        <ChevronDown className={cn("h-4 w-4 transition-transform", open && "rotate-180")} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            className="absolute end-0 top-full z-20 mt-2 w-44 overflow-hidden rounded-xl border border-line bg-surface2 p-1 text-xs shadow-2xl backdrop-blur"
          >
            {["نشر وجدولة", "حفظ كمسودة", "نسخ اللينك"].map((t) => (
              <li key={t} className="cursor-pointer rounded-lg px-3 py-2 text-muted transition hover:bg-surface hover:text-ink">
                {t}
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}

function StatCardPreview() {
  const bars = [40, 65, 52, 78, 60, 90, 72];
  return (
    <div className="w-64 rounded-3xl border border-line bg-surface p-5">
      <p className="text-xs text-muted">الحجوزات هذا الأسبوع</p>
      <div className="mt-2 flex items-end gap-2">
        <p className="text-3xl font-black" dir="ltr">1,284</p>
        <span className="mb-1 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[11px] font-bold text-emerald-500" dir="ltr">
          +12%
        </span>
      </div>
      <div className="mt-4 flex h-12 items-end gap-1">
        {bars.map((h, i) => (
          <motion.span
            key={i}
            initial={{ height: 0 }}
            animate={{ height: h + "%" }}
            transition={{ delay: i * 0.05, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="flex-1 rounded-sm bg-gradient-to-t from-brand/80 to-brand2/80"
          />
        ))}
      </div>
    </div>
  );
}

function ProfileCardPreview() {
  const [following, setFollowing] = useState(false);
  return (
    <div className="w-64 rounded-3xl border border-line bg-surface p-6 text-center">
      <div className="mx-auto w-20 rounded-full bg-gradient-to-tr from-brand to-brand2 p-[2px]">
        <div className="grid h-[76px] w-[76px] place-items-center rounded-full bg-bg text-xl font-black">م</div>
      </div>
      <p className="mt-3 text-base font-bold">محمود سامي</p>
      <p className="text-xs text-muted">مطور واجهات — القاهرة</p>
      <button
        onClick={() => setFollowing((f) => !f)}
        className={cn(
          "mt-4 w-full rounded-full py-2 text-xs font-bold transition",
          following ? "border border-line text-muted" : "bg-ink text-bg",
        )}
      >
        {following ? "تتابعه" : "متابعة"}
      </button>
    </div>
  );
}

function TestimonialCardPreview() {
  return (
    <figure className="w-72 rounded-3xl border border-line bg-surface p-6">
      <span className="block h-6 font-serif text-5xl leading-none text-brand/60">”</span>
      <blockquote className="mt-1 text-sm leading-7 text-muted">
        الكود نضيف والحركة ناعمة. وفّرت عليّا أسبوع شغل في الصفحة الرئيسية.
      </blockquote>
      <div className="mt-4 flex gap-0.5 text-amber-400">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} className="h-3.5 w-3.5 fill-current" />
        ))}
      </div>
      <figcaption className="mt-4 flex items-center gap-2.5">
        <span className="grid h-8 w-8 place-items-center rounded-full bg-gradient-to-tr from-brand to-brand2 text-[11px] font-bold text-white">
          س
        </span>
        <span className="text-xs text-muted">سارة — مؤسسة استوديو</span>
      </figcaption>
    </figure>
  );
}

function GridHeroPreview() {
  return (
    <div className="relative isolate flex h-full min-h-[280px] w-full flex-col items-center justify-center overflow-hidden px-6 text-center">
      <div className="absolute inset-0 bg-[radial-gradient(var(--line)_1px,transparent_1px)] bg-[size:18px_18px] [mask-image:radial-gradient(ellipse_at_center,#000_35%,transparent_75%)]" />
      <div className="absolute left-1/2 top-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand/25 blur-3xl" />
      <div className="relative">
        <h3 className="text-2xl font-black leading-snug">كل اللي تحتاجه في مكان واحد</h3>
        <p className="mx-auto mt-2 max-w-xs text-xs leading-6 text-muted">مكوّنات جاهزة، كود نضيف، وحركة ناعمة.</p>
        <button className="mt-5 rounded-full bg-ink px-5 py-2.5 text-xs font-bold text-bg">ابدأ دلوقتي</button>
      </div>
    </div>
  );
}

function SplitHeroPreview() {
  return (
    <div className="grid w-full items-center gap-8 px-6 py-4 md:grid-cols-2">
      <div>
        <span className="rounded-full border border-line px-3 py-1 text-[11px] text-muted">نسخة جديدة</span>
        <h3 className="mt-3 text-2xl font-black leading-snug">واجهة عربية تتحرك صح</h3>
        <p className="mt-2 max-w-xs text-xs leading-6 text-muted">مكوّنات جاهزة بكود وبرومبت، من غير ما تعيد بناء نفس الحاجة.</p>
        <div className="mt-4 flex gap-2">
          <button className="rounded-full bg-ink px-4 py-2 text-xs font-bold text-bg">جرّب</button>
          <button className="rounded-full border border-line px-4 py-2 text-xs font-bold">التفاصيل</button>
        </div>
      </div>
      <div className="relative">
        <div className="absolute inset-0 rounded-2xl bg-brand/20 blur-2xl" />
        <div className="relative space-y-3 rounded-2xl border border-line bg-surface p-5">
          <div className="h-2 w-1/3 rounded-full bg-line" />
          <div className="h-20 rounded-xl bg-gradient-to-tr from-brand/40 to-brand2/30" />
          <div className="h-2 w-2/3 rounded-full bg-line" />
          <div className="h-2 w-1/2 rounded-full bg-line" />
        </div>
      </div>
    </div>
  );
}

function BentoGridPreview() {
  return (
    <div className="grid w-full max-w-xl gap-2.5 sm:grid-cols-3">
      <div className="rounded-2xl border border-line bg-surface p-4 sm:col-span-2 sm:row-span-2">
        <h3 className="text-sm font-bold">كل حاجة جاهزة</h3>
        <p className="mt-1 text-[11px] text-muted">مكوّنات مبنية RTL من الأساس.</p>
        <div className="mt-3 h-24 rounded-xl bg-gradient-to-tr from-brand/30 to-brand2/20" />
      </div>
      <div className="rounded-2xl border border-line bg-surface p-4">
        <h3 className="text-xs font-bold">نسخ بضغطة</h3>
        <p className="mt-1 text-[10px] text-muted">كود وبرومبت.</p>
      </div>
      <div className="rounded-2xl border border-line bg-surface p-4">
        <h3 className="text-xs font-bold">وضع ليلي</h3>
        <p className="mt-1 text-[10px] text-muted">ثيم كامل.</p>
      </div>
    </div>
  );
}

export const PREVIEWS: Record<string, React.ComponentType> = {
  "shimmer-button": ShimmerButtonPreview,
  "magnetic-button": MagneticButtonPreview,
  "loading-button": LoadingButtonPreview,
  "glow-card": GlowCardPreview,
  "tilt-card": TiltCardPreview,
  "beam-card": BeamCardPreview,
  "spotlight-hero": SpotlightHeroPreview,
  "aurora-hero": AuroraHeroPreview,
  "shimmer-heading": ShimmerHeadingPreview,
  "typewriter-text": TypewriterPreview,
  "counter-stats": CounterPreview,
  "infinite-marquee": MarqueePreview,
  "animated-tabs": TabsPreview,
  "floating-input": FloatingInputPreview,
  "icon-button": IconButtonPreview,
  "split-button": SplitButtonPreview,
  "stat-card": StatCardPreview,
  "profile-card": ProfileCardPreview,
  "testimonial-card": TestimonialCardPreview,
  "grid-hero": GridHeroPreview,
  "split-hero": SplitHeroPreview,
  "bento-grid": BentoGridPreview,
};
