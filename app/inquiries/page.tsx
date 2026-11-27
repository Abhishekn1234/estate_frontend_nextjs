import type { Metadata } from "next";
import InquiryDashboard from "@/components/dashboard/InquiryDashboard";

export const metadata: Metadata = { title: "Your conversations" };

export default function InquiriesPage() {
  return <InquiryDashboard />;
}
