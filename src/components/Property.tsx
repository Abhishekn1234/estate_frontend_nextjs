import Link from "next/link";
import { MapPin, BedDouble, Bath, Maximize } from "lucide-react";
import type { Property } from "@/types/property";
import { formatPrice } from "@/lib/utils";

interface Props {
  property: Property;
}

export default function PropertyCard({ property }: Props) {
  const image = property.images?.[0]?.imageUrl;

  return (
    <article className="overflow-hidden rounded-xl border bg-white shadow-sm transition hover:shadow-lg">
      <Link href={`/properties/${property.id}`}>
        <div className="relative h-56 bg-gray-200">
          {image ? (
            <img
              src={image}
              alt={property.title}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-gray-500">
              No property image
            </div>
          )}

          <span className="absolute left-3 top-3 rounded-md bg-blue-700 px-3 py-1 text-xs font-semibold text-white">
            For {property.listingType === "SALE" ? "Sale" : "Rent"}
          </span>
        </div>

        <div className="p-5">
          <h3 className="line-clamp-1 text-lg font-bold">
            {property.title}
          </h3>

          <div className="mt-2 flex items-center gap-1 text-sm text-gray-500">
            <MapPin size={16} />
            {property.locality}, {property.city}
          </div>

          <p className="mt-4 text-xl font-bold text-blue-700">
            {formatPrice(property.price)}
          </p>

          <div className="mt-4 flex flex-wrap gap-4 border-t pt-4 text-sm text-gray-600">
            <span className="flex items-center gap-1">
              <BedDouble size={16} />
              {property.bedrooms} Beds
            </span>

            <span className="flex items-center gap-1">
              <Bath size={16} />
              {property.bathrooms} Baths
            </span>

            <span className="flex items-center gap-1">
              <Maximize size={16} />
              {property.area} sq.ft
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}