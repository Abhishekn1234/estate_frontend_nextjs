import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Suspense } from "react";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AuthBootstrap from "@/components/layout/AuthBootstrap";
import ToastViewport from "@/components/ui/ToastViewport";

export const metadata: Metadata = {
  title: {
    default: "EstateHub | Find your place",
    template: "%s | EstateHub",
  },
  description:
    "Discover verified homes, apartments, and properties for sale and rent across India.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className="flex min-h-screen flex-col antialiased">
        <AuthBootstrap />
        <Suspense fallback={<div aria-hidden="true" className="sticky top-0 z-40 h-[68px] border-b border-[#e6e9e5] bg-[#fbfcfa]/95 sm:h-[77px]" />}>
          <Navbar />
        </Suspense>
        <main className="flex-1">{children}</main>
        <Footer />
        <ToastViewport />
      </body>
    </html>
  );
}
