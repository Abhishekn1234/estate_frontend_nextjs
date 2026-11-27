import type { Metadata } from "next";
import SavedProperties from "@/components/dashboard/SavedProperties";

export const metadata: Metadata = { title: "Saved places" };

export default function SavedPropertiesPage() {
  return <SavedProperties />;
}
