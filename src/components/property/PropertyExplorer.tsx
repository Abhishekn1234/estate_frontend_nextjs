"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowLeft, ArrowRight, Filter, Search, SlidersHorizontal, UserRound } from "lucide-react";
import { propertyApi } from "@/services/api";
import { useAuthStore } from "@/store/authStore";
import { getApiErrorMessage } from "@/lib/errors";
import type { PropertyListResult, PropertySummary } from "@/types/property";
import FeedbackPanel from "@/components/ui/FeedbackPanel";
import FormField from "@/components/ui/FormField";
import ListPropertyAction from "@/components/ui/ListPropertyAction";
import PageHeading from "@/components/ui/PageHeading";
import PropertyCard from "@/components/property/PropertyCard";
import { toast } from "@/store/toastStore";

const filterKeys = [
  "city",
  "locality",
  "location",
  "listingType",
  "propertyType",
  "minPrice",
  "maxPrice",
  "bedrooms",
  "sort",
  "limit",
  "cursor",
] as const;

type PropertySearchResult = {
  query: string | null;
  properties: PropertySummary[];
  pagination: PropertyListResult["pagination"] | null;
  error: string;
};

export default function PropertyExplorer() {
  const searchParams = useSearchParams();
  const searchString = searchParams.toString();
  const authenticated = useAuthStore((state) => Boolean(state.accessToken));
  const authReady = useAuthStore((state) => state.isReady);
  const [result, setResult] = useState<PropertySearchResult>({
    query: null,
    properties: [],
    pagination: null,
    error: "",
  });
  const [filtersOpen, setFiltersOpen] = useState(false);

  useEffect(() => {
    let active = true;

    if (!authReady || !authenticated) return () => { active = false; };

    const filters = new URLSearchParams(searchString);
    const apiFilters = Object.fromEntries(
      filterKeys.flatMap((key) => {
        const value = filters.get(key);
        return value ? [[key, value]] : [];
      }),
    );
    propertyApi.list(apiFilters)
      .then((searchResult) => {
        if (!active) return;
        setResult({
          query: searchString,
          properties: searchResult.items ?? [],
          pagination: searchResult.pagination ?? null,
          error: "",
        });
      })
      .catch((requestError: unknown) => {
        if (!active) return;
        const message = getApiErrorMessage(requestError, "We couldn’t load listings right now. Please try again.");
        setResult({ query: searchString, properties: [], pagination: null, error: message });
        toast.error("Listings unavailable", message);
      });

    return () => { active = false; };
  }, [authenticated, authReady, searchString]);

  if (!authReady) {
    return (
      <FeedbackPanel
        variant="loading"
        title="Checking your account..."
        className="mx-auto mt-10 min-h-56 max-w-5xl border-0 py-20"
      />
    );
  }

  if (!authenticated) {
    const returnTo = `/properties${searchString ? `?${searchString}` : ""}`;
    const loginHref = `/login?${new URLSearchParams({ redirect: returnTo }).toString()}`;
    const registerHref = `/register?${new URLSearchParams({ redirect: returnTo }).toString()}`;

    return (
      <section className="mx-auto max-w-3xl px-4 py-12 sm:px-5 sm:py-20 lg:px-8">
        <div className="overflow-hidden rounded-2xl border border-[#e3eae2] bg-white text-center shadow-[0_30px_90px_-55px_rgba(27,65,48,0.35)] sm:rounded-[28px]">
          <div className="bg-[#123e30] px-6 py-10 text-white sm:px-10 sm:py-12">
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-[#c1e1ce]">
              <UserRound size={25} />
            </span>
            <p className="mt-5 text-xs font-bold uppercase tracking-[0.18em] text-[#add5b9]">Member access</p>
            <h1 className="mt-2 text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">Sign in to explore properties</h1>
            <p className="mx-auto mt-3 max-w-lg text-sm leading-6 text-[#d0e0d5]">
              Create an account or sign in to browse homes, save your favourites, and contact property owners.
            </p>
          </div>
          <div className="flex flex-col justify-center gap-3 p-6 sm:flex-row sm:p-8">
            <Link href={loginHref} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#145c45] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#0f4937]">
              Log in <ArrowRight size={16} />
            </Link>
            <Link href={registerHref} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[#d6dfd7] px-6 py-3 text-sm font-semibold text-[#365842] transition hover:bg-[#f1f6f1]">
              Create an account
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const filters = new URLSearchParams(searchString);
  const loading = result.query !== searchString;
  const properties = loading ? [] : result.properties;
  const pagination = loading ? null : result.pagination;
  const error = loading ? "" : result.error;
  const nextParams = new URLSearchParams(searchString);
  if (pagination?.nextCursor) nextParams.set("cursor", pagination.nextCursor);
  const nextHref = `/properties?${nextParams.toString()}`;
  const activeFilters = filterKeys
    .map((key) => [key, filters.get(key) ?? ""] as const)
    .filter(([key, value]) => value && !["sort", "limit", "cursor"].includes(key));

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6 sm:py-9 lg:px-8 lg:py-12">
      <PageHeading
        eyebrow="Find your place"
        title="Explore properties"
        description="A good move starts with the right search."
        className="rounded-2xl border border-[#e5e9e4] bg-white px-5 py-5 shadow-[0_14px_40px_-36px_rgba(27,65,48,0.35)] sm:rounded-[26px] sm:px-7 sm:py-7"
        action={<ListPropertyAction />}
      />

      <button
        type="button"
        onClick={() => setFiltersOpen((open) => !open)}
        aria-expanded={filtersOpen}
        aria-controls="property-search-filters"
        className="mt-4 flex min-h-12 w-full items-center justify-between rounded-xl border border-[#e1e8e1] bg-white px-4 text-sm font-semibold text-[#294936] shadow-sm lg:hidden"
      >
        <span className="flex items-center gap-2"><SlidersHorizontal size={17} /> Refine your search</span>
        <span className="text-xs font-medium text-[#748078]">{filtersOpen ? "Hide filters" : "Show filters"}</span>
      </button>

      <div className="mt-4 grid items-start gap-5 sm:mt-6 sm:gap-7 lg:grid-cols-[280px_minmax(0,1fr)] xl:grid-cols-[300px_minmax(0,1fr)]">
        <aside
          id="property-search-filters"
          className={`${filtersOpen ? "block" : "hidden"} min-w-0 rounded-2xl border border-[#e7ebe6] bg-white p-4 shadow-sm sm:rounded-[22px] sm:p-5 lg:sticky lg:top-24 lg:block`}
        >
          <div className="flex items-center gap-2 text-[#254735]">
            <SlidersHorizontal size={18} />
            <h2 className="font-semibold">Refine your search</h2>
          </div>
          <form action="/properties" className="mt-5 space-y-4">
            <FormField label="City" className="text-[#66736a]">
              <input name="city" defaultValue={filters.get("city") ?? ""} placeholder="e.g. Bengaluru" className="form-input mt-2" />
            </FormField>
            <FormField label="Locality" className="text-[#66736a]">
              <input name="locality" defaultValue={filters.get("locality") ?? ""} placeholder="e.g. Indiranagar" className="form-input mt-2" />
            </FormField>
            <FormField label="Search anywhere" className="text-[#66736a]">
              <input name="location" defaultValue={filters.get("location") ?? ""} placeholder="City or neighbourhood" className="form-input mt-2" />
            </FormField>
            <FormField label="Listing" className="text-[#66736a]">
              <select name="listingType" defaultValue={filters.get("listingType") ?? ""} className="form-input mt-2">
                <option value="">Buy or rent</option>
                <option value="SALE">For sale</option>
                <option value="RENT">For rent</option>
              </select>
            </FormField>
            <FormField label="Property type" className="text-[#66736a]">
              <select name="propertyType" defaultValue={filters.get("propertyType") ?? ""} className="form-input mt-2">
                <option value="">Any type</option>
                <option value="APARTMENT">Apartment</option>
                <option value="VILLA">Villa</option>
                <option value="HOUSE">House</option>
                <option value="PLOT">Plot</option>
                <option value="COMMERCIAL">Commercial</option>
              </select>
            </FormField>
            <div className="grid grid-cols-2 gap-3">
              <FormField label="Min. budget" className="text-[#66736a]">
                <input name="minPrice" type="number" min="0" defaultValue={filters.get("minPrice") ?? ""} placeholder="₹ min" className="form-input mt-2" />
              </FormField>
              <FormField label="Max. budget" className="text-[#66736a]">
                <input name="maxPrice" type="number" min="0" defaultValue={filters.get("maxPrice") ?? ""} placeholder="₹ max" className="form-input mt-2" />
              </FormField>
            </div>
            <FormField label="Bedrooms" className="text-[#66736a]">
              <input name="bedrooms" type="number" min="0" max="100" step="1" defaultValue={filters.get("bedrooms") ?? ""} placeholder="Any number" className="form-input mt-2" />
            </FormField>
            <FormField label="Sort by" className="text-[#66736a]">
              <select name="sort" defaultValue={filters.get("sort") || "newest"} className="form-input mt-2">
                <option value="newest">Newest first</option>
                <option value="price_asc">Price: low to high</option>
                <option value="price_desc">Price: high to low</option>
              </select>
            </FormField>
            <button className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#145c45] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#0f4937]">
              <Filter size={16} /> Apply filters
            </button>
            <Link href="/properties" className="block py-2 text-center text-xs font-semibold text-[#758178] hover:text-[#145c45]">Clear all filters</Link>
          </form>
        </aside>

        <section className="min-w-0">
          <div className="rounded-2xl border border-[#e5eae4] bg-white px-4 py-4 shadow-[0_12px_36px_-34px_rgba(27,65,48,0.4)] sm:rounded-[22px] sm:px-5">
            <div className="flex min-w-0 flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <h2 className="text-lg font-semibold tracking-tight text-[#20372b] sm:text-xl">
                  {pagination?.total !== undefined ? `${pagination.total.toLocaleString()} places to explore` : "Places to explore"}
                </h2>
                <p className="mt-1 text-xs leading-5 text-[#879188] sm:text-sm">
                  {activeFilters.length ? `${activeFilters.length} search ${activeFilters.length === 1 ? "filter" : "filters"} applied` : "Explore homes and properties picked for your search"}
                </p>
              </div>
              <span className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full bg-[#f0f5f0] px-3 py-2 text-[11px] font-semibold text-[#557260] sm:text-xs"><Search size={14} /> Updated results</span>
            </div>
            {activeFilters.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2 border-t border-[#edf0ec] pt-3">
                {activeFilters.map(([key, value]) => (
                  <span key={key} className="max-w-full truncate rounded-full border border-[#dce8dd] bg-[#f6faf6] px-3 py-1.5 text-[11px] font-medium text-[#4c6a56]">
                    <span className="capitalize">{key === "minPrice" ? "Min" : key === "maxPrice" ? "Max" : key === "listingType" ? "Listing" : key === "propertyType" ? "Type" : key}</span>: {value.replaceAll("_", " ").toLowerCase()}
                  </span>
                ))}
                <Link href="/properties" className="inline-flex items-center rounded-full px-3 py-1.5 text-[11px] font-semibold text-[#668070] underline-offset-2 hover:text-[#145c45] hover:underline">Clear all</Link>
              </div>
            )}
          </div>

          {error ? (
            <FeedbackPanel variant="error" title="Listings are unavailable" description={error} className="mt-7 py-8" />
          ) : loading ? (
            <div role="status" aria-label="Finding properties" className="mt-5 grid gap-4 sm:grid-cols-2 sm:gap-5 xl:grid-cols-3">
              {Array.from({ length: 6 }, (_, index) => (
                <div key={index} className="overflow-hidden rounded-2xl border border-[#e8ebe7] bg-white p-3 sm:rounded-[22px] sm:p-4">
                  <div className="aspect-[1.55/1] animate-pulse rounded-xl bg-[#e8eee8]" />
                  <div className="mt-4 h-5 w-2/5 animate-pulse rounded bg-[#e8eee8]" />
                  <div className="mt-3 h-4 w-4/5 animate-pulse rounded bg-[#edf1ec]" />
                  <div className="mt-5 h-10 animate-pulse rounded-lg bg-[#f1f4f0]" />
                </div>
              ))}
            </div>
          ) : properties.length ? (
            <>
              <div className="mt-4 grid items-stretch gap-4 sm:mt-5 sm:grid-cols-2 sm:gap-5 xl:grid-cols-3">
                {properties.map((property) => <PropertyCard key={property.id} property={property} />)}
              </div>
              {pagination?.hasMore && pagination.nextCursor && (
                <div className="mt-10 flex justify-center">
                  <Link href={nextHref} className="inline-flex min-h-12 items-center gap-2 rounded-full border border-[#ccdbcf] bg-white px-6 py-3 text-sm font-semibold text-[#245b40] transition hover:bg-[#edf4ee]">
                    Next homes <ArrowRight size={16} />
                  </Link>
                </div>
              )}
            </>
          ) : (
            <FeedbackPanel
              className="mt-7"
              icon={<Search size={23} />}
              title="No places found this time"
              description="Try widening your budget or removing a filter. There may be a lovely place just around the corner."
              action={<Link href="/properties" className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-[#145c45]"><ArrowLeft size={15} /> Clear your search</Link>}
            />
          )}
        </section>
      </div>
    </div>
  );
}
