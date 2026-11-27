import type { Metadata } from "next";
import MyProperties from "@/components/dashboard/MyProperties";

export const metadata: Metadata = { title: "My listings" };

export default function MyPropertiesPage() {
  return <MyProperties />;
}
