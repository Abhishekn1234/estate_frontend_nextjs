import type { Metadata } from "next";
import { Suspense } from "react";
import FeedbackPanel from "@/components/ui/FeedbackPanel";
import PropertyExplorer from "@/components/property/PropertyExplorer";

export const metadata: Metadata = {
  title: "Explore properties",
  description: "Sign in to search homes and properties for sale or rent.",
};

export default function PropertiesPage() {
  return (
    <Suspense
      fallback={
        <FeedbackPanel
          variant="loading"
          title="Checking your account..."
          className="mx-auto mt-10 min-h-56 max-w-5xl border-0 py-20"
        />
      }
    >
      <PropertyExplorer />
    </Suspense>
  );
}
