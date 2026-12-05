import Link from "next/link";
import { ArrowUpLeft } from "lucide-react";
import { MaskLine, Reveal, Stat, Ticker } from "@/components/ui";
import { ComponentPlate } from "@/components/plate";
import { CodePanel } from "@/components/code-panel";
import { COMPONENTS, getComponent } from "@/lib/registry";
import { CATEGORIES, SITE, catLabel } from "@/lib/site";

const featured = ["kinetic-headline", "index-list", "product-card", "chart-card"]
  .map((s) => getComponent(s))
  .filter(Boolean) as typeof COMPONENTS;

const showcase = getComponent("index-list")!;

const FAQ = [
  { q: "المكوّنات مجانية؟", a: "أيوة. المكتبة مفتوحة المصدر على جيت هوب، تقدر تستخدم أي مكوّن في مشروع شخصي أو تجاري من غير مقابل." },
  { q: "بتشتغل مع Next.js؟", a: "كل المكوّنات React + Tailwind. بتشتغل في Next.js (App Router) وفي Vite، وبعضها مبني على motion للحركة." },
  { q: "فيها دعم RTL؟", a: "المكتبة عربية من الأساس: الاتجاه RTL افتراضي، الخطوط عربية، والمسافات محسوبة على اتجاه القراءة العربي مش معكوسة بعدين." },
  { q: "إزاي أستخدم البرومبت؟", a: "انسخ البرومبت من صفحة المكوّن والصقه في أي مساعد ذكاء اصطناعي. الوصف مكتوب بحيث يطلع نفس الشكل والحركة." },
  { q: "أقدر أعدّل التصميم؟", a: "أكيد. الكود قصير ومقروء، وكل الألوان من متغيرات CSS، فتغيير لون واحد بيأثر على المكتبة كلها." },
];

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="shell pt-24 sm:pt-28">
        <div className="flex items-center justify-between border-b border-line pb-3">
          <span className="label">٢٠٢٦ — مكتبة عربية</span>
          <span className="label hidden sm:block">الإصدار {SITE.version}</span>
          <span className="label">مفتوحة المصدر</span>
        </div>

        <h1 className="display mt-8 text-[13vw] leading-[1.02] sm:mt-12 sm:text-[7.2vw]">
          <MaskLine>مكوّنات عربية</MaskLine>
          <MaskLine delay={0.12}>
            <span className="text-accent">جاهزة</span> للتركيب.
          </MaskLine>
        </h1>

        <div className="mt-8 grid gap-6 border-t border-line pt-6 sm:mt-12 sm:grid-cols-[1.2fr_1fr] sm:gap-12">
          <Reveal delay={0.2}>
            <p className="max-w-md text-[14px] leading-8 text-ink/80">
              مكتبة تصميمات عربية للمبرمجين. كل مكوّن بتشوفه شغّال قدامك على الصفحة، ومعه الكود والبرومبت العربي الجاهز
              — تنسخه وتركبه في مشروعك من غير ما تعيد بناء نفس الحاجة كل مرة.
            </p>
          </Reveal>
          <Reveal delay={0.28} className="flex flex-wrap items-start gap-x-6 gap-y-3 sm:justify-end">
            <Link href="/components" className="group flex items-center gap-2 border-b border-ink pb-1 text-[13px] font-medium">
              تصفّح المكوّنات
              <ArrowUpLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <a href={SITE.repo} target="_blank" rel="noreferrer" className="text-[13px] text-muted underline decoration-line underline-offset-4 transition-colors hover:text-ink">
              الكود على جيت هوب
            </a>
          </Reveal>
        </div>

        <div className="mt-10 grid grid-cols-3 gap-4 sm:mt-16 sm:gap-8">
          <Stat value={COMPONENTS.length} label="مكوّن جاهز" />
          <Stat value={CATEGORIES.length} label="فئة" />
          <Stat value={100} suffix="%" label="عربي وRTL" />
        </div>
      </section>

      <div className="mt-10 sm:mt-14">
        <Ticker items={["RTL من الأساس", "كود مفتوح المصدر", "معاينة شغالة لكل مكوّن", "برومبت عربي جاهز", "Tailwind + React", "بدون مكتبات تقيلة"]} />
      </div>

      {/* INDEX */}
      <section id="how" className="shell mt-16 sm:mt-24">
        <div className="flex items-baseline justify-between border-b border-line pb-3">
          <h2 className="label">الفهرس</h2>
          <span className="label">{String(CATEGORIES.length).padStart(2, "0")} فئات</span>
        </div>
        <ul className="divide-y divide-line">
          {CATEGORIES.map((c, i) => (
            <li key={c.slug}>
              <Link href={`/components?cat=${c.slug}`} className="group flex items-baseline gap-4 py-5 transition-transform duration-300 hover:-translate-x-1 sm:gap-8 sm:py-6">
                <span className="num text-[11px] text-muted">{String(i + 1).padStart(2, "0")}</span>
                <span className="display text-2xl transition-colors group-hover:text-accent sm:text-4xl">{c.label}</span>
                <span className="ms-auto hidden max-w-[18rem] text-[12px] leading-6 text-muted sm:block">{c.description}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* FEATURED */}
      <section className="shell mt-16 sm:mt-24">
        <div className="flex items-baseline justify-between border-b border-line pb-3">
          <h2 className="label">مختار</h2>
          <Link href="/components" className="label hover:text-ink">كل المكوّنات ←</Link>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {featured.map((item, i) => (
            <Reveal key={item.slug} delay={i * 0.05}>
              <ComponentPlate item={item} index={COMPONENTS.findIndex((c) => c.slug === item.slug)} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* HOW */}
      <section className="shell mt-16 sm:mt-24">
        <div className="border-b border-line pb-3">
          <h2 className="label">طريقة الاستخدام</h2>
        </div>
        <div className="mt-6 grid gap-8 sm:grid-cols-3 sm:gap-10">
          {[
            { t: "اختار", d: "اتفرج على الفئات أو افتح صفحة المكوّن اللي عاجبك." },
            { t: "جرّب", d: "المعاينة حقيقية — حرّك الماوس، دوس، اكتب، وشوف النتيجة." },
            { t: "انسخ", d: "زرار واحد للكود وزرار تاني للبرومبت العربي الجاهز." },
          ].map((s, i) => (
            <Reveal key={s.t} delay={i * 0.06}>
              <div className="border-t border-ink pt-3">
                <p className="num text-[11px] text-accent">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-2 text-lg font-semibold">{s.t}</h3>
                <p className="mt-1.5 text-[13px] leading-7 text-muted">{s.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CODE + PROMPT */}
      <section className="shell mt-16 sm:mt-24">
        <div className="grid gap-8 border-t border-line pt-6 lg:grid-cols-[1fr_1.15fr] lg:gap-12">
          <div>
            <p className="label">الكود والبرومبت</p>
            <h2 className="display mt-3 text-3xl sm:text-4xl">مش لازم تكتبه من الصفر.</h2>
            <p className="mt-4 max-w-md text-[13.5px] leading-8 text-muted">
              كل مكوّن معاه وصف عربي دقيق تقدر تلصقه في أي مساعد ذكاء اصطناعي وتطلع نسخة مطابقة، أو تعدّلها على مزاجك.
              والكود نفسه موجود كمان لو بتحب تنسخ على طول.
            </p>
            <Link href={`/components/${showcase.slug}`} className="mt-5 inline-flex items-center gap-2 border-b border-ink pb-1 text-[13px] font-medium">
              شوف المكوّن كامل <ArrowUpLeft className="h-3.5 w-3.5" />
            </Link>
            <div className="mt-8">
              <p className="label mb-3">برومبت: {showcase.title}</p>
              <p className="border-s border-accent ps-4 text-[13px] leading-8 text-ink/80">{showcase.prompt}</p>
            </div>
          </div>
          <CodePanel code={showcase.code} prompt={showcase.prompt} />
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="shell mt-16 sm:mt-24">
        <div className="flex items-baseline justify-between border-b border-line pb-3">
          <h2 className="label">أسئلة شائعة</h2>
          <span className="label">٠٥</span>
        </div>
        <div className="mt-2 divide-y divide-line">
          {FAQ.map((f, i) => (
            <details key={f.q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-baseline gap-4 [&::-webkit-details-marker]:hidden">
                <span className="num text-[11px] text-muted">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-[17px] font-medium sm:text-xl">{f.q}</span>
                <span className="ms-auto text-lg text-muted transition-transform duration-300 group-open:rotate-45">+</span>
              </summary>
              <p className="mt-2 max-w-2xl ps-8 text-[13px] leading-8 text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mt-20 bg-ink py-16 text-paper sm:mt-28 sm:py-24">
        <div className="shell">
          <h2 className="display text-[10vw] leading-[1.05] sm:text-[5vw]">
            ابدأ من <span className="text-accent">مكوّن</span> واحد.
          </h2>
          <div className="mt-8 flex flex-wrap items-center gap-6 border-t border-paper/20 pt-6">
            <Link href="/components" className="bg-paper px-5 py-3 text-[13px] font-medium text-ink transition-opacity hover:opacity-90">
              تصفّح المكتبة
            </Link>
            <a href={SITE.repo} target="_blank" rel="noreferrer" className="label !text-paper/60 underline decoration-paper/30 underline-offset-4">
              GitHub — {SITE.repo.replace("https://", "")}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
