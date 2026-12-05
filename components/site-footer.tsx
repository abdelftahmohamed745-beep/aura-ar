import Link from "next/link";
import { CATEGORIES, SITE } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-line">
      <div className="shell py-12">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="display text-2xl">مكوّنات</p>
            <p className="mt-3 max-w-sm text-[13px] leading-7 text-muted">
              مكتبة تصميمات عربية للمبرمجين. كل مكوّن بيتعرض شغال، ومعه الكود والبرومبت الجاهز.
            </p>
            <a href={SITE.repo} target="_blank" rel="noreferrer" className="label mt-5 inline-block underline decoration-line underline-offset-4 hover:text-ink">
              github.com/abdelftahmohamed745-beep/aura-ar
            </a>
          </div>
          <div>
            <p className="label">الفئات</p>
            <ul className="mt-4 space-y-2.5">
              {CATEGORIES.slice(0, 5).map((c) => (
                <li key={c.slug}>
                  <Link href={`/components?cat=${c.slug}`} className="text-[13px] text-muted transition-colors hover:text-ink">
                    {c.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="label">المكتبة</p>
            <ul className="mt-4 space-y-2.5">
              <li><Link href="/components" className="text-[13px] text-muted hover:text-ink">كل المكوّنات</Link></li>
              <li><Link href="/#how" className="text-[13px] text-muted hover:text-ink">طريقة الاستخدام</Link></li>
              <li><Link href="/#faq" className="text-[13px] text-muted hover:text-ink">أسئلة شائعة</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-3 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="label">© 2026 مكوّنات</p>
          <p className="label">Next.js — Tailwind — Motion</p>
        </div>
      </div>
    </footer>
  );
}
