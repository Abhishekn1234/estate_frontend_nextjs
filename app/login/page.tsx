import type { Metadata } from "next";
import AuthPage from "@/components/forms/AuthPage";

export const metadata: Metadata = { title: "Log in" };

export default function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ redirect?: string }>;
}) {
  return <AuthPage mode="login" searchParams={searchParams} />;
}
