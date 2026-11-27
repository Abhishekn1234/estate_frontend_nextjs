"use client";

import Link from "next/link";
import { ArrowRight, LockKeyhole, Plus } from "lucide-react";
import PropertyForm from "@/components/forms/PropertyForm";
import { useAuthStore } from "@/store/authStore";

export default function PostPropertyGate() {
  const authenticated = useAuthStore((state) => Boolean(state.accessToken));
  const authReady = useAuthStore((state) => state.isReady);

  if (!authReady) {
    return (
      <div className="mx-auto max-w-[900px] px-4 py-8 sm:px-5 sm:py-10 lg:px-8 lg:py-14" aria-busy="true">
        <div className="h-[560px] animate-pulse rounded-2xl border border-[#e5e9e4] bg-white sm:rounded-[28px]" />
      </div>
    );
  }

  if (!authenticated) {
    return (
      <section className="mx-auto max-w-3xl px-4 py-12 sm:px-5 sm:py-20 lg:px-8">
        <div className="overflow-hidden rounded-2xl border border-[#e3eae2] bg-white text-center shadow-[0_30px_90px_-55px_rgba(27,65,48,0.35)] sm:rounded-[28px]">
          <div className="bg-[#123e30] px-6 py-10 text-white sm:px-10 sm:py-12">
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-[#c1e1ce]">
              <LockKeyhole size={25} />
            </span>
            <p className="mt-5 text-xs font-bold uppercase tracking-[0.18em] text-[#add5b9]">Owner access</p>
            <h1 className="mt-2 text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">Sign in to list your property</h1>
            <p className="mx-auto mt-3 max-w-lg text-sm leading-6 text-[#d0e0d5]">
              Create an account or sign in to publish and manage your listing. You can browse homes without an account.
            </p>
          </div>
          <div className="flex flex-col justify-center gap-3 p-6 sm:flex-row sm:p-8">
            <Link href="/login?redirect=%2Fpost-property" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#145c45] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#0f4937]">
              Log in <ArrowRight size={16} />
            </Link>
            <Link href="/register?redirect=%2Fpost-property" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[#d6dfd7] px-6 py-3 text-sm font-semibold text-[#365842] transition hover:bg-[#f1f6f1]">
              <Plus size={16} /> Create an account
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return <PropertyForm />;
}
