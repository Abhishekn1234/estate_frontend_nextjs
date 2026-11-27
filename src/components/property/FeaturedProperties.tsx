"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, Building2 } from "lucide-react";
import PropertyCard from "@/components/property/PropertyCard";
import { getApiErrorMessage } from "@/lib/errors";
import { propertyApi } from "@/services/api";
import { useAuthStore } from "@/store/authStore";
import { toast } from "@/store/toastStore";
import type { PropertySummary } from "@/types/property";

type FeaturedState = {
  token: string;
  properties: PropertySummary[];
  error: string;
};

export default function FeaturedProperties() {
  const token = useAuthStore((state) => state.accessToken);
  const authReady = useAuthStore((state) => state.isReady);
  const [result, setResult] = useState<FeaturedState | null>(null);

  useEffect(() => {
    let active = true;
    if (!token) return () => { active = false; };

    propertyApi.list({ limit: 3, sort: "newest" })
      .then(({ items }) => {
        if (active) setResult({ token, properties: items, error: "" });
      })
      .catch((requestError: unknown) => {
        if (!active) return;
        const message = getApiErrorMessage(requestError, "We couldn’t load featured listings.");
        setResult({ token, properties: [], error: message });
        toast.error("Featured listings unavailable", message);
      });

    return () => { active = false; };
  }, [token]);

  if (!authReady) {
    return <div role="status" className="mt-9 h-56 animate-pulse rounded-3xl bg-white/70" />;
  }

  if (!token) {
    return (
      <div className="mt-9 rounded-3xl border border-dashed border-[#cbd9ce] bg-white/70 px-6 py-12 text-center">
        <Building2 className="mx-auto text-[#689077]" size={28} />
        <p className="mt-3 font-semibold text-[#294436]">Sign in to explore available homes.</p>
        <p className="mt-1 text-sm text-[#7d8981]">Your next home is waiting to be discovered.</p>
        <Link href="/login?redirect=%2Fproperties" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#145c45]">Log in to explore <ArrowRight size={16} /></Link>
      </div>
    );
  }

  if (!result || result.token !== token) {
    return <div role="status" className="mt-9 h-56 animate-pulse rounded-3xl bg-white/70" />;
  }

  if (result.error) {
    return (
      <div role="status" className="mt-9 rounded-3xl border border-[#e7d8c9] bg-white/80 px-6 py-12 text-center">
        <Building2 className="mx-auto text-[#9a765c]" size={28} />
        <p className="mt-3 font-semibold text-[#594333]">Listings are taking a little break.</p>
        <p className="mt-1 text-sm text-[#83776c]">{result.error}</p>
      </div>
    );
  }

  if (result.properties.length === 0) {
    return (
      <div className="mt-9 rounded-3xl border border-dashed border-[#cbd9ce] bg-white/70 px-6 py-12 text-center">
        <Building2 className="mx-auto text-[#689077]" size={28} />
        <p className="mt-3 font-semibold text-[#294436]">Your next home is waiting to be listed.</p>
        <p className="mt-1 text-sm text-[#7d8981]">Check back soon for fresh properties.</p>
        <Link href="/properties" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#145c45]">Explore listings <ArrowRight size={16} /></Link>
      </div>
    );
  }

  return (
    <div className="mt-9 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {result.properties.map((property) => (
        <PropertyCard key={property.id} property={property} />
      ))}
    </div>
  );
}
