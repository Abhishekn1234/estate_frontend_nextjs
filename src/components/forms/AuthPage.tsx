import { Suspense } from "react";
import AuthForm from "@/components/forms/AuthForm";

type Props = {
  mode: "login" | "register";
  searchParams: Promise<{ redirect?: string }>;
};

async function AuthContent({ mode, searchParams }: Props) {
  const { redirect } = await searchParams;

  return (
    <section className={`mx-auto px-4 sm:px-5 lg:px-8 ${
      mode === "register"
        ? "max-w-[1180px] py-6 sm:py-9 lg:py-12"
        : "max-w-[1120px] py-10 lg:py-14"
    }`}>
      <AuthForm mode={mode} redirectTo={redirect} />
    </section>
  );
}

export default function AuthPage({ mode, searchParams }: Props) {
  return (
    <Suspense
      fallback={
        <section className={`mx-auto px-4 sm:px-5 lg:px-8 ${
          mode === "register"
            ? "max-w-[1180px] py-6 sm:py-9 lg:py-12"
            : "max-w-[1120px] py-8 sm:py-10 lg:py-14"
        }`}>
          <div className={`animate-pulse rounded-2xl border border-[#e5e9e4] bg-white sm:rounded-[28px] ${
            mode === "register" ? "min-h-[620px] lg:min-h-[600px]" : "min-h-[560px] lg:min-h-[650px]"
          }`} />
        </section>
      }
    >
      <AuthContent mode={mode} searchParams={searchParams} />
    </Suspense>
  );
}
