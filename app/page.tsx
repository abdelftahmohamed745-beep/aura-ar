import { GithubIcon } from "@/components/icons";
import Link from "next/link";
import { ArrowUpLeft, MousePointer2, Sparkles, Wand2, LayoutGrid, MoveRight } from "lucide-react";
import { Aurora, GridLines, Meteors, Spotlight } from "@/components/backgrounds";
import { HeroShowcase } from "@/components/hero-showcase";
import { Counter, GlowButton, Marquee, Reveal, SectionHeading, ShimmerText, Stagger, StaggerItem, ScrollLine } from "@/components/ui";
import { ComponentCard } from "@/components/component-card";
import { CodeBlock, CopyChip } from "@/components/code-block";
import { Faq } from "@/components/faq";
import { COMPONENTS, getComponent } from "@/lib/registry";
import { CATEGORIES, SITE } from "@/lib/site";

const featured = ["shimmer-button", "glow-card", "spotlight-hero", "animated-tabs"]
  .map((s) => getComponent(s))
  .filter(Boolean) as typeof COMPONENTS;

const showcase = getComponent("animated-tabs")!;

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section id="top" className="relative overflow-hidden pb-20 pt-32 sm:pt-40">
        <Aurora />
        <GridLines className="opacity-60" />
        <Spotlight className="hidden md:block" />
        <div className="container-page relative">
          <div className="mx-auto max-w-3xl text-center">
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1.5 text-[11px] font-semibold text-muted backdrop-blur">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand opacity-75" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-brand" />
                </span>
                مكتبة عربية مفتوحة المصدر — نسخة 2026
              </span>
            </Reveal>

            <Reveal delay={0.08}>
              <h1 className="mt-6 text-[2.05rem] font-black leading-[1.35] sm:text-6xl sm:leading-[1.15]">
                واجهة عربية <ShimmerText>تتحرك صح</ShimmerText>
                <span className="sm:block"> من أول مرة</span>
              </h1>
            </Reveal>

            <Reveal delay={0.16}>
              <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-muted sm:text-lg">
                أزرار، كروت، هيرو، وأنيميشن — كل مكوّن شغال قدامك على الصفحة، ومعه الكود والبرومبت الجاهز. تنسخه وتركبه
                في مشروعك من غير ما تعيد بناء نفس الحاجة كل مرة.
              </p>
            </Reveal>

            <Reveal delay={0.24}>
              <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
                <GlowButton href="/components">
                  تصفّح المكوّنات
                  <ArrowUpLeft className="h-4 w-4" />
                </GlowButton>
                <GlowButton href={SITE.repo} variant="ghost">
                  <GithubIcon className="h-4 w-4" />
                  الكود على جيت هوب
                </GlowButton>
              </div>
            </Reveal>

            <Reveal delay={0.32}>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[11px] text-muted">
                <span className="flex items-center gap-1.5">
                  <span className="h-1 w-1 rounded-full bg-brand" /> RTL من الأساس
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="h-1 w-1 rounded-full bg-brand2" /> React + Tailwind
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="h-1 w-1 rounded-full bg-brand3" /> من غير مكتبات تقيلة
                </span>
              </div>
            </Reveal>
          </div>

          <HeroShowcase />
        </div>
      </section>

      {/* MARQUEE */}
      <section className="border-y border-line bg-surface/40 py-4">
        <Marquee
          items={["React", "Next.js", "Tailwind CSS", "Motion", "TypeScript", "RTL", "Dark Mode", "Accessible", "Copy & Paste"]}
        />
      </section>

      {/* STATS */}
      <section className="container-page py-16">
        <div className="grid grid-cols-2 gap-6 rounded-3xl border border-line bg-surface p-8 sm:grid-cols-4 sm:p-10">
          {[
            { to: COMPONENTS.length, suffix: "", label: "مكوّن جاهز" },
            { to: CATEGORIES.length, suffix: "", label: "فئة" },
            { to: 100, suffix: "%", label: "عربي و RTL" },
            { to: 30, suffix: "+", label: "دقيقة موفّرة لكل مكوّن" },
          ].map((s, i) => (
            <Reveal key={s.label} delay={i * 0.06} className="text-center">
              <p className="text-4xl font-black tabular-nums text-grad sm:text-5xl">
                <Counter to={s.to} suffix={s.suffix} />
              </p>
              <p className="mt-2 text-xs text-muted">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CATEGORIES */}
      <section id="categories" className="container-page py-10">
        <SectionHeading
          eyebrow="الفئات"
          title="اختار اللي محتاجه من أول نظرة"
          description="كل فئة فيها مكوّنات جاهزة بنفس مستوى التفاصيل: حركة ناعمة، ألوان متغيّرة، ودعم كامل للعربي."
        />
        <Stagger className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map((c) => {
            const count = COMPONENTS.filter((i) => i.category === c.slug).length;
            return (
              <StaggerItem key={c.slug}>
                <Link
                  href={`/components?cat=${c.slug}`}
                  className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-line bg-surface p-6 transition-all hover:-translate-y-1 hover:border-brand/40"
                >
                  <div className="pointer-events-none absolute -end-10 -top-10 h-28 w-28 rounded-full bg-brand/10 blur-2xl transition-opacity group-hover:opacity-100 sm:opacity-0" />
                  <div className="flex items-center justify-between">
                    <h3 className="text-base font-bold">{c.label}</h3>
                    <span className="rounded-full border border-line bg-bg px-2.5 py-0.5 text-[10px] text-muted">{count}</span>
                  </div>
                  <p className="mt-3 text-xs leading-6 text-muted">{c.description}</p>
                  <span className="mt-5 flex items-center gap-1.5 text-[11px] font-bold text-brand">
                    اتفرج <MoveRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
                  </span>
                </Link>
              </StaggerItem>
            );
          })}
        </Stagger>
      </section>

      {/* FEATURED */}
      <section className="container-page py-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading
            align="start"
            eyebrow="مختار بعناية"
            title="مكوّنات بتفرق في التفاصيل"
            description="دي الأكتر استخداماً — جرّبها بنفسك على الصفحة قبل ما تاخد الكود."
          />
          <Link href="/components" className="flex items-center gap-1.5 text-xs font-bold text-brand">
            كل المكوّنات <ArrowUpLeft className="h-3.5 w-3.5" />
          </Link>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {featured.map((item, i) => (
            <Reveal key={item.slug} delay={i * 0.06}>
              <ComponentCard item={item} index={i} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* HOW */}
      <section id="how" className="container-page py-16">
        <SectionHeading eyebrow="طريقة الاستخدام" title="تلات خطوات وخلاص" />
        <div className="relative mx-auto mt-12 max-w-2xl ps-10">
          <ScrollLine />
          {[
            { icon: LayoutGrid, title: "اختار المكوّن", text: "اتفرج على الفئات أو دوّر بالاسم. كل مكوّن ليه صفحة فيها معاينة حقيقية شغالة." },
            { icon: MousePointer2, title: "جرّبه بنفسك", text: "حرّك الماوس، دوس، اكتب في الحقل — المعاينة مش صورة، دي المكوّن نفسه." },
            { icon: Wand2, title: "انسخ الكود أو البرومبت", text: "زرار نسخ واحد للكود، وزرار تاني للبرومبت الجاهز لو بتشتغل بمساعد ذكاء اصطناعي." },
          ].map((s, i) => (
            <Reveal key={s.title} delay={i * 0.08} className="relative pb-10 last:pb-0">
              <span className="absolute -start-10 top-1 flex h-7 w-7 items-center justify-center rounded-full bg-[linear-gradient(140deg,var(--brand),var(--brand2))] text-[11px] font-bold text-white shadow-[0_8px_24px_-10px_var(--ring)] ring-4 ring-bg">
                {i + 1}
              </span>
              <div className="rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-brand/30">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-brand/10 text-brand">
                    <s.icon className="h-4 w-4" />
                  </span>
                  <h3 className="text-base font-bold">{s.title}</h3>
                </div>
                <p className="mt-3 text-[13px] leading-7 text-muted">{s.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CODE + PROMPT */}
      <section className="relative overflow-hidden py-16">
        <div className="container-page">
          <div className="relative overflow-hidden rounded-[2rem] border border-line bg-surface p-6 sm:p-10">
            <div className="pointer-events-none absolute -end-20 -top-24 h-72 w-72 rounded-full bg-brand2/15 blur-3xl" />
            <div className="grid items-start gap-8 lg:grid-cols-2">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-line bg-bg px-3 py-1 text-[11px] text-muted">
                  <Sparkles className="h-3 w-3 text-brand" /> برومبت جاهز
                </span>
                <h2 className="mt-4 text-3xl font-black leading-snug">مش لازم تكتب البرومبت من الصفر</h2>
                <p className="mt-4 text-sm leading-8 text-muted">
                  كل مكوّن معاه وصف تفصيلي بالعربي تقدر تلصقه في أي مساعد ذكاء اصطناعي وتطلع نسخة مطابقة — أو تعدّلها على
                  مزاجك. والكود نفسه موجود كمان لو بتحب تنسخ على طول.
                </p>
                <div className="mt-6 rounded-2xl border border-line bg-bg p-5">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-bold text-muted">برومبت: {showcase.title}</span>
                    <CopyChip text={showcase.prompt} label="نسخ البرومبت" icon="prompt" />
                  </div>
                  <p className="mt-3 text-xs leading-7 text-muted">{showcase.prompt}</p>
                </div>
                <Link
                  href={`/components/${showcase.slug}`}
                  className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold text-brand"
                >
                  شوف المكوّن كامل <ArrowUpLeft className="h-3.5 w-3.5" />
                </Link>
              </div>
              <CodeBlock code={showcase.code} title={showcase.slug + ".tsx"} />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="container-page py-16">
        <SectionHeading eyebrow="أسئلة شائعة" title="اللي بيسأل عنه الكل" />
        <Faq />
      </section>

      {/* CTA */}
      <section className="container-page pb-8 pt-6">
        <div className="relative isolate overflow-hidden rounded-[2rem] border border-line bg-[#07070d] px-6 py-16 text-center">
          <Meteors count={16} />
          <div className="pointer-events-none absolute inset-x-0 -bottom-24 h-64 bg-brand/25 blur-[90px]" />
          <div className="relative">
            <h2 className="text-3xl font-black leading-snug text-white sm:text-4xl">
              جاهز تبني حاجة شكلها <span className="text-grad">مختلف</span>؟
            </h2>
            <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-white/60">
              ابدأ من المكوّنات، وخد الكود اللي يعجبك. المكتبة كلها مفتوحة المصدر ومجانية.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/components"
                className="rounded-full bg-white px-6 py-3 text-sm font-bold text-neutral-900 transition hover:bg-white/90"
              >
                ابدأ التصفح
              </Link>
              <a
                href={SITE.repo}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm font-bold text-white transition hover:bg-white/5"
              >
                <GithubIcon className="h-4 w-4" /> جيت هوب
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
