import { LoaderCircle } from "lucide-react";

export default function Loading() {
  return (
    <div className="mx-auto flex min-h-[55vh] max-w-7xl flex-col items-center justify-center px-5 text-center">
      <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#e6f0e7] text-[#286344]">
        <LoaderCircle size={25} className="animate-spin" />
      </span>
      <p className="mt-5 text-sm font-semibold text-[#365642]">Finding the right places...</p>
      <p className="mt-1 text-xs text-[#89948b]">Just a moment while we get things ready.</p>
    </div>
  );
}
