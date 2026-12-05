import type { Metadata } from "next";
import { Suspense } from "react";
import { MaskLine } from "@/components/ui";
import { BrowseList } from "@/components/browse-list";
import { COMPONENTS } from "@/lib/registry";

export const metadata: Metadata = {
  title: "المكوّنات",
  description: "كل مكوّنات المكتبة: معاينة شغالة، كود، وبرومبت عربي.",
};

export default function ComponentsPage() {
  return (
    <section className="shell pt-24 sm:pt-28">
      <div className="flex items-center justify-between border-b border-line pb-3">
        <span className="label">الفهرس</span>
        <span className="label">{String(COMPONENTS.length).padStart(2, "0")} مكوّن</span>
      </div>
      <h1 className="display mt-8 text-[12vw] leading-[1.05] sm:text-[5.4vw]">
        <MaskLine>كل المكوّنات</MaskLine>
      </h1>
      <p className="mt-5 max-w-lg text-[13.5px] leading-8 text-muted">
        افتح أي مكوّن تشوفه شغّال، وتاخد الكود والبرومبت بتاعه. كلهم مبنيين على نفس الهوية: نفس الألوان، نفس المسافات،
        نفس الحركة.
      </p>
      <div className="mt-10">
        <Suspense fallback={<div className="h-40" />}>
          <BrowseList items={COMPONENTS} />
        </Suspense>
      </div>
    </section>
  );
}
