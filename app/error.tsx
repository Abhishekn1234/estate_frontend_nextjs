"use client";

import { useEffect } from "react";
import { RefreshCw } from "lucide-react";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="mx-auto flex min-h-[55vh] max-w-3xl flex-col items-center justify-center px-5 py-16 text-center">
      <div className="rounded-[24px] border border-[#f1d5ca] bg-[#fff5f0] px-7 py-10 sm:px-12">
        <h1 className="text-2xl font-semibold text-[#8d4b37]">We couldn’t load this page</h1>
        <p className="mt-3 text-sm leading-6 text-[#8d6a5d]">
          Please try again. If the problem continues, check that the backend API is running.
        </p>
        <button
          onClick={reset}
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#145c45] px-5 py-3 text-sm font-semibold text-white hover:bg-[#0f4937]"
        >
          <RefreshCw size={16} /> Try again
        </button>
      </div>
    </section>
  );
}
