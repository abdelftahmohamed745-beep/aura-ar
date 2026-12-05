"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";

const FAQ = [
  {
    q: "المكوّنات دي مجانية؟",
    a: "أيوه، كلها مفتوحة المصدر على جيت هوب. تنسخ وتعدّل وتستخدم في مشاريعك الشخصية والشغل براحتك.",
  },
  {
    q: "بتشتغل مع Next.js و Vite؟",
    a: "الكود React + Tailwind، فبيشتغل في أي مشروع React: Next.js، Vite، Remix، أو حتى مشروع قديم. مفيش أي اعتماد على فريمورك معيّن.",
  },
  {
    q: "محتاج مكتبة أنيميشن؟",
    a: "بعض المكوّنات بتستخدم motion (framer-motion) للحركة الناعمة، والباقي CSS خالص. كل مكوّن مكتوب فيه المكتبة اللي بيحتاجها في الوسوم.",
  },
  {
    q: "أقدر أعدّل الألوان والخطوط؟",
    a: "أيوه. كل الألوان متغيرات CSS في مكان واحد، تغيّرها مرة وتتطبّق على كل المكوّنات. الخطوط كذلك عبر متغير واحد.",
  },
  {
    q: "في دعم RTL حقيقي؟",
    a: "المكتبة مبنية RTL من الأساس: مسافات منطقية (start/end) واتجاه صحيح للنصوص والأيقونات، وبتشتغل LTR كمان من غير تعديل.",
  },
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="mx-auto mt-10 max-w-2xl divide-y divide-line overflow-hidden rounded-3xl border border-line bg-surface">
      {FAQ.map((item, i) => (
        <div key={item.q}>
          <button
            type="button"
            onClick={() => setOpen(open === i ? null : i)}
            className="flex w-full items-center justify-between gap-4 px-5 py-5 text-start"
          >
            <span className={cn("text-sm font-bold transition-colors", open === i && "text-brand")}>{item.q}</span>
            <motion.span animate={{ rotate: open === i ? 45 : 0 }} transition={{ duration: 0.25 }} className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-line bg-bg">
              <Plus className="h-3.5 w-3.5" />
            </motion.span>
          </button>
          <AnimatePresence initial={false}>
            {open === i && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden"
              >
                <p className="px-5 pb-5 text-sm leading-7 text-muted">{item.a}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}
