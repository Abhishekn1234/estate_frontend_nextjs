import type { Metadata } from "next";
import { connection } from "next/server";
import { notFound } from "next/navigation";
import axios from "axios";
import { propertyApi } from "@/services/api";
import PropertyForm from "@/components/forms/PropertyForm";
import type { Property } from "@/types/property";

export const metadata: Metadata = { title: "Edit property" };

export default async function EditPropertyPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ uploadPending?: string }>;
}) {
  await connection();
  const [{ id }, search] = await Promise.all([params, searchParams]);
  let property: Property;
  try {
    property = await propertyApi.get(id);
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 404) notFound();
    throw error;
  }

  return (
    <PropertyForm
      property={property}
      returnToMyProperties={search.uploadPending === "1"}
      initialError={search.uploadPending === "1"
        ? "Your listing was created, but the photos could not be uploaded. You can retry adding them below."
        : ""}
    />
  );
}
