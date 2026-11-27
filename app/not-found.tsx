import Link from "next/link";
import { ArrowLeft, House } from "lucide-react";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[55vh] max-w-2xl flex-col items-center justify-center px-5 py-16 text-center">
      <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#e6f0e7] text-[#286344]"><House size={28} /></span>
      <p className="mt-6 text-xs font-bold uppercase tracking-[0.17em] text-[#588067]">A little detour</p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight text-[#19372a]">We couldn’t find that place.</h1>
      <p className="mt-3 text-sm leading-6 text-[#78847b]">The listing may have been removed or the address might be out of date.</p>
      <Link href="/properties" className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#145c45] px-5 py-3 text-sm font-semibold text-white"><ArrowLeft size={16} /> Explore properties</Link>
    </section>
  );
}
