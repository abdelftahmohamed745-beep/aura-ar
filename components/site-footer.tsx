"use client";

import { GithubIcon } from "@/components/icons";
import Link from "next/link";
import { Heart, ArrowUp } from "lucide-react";
import { SITE, CATEGORIES } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="relative z-10 mt-24 border-t border-line">
      <div className="container-page py-14">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[linear-gradient(140deg,var(--brand),var(--brand2))] text-sm font-extrabold text-white">
                م
              </span>
              <span className="text-lg font-extrabold">مكوّنات</span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-7 text-muted">
              مكتبة تصميمات عربية للمبرمجين. كل مكوّن شغال قدامك، ومعه الكود والبرومبت الجاهز — تنسخه وتركبه في دقايق.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href={SITE.repo}
                target="_blank"
                rel="noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-line bg-surface text-muted transition hover:text-ink"
                aria-label="جيت هوب"
              >
                <GithubIcon className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold">الفئات</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-muted">
              {CATEGORIES.slice(0, 6).map((c) => (
                <li key={c.slug}>
                  <Link href={`/components?cat=${c.slug}`} className="transition hover:text-ink">
                    {c.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold">المكتبة</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-muted">
              <li>
                <Link href="/components" className="transition hover:text-ink">
                  كل المكوّنات
                </Link>
              </li>
              <li>
                <Link href="/#how" className="transition hover:text-ink">
                  طريقة الاستخدام
                </Link>
              </li>
              <li>
                <Link href="/#faq" className="transition hover:text-ink">
                  أسئلة شائعة
                </Link>
              </li>
              <li>
                <a href={SITE.repo} target="_blank" rel="noreferrer" className="transition hover:text-ink">
                  المصدر على جيت هوب
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-line pt-6 text-xs text-muted sm:flex-row">
          <p className="flex items-center gap-1.5">
            مبني بـ <Heart className="h-3.5 w-3.5 text-brand3" /> بـ Next.js و Tailwind
          </p>
          <p>© {new Date().getFullYear()} مكوّنات — كل الحقوق محفوظة</p>
          <a href="#top" className="flex items-center gap-1.5 transition hover:text-ink">
            <ArrowUp className="h-3.5 w-3.5" /> فوق
          </a>
        </div>
      </div>
    </footer>
  );
}
