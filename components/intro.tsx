"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

export function Intro() {
  const [done, setDone] = useState(true);

  useEffect(() => {
    const seen = sessionStorage.getItem("mk-intro");
    if (seen) return;
    setDone(false);
    sessionStorage.setItem("mk-intro", "1");
    const t = setTimeout(() => setDone(true), 1650);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[90] flex items-end justify-between bg-ink px-5 pb-6 pt-24 text-paper"
          initial={{ y: 0 }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
        >
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="label !text-paper/50"
          >
            2026 — مكتبة عربية
          </motion.p>
          <div className="overflow-hidden">
            <motion.h1
              initial={{ y: "110%" }}
              animate={{ y: 0 }}
              transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="display text-[18vw] leading-none sm:text-[10vw]"
            >
              مكوّنات
            </motion.h1>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
