"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Pencil, Trash2 } from "lucide-react";
import { propertyApi } from "@/services/api";
import { useAuthStore } from "@/store/authStore";
import { toast } from "@/store/toastStore";
import { getApiErrorMessage } from "@/lib/errors";

export default function PropertyOwnerTools({
  propertyId,
  ownerId,
}: {
  propertyId: string;
  ownerId?: string;
}) {
  const router = useRouter();
  const authenticated = useAuthStore((state) => Boolean(state.accessToken));
  const user = useAuthStore((state) => state.user);
  const [message, setMessage] = useState("");

  const canManage = Boolean(
    authenticated && user && ownerId &&
    (user.id === ownerId || user.role === "ADMIN"),
  );

  async function deleteListing() {
    if (!window.confirm("Remove this listing from public search?")) return;
    setMessage("");
    try {
      await propertyApi.remove(propertyId);
      toast.success("Listing removed", "The property is no longer active.");
      router.push("/my-properties");
      router.refresh();
    } catch (requestError) {
      const errorMessage = getApiErrorMessage(requestError, "We couldn’t remove this listing. Please try again.");
      setMessage(errorMessage);
      toast.error("Listing could not be removed", errorMessage);
    }
  }

  if (!canManage) return null;

  return (
    <div className="rounded-[20px] border border-[#e5ebe4] bg-[#f7faf6] p-4">
      <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#7b887e]">Manage listing</p>
      <div className="mt-3 flex flex-wrap gap-2">
        <Link href={`/properties/${propertyId}/edit`} className="inline-flex items-center gap-2 rounded-lg border border-[#d4dfd5] bg-white px-3 py-2 text-xs font-semibold text-[#365842] hover:bg-[#edf5ee]"><Pencil size={14} /> Edit</Link>
        <button onClick={deleteListing} className="inline-flex items-center gap-2 rounded-lg border border-[#edd8d2] bg-white px-3 py-2 text-xs font-semibold text-[#92533f] hover:bg-[#fff3ee]"><Trash2 size={14} /> Remove</button>
      </div>
      {message && <p role="alert" className="mt-2 text-xs text-[#92533f]">{message}</p>}
    </div>
  );
}
