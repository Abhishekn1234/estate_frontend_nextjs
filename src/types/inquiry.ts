import type { Property } from "@/types/property";

export type InquiryStatus = "PENDING" | "CONTACTED" | "CLOSED";

export interface Inquiry {
  id: string;
  message: string;
  status: InquiryStatus;
  createdAt: string;
  buyer?: {
    name: string;
    email: string;
  };
  property: Pick<Property, "id" | "title"> &
    Partial<Pick<Property, "city" | "images">>;
}
