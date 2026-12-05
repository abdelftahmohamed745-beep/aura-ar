"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ThemeToggle } from "@/components/theme-toggle";
import { SITE } from "@/lib/site";
import { cn } from "@/lib/utils";

const links = [
  { href: "/", label: "الرئيسية", n: "01" },
  { href: "/components", label: "المكوّنات", n: "02" },
  { href: "/#how", label: "الاستخدام", n: "03" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => setOpen(false), [pathname]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300",
          scrolled ? "border-line bg-paper/85 backdrop-blur-md" : "border-transparent",
        )}
      >
        <div className="shell flex h-14 items-center justify-between gap-4 sm:h-16">
          <Link href="/" className="flex items-baseline gap-2">
            <span className="display text-lg sm:text-xl">مكوّنات</span>
            <span className="label hidden sm:inline">Design Library</span>
          </Link>

          <nav className="hidden items-center gap-6 md:flex">
            {links.map((l) => {
              const active = l.href === "/" ? pathname === "/" : pathname.startsWith("/components");
              return (
                <Link key={l.href} href={l.href} className="group flex items-baseline gap-1.5">
                  <span className="label !text-[9px] opacity-50">{l.n}</span>
                  <span className={cn("relative text-[13px] transition-colors", active ? "text-ink" : "text-muted group-hover:text-ink")}>
                    {l.label}
                    <span
                      className={cn(
                        "absolute -bottom-1 start-0 h-px w-full origin-right scale-x-0 bg-accent transition-transform duration-300 group-hover:scale-x-100",
                        active && "scale-x-100",
                      )}
                    />
                  </span>
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <a
              href={SITE.repo}
              target="_blank"
              rel="noreferrer"
              className="hidden h-9 items-center border border-ink bg-ink px-3 text-[12px] font-medium text-paper transition-opacity hover:opacity-90 sm:flex"
            >
              جيت هوب
            </a>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="القائمة"
              className="flex h-9 w-9 flex-col items-center justify-center gap-1 border border-line md:hidden"
            >
              <span className="h-px w-4 bg-ink" />
              <span className="h-px w-4 bg-ink" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[70] bg-ink text-paper md:hidden"
          >
            <div className="shell flex h-14 items-center justify-between">
              <span className="display text-lg">مكوّنات</span>
              <button onClick={() => setOpen(false)} aria-label="إغلاق" className="border border-paper/25 px-3 py-1.5 text-[12px]">
                إغلاق
              </button>
            </div>
            <nav className="shell mt-10 flex flex-col">
              {[...links, { href: "/components", label: "كل المكوّنات", n: "04" }].map((l, i) => (
                <motion.div
                  key={l.href + i}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.12 + i * 0.06, duration: 0.45 }}
                >
                  <Link href={l.href} className="flex items-baseline justify-between border-b border-paper/15 py-5">
                    <span className="display text-3xl">{l.label}</span>
                    <span className="label !text-paper/40">{l.n}</span>
                  </Link>
                </motion.div>
              ))}
            </nav>
            <div className="shell mt-10">
              <a href={SITE.repo} target="_blank" rel="noreferrer" className="label !text-paper/60">
                GitHub — abdelftahmohamed745-beep/aura-ar
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
