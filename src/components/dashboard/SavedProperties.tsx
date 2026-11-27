"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Bookmark, Trash2 } from "lucide-react";
import { savedPropertyApi } from "@/services/api";
import PropertyCard from "@/components/property/PropertyCard";
import type { PropertySummary } from "@/types/property";
import PageHeading from "@/components/ui/PageHeading";
import FeedbackPanel from "@/components/ui/FeedbackPanel";
import { getApiErrorMessage } from "@/lib/errors";
import { toast } from "@/store/toastStore";

export default function SavedProperties() {
  const [properties, setProperties] = useState<PropertySummary[]>([]);
  const [cursor, setCursor] = useState<string | null>(null);
  const [nextCursor, setNextCursor] = useState<string | null>(null);
  const [hasMore, setHasMore] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    savedPropertyApi.list(12, cursor ?? undefined)
      .then((result) => {
        if (!active) return;
        const loadedProperties = result.items.map((entry) => entry.property);
        setProperties((current) => cursor ? [...current, ...loadedProperties] : loadedProperties);
        setHasMore(result.pagination.hasMore);
        setNextCursor(result.pagination.nextCursor);
      })
      .catch((requestError: unknown) => {
        if (!active) return;
        const message = getApiErrorMessage(requestError, "We couldn’t load your saved homes.");
        setError(message);
        toast.error("Saved homes are unavailable", message);
      })
      .finally(() => active && setLoading(false));
    return () => { active = false; };
  }, [cursor]);

  async function remove(id: string) {
    try {
      await savedPropertyApi.remove(id);
      setProperties((items) => items.filter((property) => property.id !== id));
      toast.success("Removed from saved homes");
    } catch (requestError) {
      const message = getApiErrorMessage(requestError, "We couldn’t remove that saved home. Please try again.");
      setError(message);
      toast.error("Couldn’t remove saved home", message);
    }
  }

  return (
    <section className="mx-auto max-w-[1320px] px-4 py-8 sm:px-5 sm:py-10 lg:px-8 lg:py-14">
      <PageHeading eyebrow="Your shortlist" title="Saved places" description="Keep the homes that feel right close by." />
      {loading && properties.length === 0 ? (
        <FeedbackPanel variant="loading" title="Loading saved places..." className="mt-8 min-h-60 border-0 py-20" />
      ) : error && properties.length === 0 ? (
        <FeedbackPanel variant="error" title="Saved homes are unavailable" description={error} className="mt-8 py-8" />
      ) : properties.length ? (
        <>
          {error && <FeedbackPanel variant="error" title="Could not load more saved homes" description={error} className="mt-6 py-6" />}
          <div className="mt-6 grid gap-4 sm:mt-8 sm:gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {properties.map((property) => (
              <div key={property.id} className="relative">
                <PropertyCard property={property} />
                <button onClick={() => remove(property.id)} className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/80 bg-white/95 text-[#91523e] shadow-md transition hover:bg-[#fff0e9] sm:right-4 sm:top-4" title="Remove from saved properties" aria-label="Remove from saved properties"><Trash2 size={16} /></button>
              </div>
            ))}
          </div>
          {hasMore && nextCursor && (
            <div className="mt-8 text-center">
              <button
                onClick={() => { setError(""); setLoading(true); setCursor(nextCursor); }}
                disabled={loading}
                className="rounded-full border border-[#ccdbcf] bg-white px-6 py-3 text-sm font-semibold text-[#245b40] hover:bg-[#edf4ee] disabled:opacity-60"
              >
                {loading ? "Loading..." : "Load more saved homes"}
              </button>
            </div>
          )}
        </>
      ) : (
        <FeedbackPanel
          className="mt-8"
          icon={<Bookmark size={28} />}
          title="Your shortlist starts here"
          description="Save homes you love and compare them when you’re ready."
          action={<Link href="/properties" className="inline-flex rounded-full bg-[#145c45] px-5 py-3 text-sm font-semibold text-white">Explore homes</Link>}
        />
      )}
    </section>
  );
}
