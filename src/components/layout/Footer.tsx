"use client";

import Link from "next/link";
import { Building2 } from "lucide-react";
import { useAuthStore } from "@/store/authStore";

export default function Footer() {
  const authenticated = useAuthStore((state) => Boolean(state.accessToken));

  return (
    <footer className="mt-16 bg-[#13241d] text-white sm:mt-20">
      <div className="mx-auto grid max-w-[1320px] gap-9 px-5 py-10 sm:grid-cols-2 sm:gap-12 sm:py-14 lg:grid-cols-[1.4fr_1fr_1fr] lg:px-8">
        <div className="sm:col-span-2 lg:col-span-1">
          <Link href="/" className="inline-flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#d6eee0] text-[#145c45]">
              <Building2 size={21} />
            </span>
            <span className="text-xl font-bold tracking-tight">estatehub</span>
          </Link>
          <p className="mt-5 max-w-sm text-sm leading-7 text-[#b8c5bc]">
            A more thoughtful way to find your next place. Explore homes, connect with owners, and make your move with confidence.
          </p>
        </div>
        <div>
          <h2 className="text-sm font-bold uppercase tracking-[0.16em] text-[#b8c5bc]">Discover</h2>
          <div className="mt-5 flex flex-col gap-3 text-sm text-white/85 [&>a]:w-fit [&>a]:transition-colors [&>a:hover]:text-[#b9dfc2]">
            <Link href="/properties">Explore all homes</Link>
            <Link href="/properties?listingType=SALE">Homes for sale</Link>
            <Link href="/properties?listingType=RENT">Homes for rent</Link>
            {authenticated && <Link href="/post-property">List a property</Link>}
          </div>
        </div>
        <div>
          <h2 className="text-sm font-bold uppercase tracking-[0.16em] text-[#b8c5bc]">Your account</h2>
          <div className="mt-5 flex flex-col gap-3 text-sm text-white/85 [&>a]:w-fit [&>a]:transition-colors [&>a:hover]:text-[#b9dfc2]">
            {authenticated ? (
              <>
                <Link href="/profile">My profile</Link>
                <Link href="/saved-properties">Saved properties</Link>
                <Link href="/inquiries">My conversations</Link>
              </>
            ) : (
              <>
                <Link href="/login">Log in</Link>
                <Link href="/register">Create an account</Link>
              </>
            )}
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1320px] flex-col gap-2 px-5 py-5 text-xs leading-5 text-[#b8c5bc] sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <span>© EstateHub. Made for finding a place to belong.</span>
          <span>Built for better property discovery.</span>
        </div>
      </div>
    </footer>
  );
}
