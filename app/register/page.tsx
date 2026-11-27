import type { Metadata } from "next";
import AuthPage from "@/components/forms/AuthPage";

export const metadata: Metadata = { title: "Create an account" };

export default function RegisterPage({
  searchParams,
}: {
  searchParams: Promise<{ redirect?: string }>;
}) {
  return <AuthPage mode="register" searchParams={searchParams} />;
}
