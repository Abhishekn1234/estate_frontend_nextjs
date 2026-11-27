import type { Metadata } from "next";
import ProfileDashboard from "@/components/dashboard/ProfileDashboard";

export const metadata: Metadata = { title: "My profile" };

export default function ProfilePage() {
  return <ProfileDashboard />;
}
