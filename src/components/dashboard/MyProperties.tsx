"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Pencil, Plus, Trash2 } from "lucide-react";
import { propertyApi } from "@/services/api";
import { formatPrice } from "@/lib/utils";
import type { PropertySummary } from "@/types/property";
import PageHeading from "@/components/ui/PageHeading";
import FeedbackPanel from "@/components/ui/FeedbackPanel";
import { getApiErrorMessage } from "@/lib/errors";
import { toast } from "@/store/toastStore";

export default function MyProperties() {
  const router = useRouter();
  const [properties, setProperties] = useState<PropertySummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    propertyApi.mine(50)
      .then((result) => setProperties(result.items))
      .catch((requestError: unknown) => {
        const message = getApiErrorMessage(requestError, "We couldn’t load your listings.");
        setError(message);
        toast.error("Your listings are unavailable", message);
      })
      .finally(() => setLoading(false));
  }, []);

  async function remove(propertyId: string) {
    if (!window.confirm("Remove this listing from public search?")) return;
    try {
      await propertyApi.remove(propertyId);
      setProperties((items) => items.filter((property) => property.id !== propertyId));
      toast.success("Listing removed", "The property is no longer active.");
      router.refresh();
    } catch (requestError) {
      const message = getApiErrorMessage(requestError, "We couldn’t remove that listing. Please try again.");
      setError(message);
      toast.error("Listing could not be removed", message);
    }
  }

  return (
    <section className="mx-auto max-w-[1050px] px-4 py-8 sm:px-5 sm:py-10 lg:px-8 lg:py-14">
      <PageHeading
        eyebrow="Your homes"
        title="My listings"
        description="Keep your property details up to date."
        action={<Link href="/post-property" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#145c45] px-5 py-3 text-sm font-semibold text-white hover:bg-[#0f4937]"><Plus size={17} /> Add a listing</Link>}
      />
      {loading ? (
        <FeedbackPanel variant="loading" title="Loading your listings..." className="mt-8 min-h-56 border-0 py-20" />
      ) : error ? (
        <FeedbackPanel variant="error" title="Your listings are unavailable" description={error} className="mt-8 py-8" />
      ) : properties.length ? (
        <div className="mt-6 space-y-3 sm:mt-8 sm:space-y-4">
          {properties.map((property) => (
            <article key={property.id} className="flex min-w-0 flex-col gap-4 rounded-2xl border border-[#e6ebe5] bg-white p-3 shadow-[0_12px_36px_-32px_rgba(27,65,48,0.35)] sm:flex-row sm:items-center sm:gap-5 sm:rounded-[20px] sm:p-4">
              <Link href={`/properties/${property.id}`} className="flex min-w-0 flex-1 items-center gap-4">
                <div className="h-20 w-24 shrink-0 overflow-hidden rounded-xl bg-[#e6eee6] sm:h-24 sm:w-32">
                  {property.images?.[0] ? <Image src={property.images[0].imageUrl} alt="" width={128} height={96} sizes="128px" className="h-full w-full object-cover" /> : <div className="h-full w-full bg-gradient-to-br from-[#dcebe0] to-[#f0dfc7]" />}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-lg font-bold text-[#244132]">{formatPrice(property.price)}</p>
                  <h2 className="mt-1 truncate font-semibold text-[#465a4d]">{property.title}</h2>
                  <p className="mt-1 text-xs text-[#879188]">{property.locality}, {property.city} · {property.listingType === "SALE" ? "For sale" : "For rent"}</p>
                  <span className={`mt-2 inline-flex rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.1em] ${property.isActive === false ? "bg-[#f1eeee] text-[#817775]" : "bg-[#edf5ee] text-[#39714e]"}`}>{property.isActive === false ? "Inactive" : "Active"}</span>
                </div>
              </Link>
              <div className="flex flex-wrap items-center gap-2 sm:shrink-0 sm:flex-col sm:items-stretch">
                <Link href={`/properties/${property.id}/edit`} className="inline-flex items-center gap-2 rounded-lg border border-[#d5e0d6] px-3 py-2 text-xs font-semibold text-[#365842] hover:bg-[#edf5ee]"><Pencil size={14} /> Edit</Link>
                <button onClick={() => remove(property.id)} className="inline-flex items-center gap-2 rounded-lg border border-[#edd8d2] px-3 py-2 text-xs font-semibold text-[#92533f] hover:bg-[#fff3ee]"><Trash2 size={14} /> Remove</button>
                <Link href={`/properties/${property.id}`} className="hidden items-center gap-1 px-2 py-2 text-xs font-bold text-[#668070] sm:inline-flex">View <ArrowRight size={13} /></Link>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <FeedbackPanel
          variant="empty"
          className="mt-8"
          icon={<Plus size={28} />}
          title="Your first listing starts here"
          description="Share your space with someone looking for their next home."
          action={<Link href="/post-property" className="inline-flex rounded-full bg-[#145c45] px-5 py-3 text-sm font-semibold text-white">Create a listing</Link>}
        />
      )}
    </section>
  );
}
