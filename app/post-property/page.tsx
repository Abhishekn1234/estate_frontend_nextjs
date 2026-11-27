import type { Metadata } from "next";
import PostPropertyGate from "@/components/forms/PostPropertyGate";

export const metadata: Metadata = { title: "List your property" };

export default function PostPropertyPage() {
  return <PostPropertyGate />;
}
