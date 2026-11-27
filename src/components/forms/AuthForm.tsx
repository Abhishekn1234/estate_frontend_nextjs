"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { ArrowRight, Check, Eye, EyeOff, KeyRound, UserRound } from "lucide-react";
import { authApi } from "@/services/api";
import type { LoginInput, RegisterInput } from "@/types/auth";
import FormField from "@/components/ui/FormField";
import { getApiErrorMessage } from "@/lib/errors";
import { setSessionHint } from "@/lib/sessionHint";
import { useAuthStore } from "@/store/authStore";
import { toast } from "@/store/toastStore";

type Props = {
  mode: "login" | "register";
  redirectTo?: string;
};

export default function AuthForm({ mode, redirectTo }: Props) {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const isRegister = mode === "register";

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);
    const formData = new FormData(event.currentTarget);

    try {
      if (isRegister) {
        const payload: RegisterInput = {
          name: String(formData.get("name") ?? "").trim(),
          email: String(formData.get("email") ?? "").trim().toLowerCase(),
          password: String(formData.get("password") ?? ""),
        };
        const result = await authApi.register(payload);
        useAuthStore.getState().setAuth(result.accessToken, result.user);
        setSessionHint();
        toast.success("Account created", "Welcome to EstateHub.");
      } else {
        const payload: LoginInput = {
          email: String(formData.get("email") ?? "").trim().toLowerCase(),
          password: String(formData.get("password") ?? ""),
        };
        const result = await authApi.login(payload);
        useAuthStore.getState().setAuth(result.accessToken, result.user);
        setSessionHint();
        toast.success("Signed in successfully", `Welcome back, ${result.user.name}.`);
      }

      const safeRedirect = redirectTo?.startsWith("/") && !redirectTo.startsWith("//")
        ? redirectTo
        : "/properties";
      router.replace(safeRedirect);
      router.refresh();
    } catch (requestError) {
      const message = getApiErrorMessage(requestError, "We couldn’t complete that request. Please try again.");
      setError(message);
      toast.error(isRegister ? "Account creation failed" : "Sign-in failed", message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className={`grid overflow-hidden rounded-2xl border border-[#e5e9e4] bg-white shadow-[0_30px_90px_-55px_rgba(27,65,48,0.35)] sm:rounded-[28px] lg:grid-cols-[0.88fr_1.12fr] ${
      isRegister ? "lg:min-h-[600px]" : "min-h-[560px] lg:min-h-[650px]"
    }`}>
      <div className={`relative flex-col justify-between overflow-hidden bg-[#123e30] text-white ${
        isRegister
          ? "flex min-h-[190px] p-6 sm:min-h-[220px] sm:p-8 lg:min-h-0 lg:p-10 xl:p-12"
          : "hidden p-10 lg:flex xl:p-12"
      }`}>
        <div className="absolute -right-36 -top-32 h-96 w-96 rounded-full border border-white/10" />
        <div className="absolute -bottom-28 -left-20 h-80 w-80 rounded-full bg-[#1c684a]/50 blur-3xl" />
        <div className="relative">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10"><KeyRound size={21} /></span>
          <p className="mt-5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#add5b9] sm:mt-7 sm:text-xs">A fresh start</p>
          <h1 className={`mt-3 font-semibold leading-tight tracking-[-0.04em] ${
            isRegister ? "max-w-xl text-2xl sm:text-3xl lg:text-4xl xl:text-5xl" : "text-4xl xl:text-5xl"
          }`}>
            {isRegister ? "Your next chapter starts here." : "Welcome back to the search."}
          </h1>
          <p className={`mt-3 leading-6 text-[#d0e0d5] sm:mt-5 sm:leading-7 ${
            isRegister ? "max-w-lg text-sm sm:text-base" : "max-w-sm"
          }`}>
            {isRegister
              ? "Save the places you love, talk directly with owners, and find the home that feels right."
              : "Pick up where you left off and keep looking for a place to belong."}
          </p>
          {isRegister && (
            <div className="mt-4 hidden flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-[#d7e7dc] sm:flex lg:mt-8">
              <span className="inline-flex items-center gap-1.5"><Check size={14} className="text-[#a8d7b8]" /> Save favourite homes</span>
              <span className="inline-flex items-center gap-1.5"><Check size={14} className="text-[#a8d7b8]" /> Contact owners directly</span>
            </div>
          )}
        </div>
        <p className="relative mt-4 hidden text-sm text-[#c2d7c8] lg:block">A little closer to feeling at home.</p>
      </div>

      <div className={`flex items-center justify-center px-5 sm:px-10 lg:px-14 ${
        isRegister ? "py-7 sm:py-9 lg:py-12" : "py-9 sm:py-12"
      }`}>
        <div className={`w-full ${isRegister ? "max-w-[460px]" : "max-w-[430px]"}`}>
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#e6f0e7] text-[#286344] sm:h-12 sm:w-12">
            <UserRound size={22} />
          </span>
          <p className="mt-5 text-xs font-bold uppercase tracking-[0.16em] text-[#588067] sm:mt-7">{isRegister ? "Join EstateHub" : "Your account"}</p>
          <h2 className="mt-2 text-[clamp(1.7rem,6vw,1.95rem)] font-semibold tracking-[-0.04em] text-[#19372a]">{isRegister ? "Create your account" : "Good to see you again"}</h2>
          <p className="mt-2 text-sm leading-6 text-[#78847b]">{isRegister ? "Your home search, all in one place." : "Sign in to pick up your property journey."}</p>

          {isRegister && (
            <div className="mt-4 flex items-start gap-2 rounded-xl border border-[#e2ece2] bg-[#f7faf6] px-3.5 py-3 text-xs leading-5 text-[#607365] sm:hidden">
              <Check size={15} className="mt-0.5 shrink-0 text-[#4c8669]" />
              <span>Create an account to save favourite homes and contact owners directly.</span>
            </div>
          )}

          <form onSubmit={submit} className="mt-6 space-y-4 sm:mt-7">
            {isRegister && (
              <FormField label="Full name">
                <input required name="name" autoComplete="name" minLength={2} maxLength={100} className="form-input mt-2 h-12" placeholder="How should we call you?" />
              </FormField>
            )}
            <FormField label="Email address">
              <input required name="email" type="email" autoComplete="email" className="form-input mt-2 h-12" placeholder="you@example.com" />
            </FormField>
            <FormField label="Password">
              <span className="relative mt-2 block">
                <input required name="password" type={showPassword ? "text" : "password"} autoComplete={isRegister ? "new-password" : "current-password"} minLength={isRegister ? 8 : undefined} maxLength={100} className="form-input h-12 pr-12" placeholder={isRegister ? "At least 8 characters" : "Enter your password"} />
                <button type="button" onClick={() => setShowPassword((shown) => !shown)} className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-[#7d8981] hover:text-[#275b40]" aria-label={showPassword ? "Hide password" : "Show password"}>
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </span>
            </FormField>
            {error && <p role="alert" aria-live="polite" className="break-words rounded-xl border border-[#f1d5ca] bg-[#fff5f0] px-4 py-3 text-sm text-[#8d4b37]">{error}</p>}
            <button disabled={loading} className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#145c45] font-semibold text-white transition hover:bg-[#0f4937] disabled:cursor-not-allowed disabled:opacity-60">
              {loading ? "One moment..." : isRegister ? "Create account" : "Log in"}
              {!loading && <ArrowRight size={17} />}
            </button>
          </form>

          <p className="mt-5 text-center text-sm text-[#77837a] sm:mt-6">
            {isRegister ? "Already have an account?" : "New to EstateHub?"}{" "}
            <Link href={isRegister ? "/login" : "/register"} className="font-bold text-[#145c45] hover:underline">
              {isRegister ? "Log in" : "Create an account"}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
