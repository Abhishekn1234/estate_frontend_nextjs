export type PropertyType =
  | "APARTMENT"
  | "VILLA"
  | "HOUSE"
  | "PLOT"
  | "COMMERCIAL";

export type ListingType = "SALE" | "RENT";

export interface PropertyImage {
  id: string;
  imageUrl: string;
  publicId?: string | null;
}

export interface Property {
  id: string;
  title: string;
  description: string;
  price: number | string;
  city: string;
  locality: string;
  address?: string | null;
  propertyType: PropertyType;
  listingType: ListingType;
  bedrooms: number;
  bathrooms: number;
  area: number;
  furnishing?: string | null;
  latitude?: number | null;
  longitude?: number | null;
  isActive?: boolean;
  ownerId?: string;
  owner?: {
    id: string;
    name: string;
  };
  images: PropertyImage[];
  createdAt: string;
  updatedAt: string;
}

export type PropertySummary = Pick<
  Property,
  | "id"
  | "title"
  | "price"
  | "city"
  | "locality"
  | "propertyType"
  | "listingType"
  | "bedrooms"
  | "bathrooms"
  | "area"
  | "isActive"
  | "ownerId"
  | "images"
  | "createdAt"
  | "updatedAt"
>;

export interface PropertyListResult {
  items: PropertySummary[];
  pagination: {
    limit: number;
    page?: number;
    total?: number;
    totalPages?: number;
    hasMore: boolean;
    nextCursor?: string | null;
  };
}

export type PropertyInput = Pick<
  Property,
  | "title"
  | "description"
  | "price"
  | "city"
  | "locality"
  | "propertyType"
  | "listingType"
  | "bedrooms"
  | "bathrooms"
  | "area"
> &
  Partial<
    Pick<
      Property,
      "address" | "furnishing" | "latitude" | "longitude"
    >
  >;

export type PropertyListParams = Partial<
  Record<
    | "city"
    | "locality"
    | "location"
    | "propertyType"
    | "listingType"
    | "bedrooms"
    | "minPrice"
    | "maxPrice"
    | "sort"
    | "limit"
    | "page"
    | "cursor",
    string | number
  >
>;