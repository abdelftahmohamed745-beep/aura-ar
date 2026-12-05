import { Suspense } from "react";
import type { Metadata } from "next";
import { Aurora, GridLines } from "@/components/backgrounds";
import { BrowseClient } from "@/components/browse-client";
import { Reveal, ShimmerText } from "@/components/ui";
import { COMPONENTS } from "@/lib/registry";

export const metadata: Metadata = {
  title: "كل المكوّنات",
  description: "تصفّح مكتبة المكوّنات العربية: أزرار، كروت، هيرو، نصوص، حركة، تنقل، وفورم.",
};

export default function ComponentsPage() {
  return (
    <section className="relative overflow-hidden pb-20 pt-32 sm:pt-36">
      <Aurora className="opacity-70" />
      <GridLines className="opacity-50" />
      <div className="container-page relative">
        <Reveal>
          <p className="text-xs font-bold text-brand">المكتبة</p>
          <h1 className="mt-3 max-w-2xl text-4xl font-black leading-tight sm:text-5xl">
            كل <ShimmerText>المكوّنات</ShimmerText> في مكان واحد
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-8 text-muted">
            {COMPONENTS.length} مكوّن جاهز، كل واحد بمعاينة حقيقية شغالة، وكود وبرومبت تنسخهم على طول.
          </p>
        </Reveal>

        <div className="mt-10">
          <Suspense fallback={<div className="h-40" />}>
            <BrowseClient items={COMPONENTS} />
          </Suspense>
        </div>
      </div>
    </section>
  );
}
