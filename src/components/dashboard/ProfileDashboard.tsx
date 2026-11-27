"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, Bookmark, Building2, CalendarDays, Mail, MessageCircle, Phone, ShieldCheck, UserRound } from "lucide-react";
import { authApi } from "@/services/api";
import { getApiErrorMessage } from "@/lib/errors";
import { formatDate } from "@/lib/utils";
import type { User } from "@/types/auth";
import FeedbackPanel from "@/components/ui/FeedbackPanel";
import { useAuthStore } from "@/store/authStore";
import { toast } from "@/store/toastStore";

const shortcuts = [
  { href: "/my-properties", label: "My listings", description: "Manage the properties you’ve shared.", icon: Building2 },
  { href: "/saved-properties", label: "Saved homes", description: "Return to the places on your shortlist.", icon: Bookmark },
  { href: "/inquiries", label: "Conversations", description: "Keep track of your property inquiries.", icon: MessageCircle },
];

export default function ProfileDashboard() {
  const authenticated = useAuthStore((state) => Boolean(state.accessToken));
  const authReady = useAuthStore((state) => state.isReady);
  const [user, setUser] = useState<User | null>(null);
  const [loadedKey, setLoadedKey] = useState(-1);
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let active = true;

    if (!authReady || !authenticated) return () => { active = false; };

    authApi.currentUser()
      .then((profile) => {
        if (active) {
          setUser(profile);
          setError("");
          setLoadedKey(reloadKey);
        }
      })
      .catch((requestError: unknown) => {
        if (active) {
          const message = getApiErrorMessage(requestError, "We couldn’t load your profile.");
          setError(message);
          setLoadedKey(reloadKey);
          toast.error("Profile unavailable", message);
        }
      })

    return () => { active = false; };
  }, [authenticated, authReady, reloadKey]);

  if (!authReady || (authenticated && loadedKey !== reloadKey)) {
    return <FeedbackPanel variant="loading" title="Loading your profile..." className="mx-auto mt-12 min-h-56 max-w-4xl border-0 py-20" />;
  }

  if (!authenticated) {
    return (
      <section className="mx-auto max-w-4xl px-5 py-20 text-center lg:px-8">
        <FeedbackPanel
          variant="empty"
          icon={<UserRound size={28} />}
          title="Sign in to view your profile"
          description="Your account details and property activity will be here."
          action={<Link href="/login?redirect=%2Fprofile" className="inline-flex rounded-full bg-[#145c45] px-5 py-3 text-sm font-semibold text-white">Log in</Link>}
        />
      </section>
    );
  }

  if (error || !user) {
    return (
      <section className="mx-auto max-w-4xl px-5 py-12 lg:px-8">
        <FeedbackPanel
          variant="error"
          title="Your profile is unavailable"
          description={error || "We couldn’t load your profile."}
          action={<button onClick={() => setReloadKey((key) => key + 1)} className="rounded-full bg-[#145c45] px-5 py-3 text-sm font-semibold text-white">Try again</button>}
        />
      </section>
    );
  }

  const initials = user.name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");

  return (
    <main className="mx-auto max-w-[1100px] px-4 py-8 sm:px-5 sm:py-10 lg:px-8 lg:py-14">
      <div className="relative overflow-hidden rounded-2xl bg-[#123e30] px-5 py-7 text-white sm:rounded-[28px] sm:px-10 sm:py-12">
        <div className="absolute -right-20 -top-32 h-80 w-80 rounded-full border border-white/10" />
        <div className="absolute -bottom-36 right-28 h-72 w-72 rounded-full bg-[#1c684a]/50 blur-3xl" />
        <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center">
          <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-[26px] bg-[#d6eee0] text-2xl font-bold text-[#145c45] shadow-lg shadow-black/10">
            {initials || <UserRound size={30} />}
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#add5b9]">Your EstateHub account</p>
            <h1 className="mt-2 break-words text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">Hello, {user.name}</h1>
            <p className="mt-2 text-sm text-[#d0e0d5]">Your home search and account details, all in one place.</p>
          </div>
          <span className="sm:ml-auto inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold text-[#e2f1e5]">
            <ShieldCheck size={15} /> {user.role === "ADMIN" ? "Administrator" : "EstateHub member"}
          </span>
        </div>
      </div>

      <div className="mt-6 grid gap-4 sm:mt-8 sm:gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <section className="min-w-0 rounded-2xl border border-[#e5ebe4] bg-white p-4 shadow-[0_20px_50px_-40px_rgba(27,65,48,0.3)] sm:rounded-[24px] sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#588067]">Account details</p>
              <h2 className="mt-2 text-xl font-semibold tracking-tight text-[#19372a]">Your information</h2>
            </div>
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#e6f0e7] text-[#286344]"><UserRound size={20} /></span>
          </div>

          <dl className="mt-7 divide-y divide-[#edf0eb]">
            <div className="flex gap-4 py-4 first:pt-0">
              <Mail size={18} className="mt-0.5 shrink-0 text-[#659274]" />
              <div><dt className="text-xs font-medium text-[#879188]">Email address</dt><dd className="mt-1 break-all text-sm font-semibold text-[#344b3b]">{user.email}</dd></div>
            </div>
            <div className="flex gap-4 py-4">
              <Phone size={18} className="mt-0.5 shrink-0 text-[#659274]" />
              <div><dt className="text-xs font-medium text-[#879188]">Phone number</dt><dd className="mt-1 text-sm font-semibold text-[#344b3b]">{user.phone || "Not added yet"}</dd></div>
            </div>
            <div className="flex gap-4 py-4 last:pb-0">
              <CalendarDays size={18} className="mt-0.5 shrink-0 text-[#659274]" />
              <div><dt className="text-xs font-medium text-[#879188]">Member since</dt><dd className="mt-1 text-sm font-semibold text-[#344b3b]">{user.createdAt ? formatDate(user.createdAt) : "EstateHub member"}</dd></div>
            </div>
          </dl>
          <p className="mt-6 rounded-xl bg-[#f5f8f4] px-4 py-3 text-xs leading-5 text-[#78847b]">
            Profile details are currently view-only. Account editing is not available yet.
          </p>
        </section>

        <section className="min-w-0 rounded-2xl border border-[#e5ebe4] bg-[#f7faf6] p-4 sm:rounded-[24px] sm:p-8">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#588067]">Your activity</p>
          <h2 className="mt-2 text-xl font-semibold tracking-tight text-[#19372a]">Quick access</h2>
          <div className="mt-5 space-y-3">
            {shortcuts.map(({ href, label, description, icon: Icon }) => (
              <Link key={href} href={href} className="group flex items-center gap-4 rounded-2xl border border-[#e7ece5] bg-white p-4 transition hover:border-[#cbdccd] hover:shadow-sm">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#eaf2eb] text-[#3d7654]"><Icon size={19} /></span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-semibold text-[#344b3b]">{label}</span>
                  <span className="mt-1 block text-xs leading-5 text-[#859087]">{description}</span>
                </span>
                <ArrowRight size={17} className="shrink-0 text-[#8a9b8e] transition group-hover:translate-x-1 group-hover:text-[#145c45]" />
              </Link>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
