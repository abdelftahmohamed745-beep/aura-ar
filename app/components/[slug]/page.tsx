import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpLeft } from "lucide-react";
import { CodePanel } from "@/components/code-panel";
import { PreviewPlate } from "@/components/plate";
import { MaskLine, Reveal } from "@/components/ui";
import { COMPONENTS, getComponent } from "@/lib/registry";
import { catIndex, catLabel } from "@/lib/site";

export function generateStaticParams() {
  return COMPONENTS.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const item = getComponent(slug);
  if (!item) return { title: "غير موجود" };
  return { title: item.title, description: item.description };
}

export default async function ComponentPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = getComponent(slug);
  if (!item) notFound();

  const i = COMPONENTS.findIndex((c) => c.slug === item.slug);
  const prev = COMPONENTS[i - 1];
  const next = COMPONENTS[i + 1];

  return (
    <article className="shell pt-24 sm:pt-28">
      <div className="flex items-center justify-between border-b border-line pb-3">
        <Link href="/components" className="label hover:text-ink">← كل المكوّنات</Link>
        <span className="label">{catIndex(item.category)} / {catLabel(item.category)}</span>
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-[1.4fr_1fr] sm:items-end sm:gap-12">
        <h1 className="display text-[11vw] leading-[1.05] sm:text-[4.6vw]">
          <MaskLine>{item.title}</MaskLine>
        </h1>
        <Reveal delay={0.1}>
          <p className="text-[13.5px] leading-8 text-ink/80">{item.description}</p>
          <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2">
            {item.tags.map((t) => (
              <span key={t} className="label">{t}</span>
            ))}
          </div>
        </Reveal>
      </div>

      <div className="mt-10 border border-line bg-plate">
        <PreviewPlate slug={item.slug} zoom className="min-h-[320px] sm:min-h-[440px]" />
      </div>

      <div className="mt-4 flex items-baseline justify-between">
        <span className="label">معاينة حقيقية — جرّبها</span>
        <span className="label" dir="ltr">{String(i + 1).padStart(2, "0")} / {String(COMPONENTS.length).padStart(2, "0")}</span>
      </div>

      <div className="mt-10">
        <CodePanel code={item.code} prompt={item.prompt} />
      </div>

      <nav className="mt-14 grid grid-cols-2 divide-x divide-line border-y border-line">
        <div className="py-5 pe-4">
          {prev ? (
            <Link href={`/components/${prev.slug}`} className="group block">
              <span className="label">السابق</span>
              <span className="mt-1 block text-base font-medium transition-colors group-hover:text-accent">{prev.title}</span>
            </Link>
          ) : (
            <span className="label opacity-40">السابق</span>
          )}
        </div>
        <div className="py-5 ps-4 text-end">
          {next ? (
            <Link href={`/components/${next.slug}`} className="group block">
              <span className="label">التالي</span>
              <span className="mt-1 block text-base font-medium transition-colors group-hover:text-accent">{next.title}</span>
            </Link>
          ) : (
            <span className="label opacity-40">التالي</span>
          )}
        </div>
      </nav>

      <div className="mt-10">
        <a href="https://github.com/abdelftahmohamed745-beep/aura-ar" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 border-b border-ink pb-1 text-[13px] font-medium">
          شوف الكود على جيت هوب <ArrowUpLeft className="h-3.5 w-3.5" />
        </a>
      </div>
    </article>
  );
}
