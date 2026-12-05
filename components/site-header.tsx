"use client";

import { GithubIcon } from "@/components/icons";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X, ArrowUpLeft } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { cn } from "@/lib/utils";
import { SITE } from "@/lib/site";

const links = [
  { href: "/", label: "الرئيسية" },
  { href: "/components", label: "المكوّنات" },
  { href: "/#how", label: "طريقة الاستخدام" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 pt-3">
        <div className="container-page">
          <motion.nav
            initial={{ y: -24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className={cn(
              "flex items-center justify-between gap-4 rounded-2xl px-3 py-2 transition-all duration-300",
              scrolled ? "glass shadow-[0_10px_40px_-24px_rgba(0,0,0,.5)]" : "border border-transparent",
            )}
          >
            <Link href="/" className="flex items-center gap-2.5">
              <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-[linear-gradient(140deg,var(--brand),var(--brand2))] text-white shadow-[0_8px_24px_-10px_var(--ring)]">
                <span className="text-[15px] font-extrabold leading-none">م</span>
                <span className="absolute -inset-1 -z-10 rounded-2xl bg-brand/30 blur-md" />
              </span>
              <span className="flex flex-col leading-none">
                <span className="text-base font-extrabold">مكوّنات</span>
                <span className="mt-1 text-[10px] text-muted">مكتبة عربية للمبرمجين</span>
              </span>
            </Link>

            <div className="hidden items-center gap-1 md:flex">
              {links.map((l) => {
                const active = l.href === "/" ? pathname === "/" : pathname.startsWith(l.href.replace("/#", "/"));
                return (
                  <Link
                    key={l.href}
                    href={l.href}
                    className={cn(
                      "relative rounded-full px-4 py-2 text-sm transition-colors",
                      active ? "text-ink" : "text-muted hover:text-ink",
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 -z-10 rounded-full bg-surface2"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                    {l.label}
                  </Link>
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <ThemeToggle />
              <a
                href={SITE.repo}
                target="_blank"
                rel="noreferrer"
                className="hidden h-9 items-center gap-2 rounded-full border border-line bg-surface px-3 text-xs font-semibold text-muted transition hover:text-ink sm:flex"
              >
                <GithubIcon className="h-3.5 w-3.5" />
                جيت هوب
              </a>
              <Link
                href="/components"
                className="hidden h-9 items-center gap-1.5 rounded-full bg-[linear-gradient(100deg,var(--brand),var(--brand2))] px-4 text-xs font-bold text-white shadow-[0_10px_30px_-14px_var(--ring)] sm:flex"
              >
                ابدأ التصفح
                <ArrowUpLeft className="h-3.5 w-3.5" />
              </Link>
              <button
                type="button"
                onClick={() => setOpen(true)}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-line bg-surface md:hidden"
                aria-label="القائمة"
              >
                <Menu className="h-4 w-4" />
              </button>
            </div>
          </motion.nav>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] bg-bg/80 backdrop-blur-xl md:hidden"
          >
            <div className="container-page flex h-full flex-col">
              <div className="flex items-center justify-between py-5">
                <span className="text-lg font-extrabold">مكوّنات</span>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface"
                  aria-label="إغلاق"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="mt-6 flex flex-col gap-2">
                {[...links, { href: "/components", label: "كل المكوّنات" }].map((l, i) => (
                  <motion.div
                    key={l.href + i}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * i, duration: 0.4 }}
                  >
                    <Link
                      href={l.href}
                      className="block rounded-2xl border border-line bg-surface px-5 py-4 text-lg font-bold"
                    >
                      {l.label}
                    </Link>
                  </motion.div>
                ))}
              </div>
              <div className="mt-auto pb-8">
                <a
                  href={SITE.repo}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-2 rounded-2xl border border-line bg-surface px-5 py-4 text-sm font-semibold"
                >
                  <GithubIcon className="h-4 w-4" /> الكود على جيت هوب
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
