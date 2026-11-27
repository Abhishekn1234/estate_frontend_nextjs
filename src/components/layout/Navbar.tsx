"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Building2, Heart, LogOut, Menu, Plus, UserRound, X } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { authApi } from "@/services/api";
import { clearSessionHint } from "@/lib/sessionHint";
import { useAuthStore } from "@/store/authStore";
import { toast } from "@/store/toastStore";
import { getApiErrorMessage } from "@/lib/errors";

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const authenticated = useAuthStore((state) => Boolean(state.accessToken));
  const storedUserName = useAuthStore((state) => state.user?.name ?? "");
  const hasStoredUser = useAuthStore((state) => Boolean(state.user));
  const setUser = useAuthStore((state) => state.setUser);
  const [logoutError, setLogoutError] = useState("");

  useEffect(() => {
    let active = true;
    if (!authenticated || hasStoredUser) return () => { active = false; };

    authApi.currentUser()
      .then((user) => {
        if (active) setUser(user);
      })
      .catch((requestError: unknown) => {
        if (active) {
          toast.error(
            "Couldn’t load your account name",
            getApiErrorMessage(requestError, "Your account is still available. Try refreshing the page."),
          );
        }
      });

    return () => { active = false; };
  }, [authenticated, hasStoredUser, setUser]);

  const userName = storedUserName;

  async function logout() {
    setLogoutError("");
    try {
      await authApi.logout();
      useAuthStore.getState().clearAuth();
      clearSessionHint();
      setMenuOpen(false);
      toast.success("Signed out", "You have been securely logged out.");
      router.push("/");
      router.refresh();
    } catch {
      const message = "Could not sign out. Please try again.";
      setLogoutError(message);
      toast.error("Sign out failed", message);
    }
  }

  const links: { href: string; label: string; icon?: LucideIcon }[] = [
    { href: "/properties", label: "Explore homes" },
    ...(authenticated
      ? [
          { href: "/saved-properties", label: "Saved", icon: Heart },
          { href: "/inquiries", label: "Inquiries", icon: UserRound },
          { href: "/my-properties", label: "My listings", icon: Building2 },
        ]
      : []),
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-[#e6e9e5]/90 bg-[#fbfcfa]/95 shadow-[0_5px_24px_-22px_rgba(27,65,48,0.35)] backdrop-blur-xl">
      <nav className="mx-auto flex h-[68px] max-w-[1320px] items-center justify-between gap-3 px-4 sm:h-[76px] sm:px-5 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5" aria-label="EstateHub home">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#145c45] text-white">
            <Building2 size={21} strokeWidth={2.2} />
          </span>
          <span className="text-[20px] font-bold tracking-tight text-[#183329]">
            estate<span className="text-[#16805b]">hub</span>
          </span>
        </Link>

        <div className="hidden items-center gap-5 xl:gap-8 lg:flex">
          {links.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-1.5 text-sm font-medium transition ${
                pathname === href ? "text-[#145c45]" : "text-[#59645e] hover:text-[#145c45]"
              }`}
            >
              {Icon && <Icon size={16} />}
              {label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-2 xl:gap-3 lg:flex">
          {authenticated ? (
            <>
              <Link
                href="/profile"
                className={`inline-flex min-w-0 items-center gap-2 rounded-full px-2 py-2 text-sm font-semibold transition xl:px-3 ${
                  pathname === "/profile" ? "bg-[#edf4ee] text-[#145c45]" : "text-[#46544c] hover:bg-[#edf4ee]"
                }`}
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#dcebe0] text-[#245b40]">
                  <UserRound size={16} />
                </span>
                <span className="max-w-32 truncate">{userName || "My profile"}</span>
              </Link>
              <Link
                href="/post-property"
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-[#145c45] px-3 py-3 text-sm font-semibold text-white transition hover:bg-[#0f4937] xl:px-5"
              >
                <Plus size={17} />
                List your property
              </Link>
              <button
                onClick={logout}
                className="rounded-full p-3 text-[#66726b] transition hover:bg-[#edf2ee] hover:text-[#145c45]"
                aria-label="Log out"
                title="Log out"
              >
                <LogOut size={18} />
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className="px-3 py-2 text-sm font-semibold text-[#46544c] hover:text-[#145c45]">
                Log in
              </Link>
              <Link href="/register" className="rounded-full bg-[#145c45] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#0f4937]">
                Get started
              </Link>
            </>
          )}
        </div>

        <button
          className="rounded-xl p-2.5 text-[#284136] transition hover:bg-[#edf2ee] focus-visible:outline-offset-2 lg:hidden"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </nav>
      {menuOpen && (
        <div className="max-h-[calc(100dvh-68px)] overflow-y-auto border-t border-[#e6e9e5] bg-white px-4 py-4 shadow-lg sm:px-5 sm:py-5 lg:hidden">
          <div className="mx-auto flex max-w-[1320px] flex-col gap-1">
            {links.map(({ href, label, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                onClick={() => setMenuOpen(false)}
                aria-current={pathname === href ? "page" : undefined}
                className={`flex min-h-11 items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition hover:bg-[#f2f6f2] ${pathname === href ? "bg-[#f2f6f2] text-[#145c45]" : "text-[#46544c]"}`}
              >
                {Icon && <Icon size={17} />}
                {label}
              </Link>
            ))}
            {authenticated ? (
              <>
                <Link
                  href="/profile"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-[#245b40] hover:bg-[#f2f6f2]"
                >
                  <UserRound size={17} />
                  {userName || "My profile"}
                </Link>
                <Link href="/post-property" onClick={() => setMenuOpen(false)} className="mt-2 flex items-center justify-center gap-2 rounded-full bg-[#145c45] px-5 py-3 font-semibold text-white">
                  <Plus size={17} /> List your property
                </Link>
                <button onClick={logout} className="mt-2 flex items-center justify-center gap-2 rounded-full border border-[#dce4dd] px-5 py-3 font-semibold text-[#46544c]">
                  <LogOut size={17} /> Log out
                </button>
              </>
            ) : (
              <div className="mt-3 grid grid-cols-2 gap-3">
                <Link href="/login" onClick={() => setMenuOpen(false)} className="rounded-full border border-[#dce4dd] px-4 py-3 text-center font-semibold text-[#46544c]">Log in</Link>
                <Link href="/register" onClick={() => setMenuOpen(false)} className="rounded-full bg-[#145c45] px-4 py-3 text-center font-semibold text-white">Get started</Link>
              </div>
            )}
          </div>
        </div>
      )}
      {logoutError && <p role="alert" className="bg-[#fff4ef] px-5 py-2 text-center text-xs text-[#8d4b37]">{logoutError}</p>}
    </header>
  );
}
