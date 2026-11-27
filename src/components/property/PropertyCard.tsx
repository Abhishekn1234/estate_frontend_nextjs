import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Bath, BedDouble, MapPin, Maximize } from "lucide-react";
import type { PropertySummary } from "@/types/property";
import { formatPrice } from "@/lib/utils";

export default function PropertyCard({ property }: { property: PropertySummary }) {
  const image = property.images?.[0]?.imageUrl;
  const propertyType = property.propertyType.toLowerCase().replaceAll("_", " ");

  return (
    <article className="group flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-[#e5eae4] bg-white shadow-[0_12px_32px_-28px_rgba(27,65,48,0.45)] transition duration-300 hover:-translate-y-1 hover:border-[#cbdccd] hover:shadow-[0_22px_48px_-27px_rgba(27,65,48,0.34)] sm:rounded-[22px]">
      <Link href={`/properties/${property.id}`} className="flex h-full min-w-0 flex-col focus-visible:outline-offset-[-4px]">
        <div className="relative aspect-[1.48/1] min-h-44 overflow-hidden bg-[#e8eee8] sm:aspect-[1.55/1] sm:min-h-[190px] xl:min-h-[205px]">
          {image ? (
            <Image src={image} alt={property.title} fill sizes="(max-width: 639px) 100vw, (max-width: 1279px) 50vw, 33vw" className="object-cover transition duration-500 group-hover:scale-[1.04]" />
          ) : (
            <div className="flex h-full items-center justify-center bg-gradient-to-br from-[#dcebe0] via-[#e9eee6] to-[#f3e8d8]">
              <span className="rounded-full bg-white/75 px-3 py-2 text-xs font-medium text-[#68766c] sm:px-4 sm:text-sm">Photo coming soon</span>
            </div>
          )}
          <div className="absolute inset-x-0 top-0 flex items-start justify-between gap-2 p-3 sm:p-4">
            <span className="max-w-[58%] truncate rounded-full bg-white/95 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.1em] text-[#245b43] shadow-sm sm:max-w-none sm:px-3.5 sm:text-[11px] sm:tracking-[0.12em]">
              {property.listingType === "SALE" ? "For sale" : "For rent"}
            </span>
            <span className="max-w-[50%] truncate rounded-full bg-[#15271f]/75 px-3 py-1.5 text-[10px] font-semibold capitalize text-white backdrop-blur sm:max-w-none sm:text-[11px]">
              {propertyType}
            </span>
          </div>
          <span className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#1a4331] opacity-100 shadow-sm transition sm:bottom-4 sm:right-4 sm:opacity-0 sm:group-hover:opacity-100">
            <ArrowUpRight size={17} />
          </span>
        </div>
        <div className="flex min-w-0 flex-1 flex-col p-4 sm:p-5">
          <p className="break-words text-lg font-bold tracking-tight text-[#183329] sm:text-[21px]">
            {formatPrice(property.price)}
            {property.listingType === "RENT" && <span className="ml-1 text-[11px] font-medium text-[#7b857d] sm:text-xs">/ month</span>}
          </p>
          <h2 className="mt-1 line-clamp-2 min-h-11 break-words text-[15px] font-semibold leading-5 text-[#354b3d] sm:text-base">{property.title}</h2>
          <p className="mt-2 flex min-w-0 items-center gap-1.5 text-sm text-[#7a857d]">
            <MapPin size={15} className="shrink-0 text-[#4c8669]" />
            <span className="line-clamp-1 min-w-0">{property.locality}, {property.city}</span>
          </p>
          <div className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-[#eef0ed] pt-4 text-[11px] font-medium text-[#657168] sm:mt-5 sm:gap-x-4 sm:text-xs">
            <span className="inline-flex items-center gap-1.5 whitespace-nowrap"><BedDouble size={15} className="shrink-0 text-[#4c8669]" />{property.bedrooms} beds</span>
            <span className="inline-flex items-center gap-1.5 whitespace-nowrap"><Bath size={15} className="shrink-0 text-[#4c8669]" />{property.bathrooms} baths</span>
            <span className="inline-flex items-center gap-1.5 whitespace-nowrap"><Maximize size={15} className="shrink-0 text-[#4c8669]" />{property.area.toLocaleString()} sq ft</span>
          </div>
        </div>
      </Link>
    </article>
  );
}
