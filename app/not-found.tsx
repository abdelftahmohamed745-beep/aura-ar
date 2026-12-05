import Link from "next/link";

export default function NotFound() {
  return (
    <section className="shell flex min-h-[70vh] flex-col justify-center pt-24">
      <p className="label">خطأ ٤٠٤</p>
      <h1 className="display mt-4 text-[16vw] leading-none sm:text-[8vw]">مش موجود.</h1>
      <p className="mt-4 max-w-sm text-[13.5px] leading-8 text-muted">الصفحة دي اتشالت أو اللينك قديم.</p>
      <Link href="/components" className="mt-8 w-fit border border-ink bg-ink px-5 py-3 text-[13px] text-paper">
        رجّعني للمكتبة
      </Link>
    </section>
  );
}
