"use client";

import Link from "next/link";
import { Plus } from "lucide-react";
import { useAuthStore } from "@/store/authStore";

export default function ListPropertyAction() {
  const authenticated = useAuthStore((state) => Boolean(state.accessToken));

  if (!authenticated) return null;

  return (
    <Link
      href="/post-property"
      className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-[#145c45] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#0f4937] sm:w-auto"
    >
      <Plus size={17} />
      List a property
    </Link>
  );
}
