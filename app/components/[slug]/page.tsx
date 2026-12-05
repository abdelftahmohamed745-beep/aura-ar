import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ChevronLeft } from "lucide-react";
import { Aurora } from "@/components/backgrounds";
import { DetailTabs } from "@/components/detail-tabs";
import { PreviewStage } from "@/components/component-card";
import { Reveal } from "@/components/ui";
import { COMPONENTS, getComponent } from "@/lib/registry";
import { catLabel } from "@/lib/site";

export function generateStaticParams() {
  return COMPONENTS.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const item = getComponent(slug);
  if (!item) return { title: "مكوّن غير موجود" };
  return { title: item.title, description: item.description };
}

export default async function ComponentPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = getComponent(slug);
  if (!item) notFound();

  const index = COMPONENTS.findIndex((c) => c.slug === item.slug);
  const prev = COMPONENTS[index - 1];
  const next = COMPONENTS[index + 1];
  const related = COMPONENTS.filter((c) => c.category === item.category && c.slug !== item.slug).slice(0, 3);

  return (
    <article className="relative overflow-hidden pb-20 pt-28 sm:pt-32">
      <Aurora className="opacity-50" />
      <div className="container-page relative">
        <Reveal>
          <nav className="flex items-center gap-1.5 text-[11px] text-muted">
            <Link href="/" className="hover:text-ink">الرئيسية</Link>
            <ChevronLeft className="h-3 w-3" />
            <Link href="/components" className="hover:text-ink">المكوّنات</Link>
            <ChevronLeft className="h-3 w-3" />
            <Link href={`/components?cat=${item.category}`} className="hover:text-ink">{catLabel(item.category)}</Link>
          </nav>

          <div className="mt-5 flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-line bg-surface px-3 py-1 text-[11px] font-semibold text-brand">
              {catLabel(item.category)}
            </span>
            {item.tags.map((t) => (
              <span key={t} className="rounded-full border border-line bg-surface px-3 py-1 text-[11px] text-muted">
                {t}
              </span>
            ))}
          </div>

          <h1 className="mt-5 text-3xl font-black leading-tight sm:text-5xl">{item.title}</h1>
          <p className="mt-4 max-w-2xl text-sm leading-8 text-muted">{item.description}</p>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="relative mt-10 overflow-hidden rounded-[1.75rem] border border-line bg-surface shadow-[0_40px_120px_-70px_rgba(0,0,0,.85)]">
            <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-brand3/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
              </div>
              <span className="text-[10px] text-muted">معاينة حقيقية — جرّبها بنفسك</span>
              <span className="w-10" />
            </div>
            <PreviewStage slug={item.slug} className="min-h-[340px] p-8 sm:p-10" />
          </div>
        </Reveal>

        <div className="mt-8">
          <DetailTabs code={item.code} prompt={item.prompt} title={`${item.slug}.tsx`} />
        </div>

        {related.length > 0 && (
          <section className="mt-16">
            <h2 className="text-sm font-bold text-muted">من نفس الفئة</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  href={`/components/${r.slug}`}
                  className="group rounded-2xl border border-line bg-surface p-5 transition hover:-translate-y-1 hover:border-brand/40"
                >
                  <h3 className="text-sm font-bold group-hover:text-brand">{r.title}</h3>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-6 text-muted">{r.description}</p>
                </Link>
              ))}
            </div>
          </section>
        )}

        <nav className="mt-14 flex items-center justify-between gap-4 border-t border-line pt-6">
          {prev ? (
            <Link href={`/components/${prev.slug}`} className="group flex items-center gap-2 text-xs font-bold text-muted hover:text-ink">
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              {prev.title}
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link href={`/components/${next.slug}`} className="group flex items-center gap-2 text-xs font-bold text-muted hover:text-ink">
              {next.title}
              <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
            </Link>
          ) : (
            <span />
          )}
        </nav>
      </div>
    </article>
  );
}
