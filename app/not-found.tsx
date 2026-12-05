import Link from "next/link";
import { Aurora } from "@/components/backgrounds";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[80vh] items-center justify-center overflow-hidden px-6">
      <Aurora />
      <div className="relative text-center">
        <p className="text-[7rem] font-black leading-none text-grad">404</p>
        <h1 className="mt-2 text-2xl font-black">الصفحة دي مش موجودة</h1>
        <p className="mx-auto mt-3 max-w-sm text-sm leading-7 text-muted">
          يمكن اللينك قديم أو المكوّن اتغيّر اسمه. جرّب ترجع للمكتبة.
        </p>
        <Link
          href="/components"
          className="mt-7 inline-flex rounded-full bg-[linear-gradient(100deg,var(--brand),var(--brand2))] px-6 py-3 text-sm font-bold text-white"
        >
          رجّعني للمكوّنات
        </Link>
      </div>
    </section>
  );
}
