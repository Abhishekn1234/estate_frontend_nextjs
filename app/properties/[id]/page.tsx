import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import axios from "axios";
import { ArrowLeft, MapPin, MoveUpRight, ShieldCheck } from "lucide-react";
import { propertyApi } from "@/services/api";
import PropertyCard from "@/components/property/PropertyCard";
import PropertyFacts from "@/components/property/PropertyFacts";
import PropertyGallery from "@/components/property/PropertyGallery";
import ListingActions from "@/components/property/ListingActions";
import PropertyOwnerTools from "@/components/property/PropertyOwnerTools";
import SectionCard from "@/components/ui/SectionCard";
import { formatDate, formatPrice } from "@/lib/utils";
import type { Property, PropertySummary } from "@/types/property";

type Props = { params: Promise<{ id: string }> };

async function fetchProperty(id: string): Promise<Property | null> {
  try {
    return await propertyApi.get(id);
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 404) return null;
    throw error;
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  await connection();
  const { id } = await params;
  const property = await fetchProperty(id);
  if (!property) return { title: "Property not found" };
  return {
    title: `${property.title} in ${property.locality}, ${property.city}`,
    description: property.description.slice(0, 155),
    openGraph: {
      title: property.title,
      description: property.description.slice(0, 155),
      images: property.images?.[0]?.imageUrl ? [property.images[0].imageUrl] : [],
    },
  };
}

function PropertyDetailsLoading() {
  return (
    <div className="mx-auto max-w-[1320px] animate-pulse px-4 py-6 sm:px-5 sm:py-8 lg:px-8 lg:py-12">
      <div className="h-5 w-32 rounded bg-[#e6ebe5]" />
      <div className="mt-8 h-10 max-w-xl rounded bg-[#e6ebe5]" />
      <div className="mt-6 h-[280px] rounded-2xl bg-[#e6ebe5] sm:h-[440px]" />
      <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
        <div className="h-64 rounded-2xl bg-[#e6ebe5]" />
        <div className="h-48 rounded-2xl bg-[#e6ebe5]" />
      </div>
    </div>
  );
}

async function PropertyDetailsContent({ params }: Props) {
  await connection();
  const { id } = await params;
  const property = await fetchProperty(id);
  if (!property) notFound();

  let similar: PropertySummary[] = [];
  try {
    similar = await propertyApi.similar(id);
  } catch {
    similar = [];
  }

  return (
    <div className="mx-auto max-w-[1320px] px-4 py-6 sm:px-5 sm:py-8 lg:px-8 lg:py-12">
      <Link href="/properties" className="inline-flex items-center gap-2 text-sm font-semibold text-[#688071] hover:text-[#145c45]"><ArrowLeft size={16} /> Back to search</Link>
      <div className="mt-5 flex min-w-0 flex-col justify-between gap-4 sm:gap-5 md:flex-row md:items-end">
        <div>
          <div className="flex flex-wrap gap-2">
            <span className="rounded-full bg-[#e6f0e7] px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.1em] text-[#356a49]">{property.listingType === "SALE" ? "For sale" : "For rent"}</span>
            <span className="rounded-full bg-[#f0f1eb] px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.1em] text-[#6e786f]">{property.propertyType.toLowerCase()}</span>
          </div>
          <h1 className="mt-4 max-w-3xl break-words text-[clamp(1.8rem,6vw,2.625rem)] font-semibold leading-tight tracking-[-0.04em] text-[#19372a]">{property.title}</h1>
          <p className="mt-2 flex items-center gap-1.5 text-sm text-[#7d8980]"><MapPin size={16} className="text-[#659274]" />{property.locality}, {property.city}</p>
        </div>
        <div className="min-w-0 text-left md:text-right">
          <p className="break-words text-2xl font-bold tracking-tight text-[#19372a] sm:text-3xl">{formatPrice(property.price)}</p>
          {property.listingType === "RENT" && <p className="mt-1 text-xs text-[#88938a]">per month</p>}
        </div>
      </div>

      <PropertyGallery title={property.title} images={property.images ?? []} />

      <div className="mt-9 grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_360px]">
        <div>
          <PropertyFacts bedrooms={property.bedrooms} bathrooms={property.bathrooms} area={property.area} furnishing={property.furnishing} />
          <SectionCard title="A little about this place" className="mt-7" contentClassName="whitespace-pre-line text-sm leading-7 text-[#69776d]">
            {property.description}
          </SectionCard>
          <SectionCard title="The neighbourhood" className="mt-5">
            <p className="flex items-center gap-2 text-sm text-[#78847b]"><MapPin size={16} className="text-[#659274]" />{property.locality}, {property.city}</p>
            {property.address && <p className="mt-2 text-sm text-[#78847b]">{property.address}</p>}
            {property.latitude != null && property.longitude != null && <a className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#145c45]" href={`https://www.google.com/maps?q=${property.latitude},${property.longitude}`} target="_blank" rel="noreferrer">Open map <MoveUpRight size={15} /></a>}
          </SectionCard>
          <div className="mt-5 flex items-start gap-3 rounded-2xl bg-[#edf4ed] p-4 text-xs leading-5 text-[#5b735f]"><ShieldCheck size={17} className="mt-0.5 shrink-0 text-[#528065]" /><span>Reach out directly through EstateHub. Never share sensitive personal or payment information before verifying a property.</span></div>
        </div>
        <aside className="space-y-4 lg:sticky lg:top-24">
          <PropertyOwnerTools propertyId={property.id} ownerId={property.ownerId} />
          <ListingActions propertyId={property.id} ownerId={property.ownerId} />
          <div className="rounded-[20px] border border-[#e5ebe4] bg-[#f7faf6] p-4 text-xs leading-5 text-[#758178]">
            <p className="font-semibold text-[#3d5948]">Listed by {property.owner?.name || "Property owner"}</p>
            <p className="mt-1">Listing updated {formatDate(property.updatedAt)}</p>
          </div>
        </aside>
      </div>

      {similar.length > 0 && <section className="mt-16 border-t border-[#e5e9e4] pt-12">
        <div className="flex items-end justify-between gap-4"><div><p className="text-xs font-bold uppercase tracking-[0.17em] text-[#588067]">Picked for you</p><h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#19372a] sm:text-3xl">You might also like</h2></div><Link href="/properties" className="hidden text-sm font-bold text-[#145c45] sm:block">Explore all homes →</Link></div>
        <div className="mt-7 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{similar.map((item) => <PropertyCard key={item.id} property={item} />)}</div>
      </section>}
    </div>
  );
}

export default function PropertyDetailsPage({ params }: Props) {
  return (
    <Suspense fallback={<PropertyDetailsLoading />}>
      <PropertyDetailsContent params={params} />
    </Suspense>
  );
}
