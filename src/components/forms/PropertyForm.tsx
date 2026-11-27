"use client";

import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useRef, useState, type FormEvent } from "react";
import { ArrowLeft, ImagePlus, LoaderCircle, Trash2, UploadCloud } from "lucide-react";
import { propertyApi } from "@/services/api";
import type { Property, PropertyType, ListingType } from "@/types/property";
import PageHeading from "@/components/ui/PageHeading";
import SectionCard from "@/components/ui/SectionCard";
import { getApiErrorMessage } from "@/lib/errors";
import { toast } from "@/store/toastStore";

type Props = { property?: Property; initialError?: string; returnToMyProperties?: boolean };

export default function PropertyForm({ property, initialError = "", returnToMyProperties = false }: Props) {
  const router = useRouter();
  const fileInput = useRef<HTMLInputElement>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(initialError);
  const [selectedImages, setSelectedImages] = useState<File[]>([]);
  const [existingImages, setExistingImages] = useState(property?.images ?? []);
  const [removingImage, setRemovingImage] = useState("");
  const isEditing = Boolean(property);

  async function removeImage(imageId: string) {
    if (!property) return;
    setError("");
    setRemovingImage(imageId);
    try {
      await propertyApi.removeImage(property.id, imageId);
      setExistingImages((images) => images.filter((image) => image.id !== imageId));
      toast.success("Photo removed");
    } catch (requestError) {
      const message = getApiErrorMessage(requestError, "We couldn’t remove that photo. Please try again.");
      setError(message);
      toast.error("Photo could not be removed", message);
    } finally {
      setRemovingImage("");
    }
  }

  function chooseImages(files: FileList | null) {
    const remainingSlots = Math.max(0, 10 - existingImages.length);
    const selected = Array.from(files ?? []);
    const unsupported = selected.some((file) =>
      !["image/jpeg", "image/png", "image/webp", "image/avif"].includes(file.type),
    );
    const tooLarge = selected.some((file) => file.size > 5 * 1024 * 1024);
    if (unsupported) {
      setError("Choose JPEG, PNG, WebP, or AVIF photos.");
      toast.error("Unsupported photo type", "Choose JPEG, PNG, WebP, or AVIF images.");
      setSelectedImages([]);
    } else if (tooLarge) {
      setError("Each photo must be 5 MB or smaller.");
      toast.error("Photo is too large", "Each image must be 5 MB or smaller.");
      setSelectedImages([]);
    } else if (selected.length > remainingSlots) {
      setError(`You can add up to ${remainingSlots} more photo${remainingSlots === 1 ? "" : "s"}.`);
      toast.error("Too many photos selected", `You can add up to ${remainingSlots} more photo${remainingSlots === 1 ? "" : "s"}.`);
      setSelectedImages(selected.slice(0, remainingSlots));
    } else {
      setError("");
      setSelectedImages(selected);
    }
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");
    const form = new FormData(event.currentTarget);
    const optionalNumber = (key: string) => {
      const value = String(form.get(key) ?? "").trim();
      return value ? Number(value) : undefined;
    };
    const payload = {
      title: String(form.get("title") ?? "").trim(),
      description: String(form.get("description") ?? "").trim(),
      price: Number(form.get("price")),
      city: String(form.get("city") ?? "").trim(),
      locality: String(form.get("locality") ?? "").trim(),
      address: String(form.get("address") ?? "").trim() || undefined,
      propertyType: String(form.get("propertyType")) as PropertyType,
      listingType: String(form.get("listingType")) as ListingType,
      bedrooms: Number(form.get("bedrooms")),
      bathrooms: Number(form.get("bathrooms")),
      area: Number(form.get("area")),
      furnishing: String(form.get("furnishing") ?? "").trim() || undefined,
      latitude: optionalNumber("latitude"),
      longitude: optionalNumber("longitude"),
    };

    try {
      const savedProperty = isEditing
        ? await propertyApi.update(property!.id, payload)
        : await propertyApi.create(payload);

      if (selectedImages.length) {
        const imageData = new FormData();
        selectedImages.forEach((file) => imageData.append("images", file));
        try {
          await propertyApi.addImages(savedProperty.id, imageData);
        } catch (uploadError) {
          if (!isEditing) {
            router.replace(`/properties/${savedProperty.id}/edit?uploadPending=1`);
            toast.error("Listing created, but photos could not be uploaded", "Add your photos from the listing editor when storage is available.");
            router.refresh();
            return;
          }
          throw uploadError;
        }
      }

      if (!isEditing || returnToMyProperties) {
        toast.success(isEditing ? "Listing updated" : "Property published", "Your listing is available in My listings.");
        router.push("/my-properties");
      } else {
        toast.success("Listing updated", "Your property details have been saved.");
        router.push(`/properties/${savedProperty.id}`);
      }
      router.refresh();
    } catch (requestError) {
      const message = getApiErrorMessage(requestError, "We couldn’t save this property. Please check the details and try again.");
      setError(message);
      toast.error(isEditing ? "Couldn’t update property" : "Couldn’t publish property", message);
    } finally {
      setLoading(false);
    }
  }

  const inputClass = "form-input mt-2 h-12";

  return (
    <div className="mx-auto max-w-[900px] px-4 py-8 sm:px-5 sm:py-10 lg:px-8 lg:py-14">
      <Link href={property ? `/properties/${property.id}` : "/properties"} className="inline-flex items-center gap-2 text-sm font-semibold text-[#62806c] hover:text-[#145c45]"><ArrowLeft size={16} /> Back</Link>
      <PageHeading
        className="mt-5"
        eyebrow={isEditing ? "Your listing" : "Share your space"}
        title={isEditing ? "Update your property" : "List your property"}
        description="A few thoughtful details help the right person find their next home."
      />

      <form onSubmit={submit} className="mt-8 space-y-6">
        <SectionCard title="The essentials" description="Tell us what makes this place special." contentClassName="grid gap-5 sm:grid-cols-2">
            <label className="text-xs font-bold text-[#5b6b60] sm:col-span-2">Listing title
              <input required name="title" minLength={5} maxLength={150} defaultValue={property?.title} className={inputClass} placeholder="A sunny apartment near the park" />
            </label>
            <label className="text-xs font-bold text-[#5b6b60]">I’m looking to
              <select required name="listingType" defaultValue={property?.listingType || "SALE"} className={inputClass}><option value="SALE">Sell</option><option value="RENT">Rent out</option></select>
            </label>
            <label className="text-xs font-bold text-[#5b6b60]">Property type
              <select required name="propertyType" defaultValue={property?.propertyType || "APARTMENT"} className={inputClass}>
                <option value="APARTMENT">Apartment</option><option value="VILLA">Villa</option><option value="HOUSE">Independent house</option><option value="PLOT">Plot</option><option value="COMMERCIAL">Commercial</option>
              </select>
            </label>
            <label className="text-xs font-bold text-[#5b6b60]">Price (₹)
              <input required name="price" type="number" min="1" step="0.01" defaultValue={property?.price} className={inputClass} placeholder="e.g. 8500000" />
            </label>
            <label className="text-xs font-bold text-[#5b6b60]">Area (sq ft)
              <input required name="area" type="number" min="1" step="0.1" defaultValue={property?.area} className={inputClass} placeholder="e.g. 1200" />
            </label>
            <label className="text-xs font-bold text-[#5b6b60] sm:col-span-2">Description
              <textarea required name="description" minLength={20} maxLength={10000} defaultValue={property?.description} rows={5} className="form-input mt-2 h-auto py-3 leading-6" placeholder="Share a little about the space, the light, the neighbourhood, and what you love about it." />
            </label>
        </SectionCard>

        <SectionCard title="Location & details" contentClassName="grid gap-5 sm:grid-cols-2">
            <label className="text-xs font-bold text-[#5b6b60]">City<input required name="city" minLength={2} maxLength={100} defaultValue={property?.city} className={inputClass} placeholder="Bengaluru" /></label>
            <label className="text-xs font-bold text-[#5b6b60]">Locality<input required name="locality" minLength={2} maxLength={100} defaultValue={property?.locality} className={inputClass} placeholder="Indiranagar" /></label>
            <label className="text-xs font-bold text-[#5b6b60] sm:col-span-2">Address <span className="font-normal text-[#99a39b]">· optional</span><input name="address" maxLength={300} defaultValue={property?.address ?? ""} className={inputClass} placeholder="Street address or nearby landmark" /></label>
            <label className="text-xs font-bold text-[#5b6b60]">Bedrooms<input required name="bedrooms" type="number" min="0" max="100" defaultValue={property?.bedrooms ?? 2} className={inputClass} /></label>
            <label className="text-xs font-bold text-[#5b6b60]">Bathrooms<input required name="bathrooms" type="number" min="0" max="100" defaultValue={property?.bathrooms ?? 1} className={inputClass} /></label>
            <label className="text-xs font-bold text-[#5b6b60]">Furnishing <span className="font-normal text-[#99a39b]">· optional</span><input name="furnishing" maxLength={50} defaultValue={property?.furnishing ?? ""} className={inputClass} placeholder="Furnished, semi-furnished..." /></label>
            <div className="grid grid-cols-2 gap-3">
              <label className="text-xs font-bold text-[#5b6b60]">Latitude<input name="latitude" type="number" step="any" min="-90" max="90" defaultValue={property?.latitude ?? ""} className={inputClass} placeholder="Optional" /></label>
              <label className="text-xs font-bold text-[#5b6b60]">Longitude<input name="longitude" type="number" step="any" min="-180" max="180" defaultValue={property?.longitude ?? ""} className={inputClass} placeholder="Optional" /></label>
            </div>
        </SectionCard>

        <section className="rounded-2xl border border-[#e6ebe5] bg-white p-4 shadow-[0_12px_36px_-30px_rgba(27,65,48,0.3)] sm:rounded-[22px] sm:p-8">
          <div className="flex items-start gap-3 sm:items-center">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#e6f0e7] text-[#286344]"><ImagePlus size={19} /></span>
            <span className="min-w-0"><h2 className="font-semibold text-[#244132]">Show them around</h2><p className="mt-0.5 text-xs leading-5 text-[#859087]">Add up to 10 JPEG, PNG, WebP or AVIF photos (5 MB each).</p></span>
          </div>
          <input ref={fileInput} type="file" accept="image/jpeg,image/png,image/webp,image/avif" multiple className="sr-only" onChange={(event) => chooseImages(event.target.files)} />
          {existingImages.length > 0 && <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">{existingImages.map((image) => <div key={image.id} className="relative aspect-[4/3] overflow-hidden rounded-xl bg-[#e6eee6]"><Image src={image.imageUrl} alt="Existing property photo" fill sizes="(max-width: 640px) 50vw, 25vw" className="object-cover" /><button type="button" disabled={removingImage === image.id} onClick={() => removeImage(image.id)} className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-white/95 text-[#92533f] shadow hover:bg-[#fff3ee] disabled:opacity-50" aria-label="Remove photo"><Trash2 size={15} /></button></div>)}</div>}
          <button type="button" disabled={existingImages.length >= 10} onClick={() => fileInput.current?.click()} className="mt-5 flex min-h-32 w-full flex-col items-center justify-center rounded-2xl border border-dashed border-[#cbd9ce] bg-[#f7faf6] px-5 text-center transition hover:border-[#79a286] hover:bg-[#f1f7f1] disabled:cursor-not-allowed disabled:opacity-50">
            <UploadCloud size={23} className="text-[#4d8060]" />
            <span className="mt-2 text-sm font-semibold text-[#365642]">{selectedImages.length ? `${selectedImages.length} photo${selectedImages.length === 1 ? "" : "s"} selected` : existingImages.length >= 10 ? "Maximum photos added" : "Choose photos to upload"}</span>
            <span className="mt-1 text-xs text-[#8a968d]">You can select multiple images</span>
          </button>
          <p className="mt-3 text-xs text-[#77847b]">{existingImages.length}/10 photos on this listing.</p>
          {selectedImages.length > 0 && <ul className="mt-3 space-y-1 text-xs text-[#53665a]">{selectedImages.map((file) => <li key={`${file.name}-${file.lastModified}`} className="break-all">{file.name}</li>)}</ul>}
        </section>

        {error && <p role="alert" className="rounded-xl border border-[#f1d5ca] bg-[#fff5f0] px-4 py-3 text-sm text-[#8d4b37]">{error}</p>}
        <div className="flex flex-col-reverse justify-end gap-3 sm:flex-row">
          <Link href={property ? `/properties/${property.id}` : "/properties"} className="min-h-12 rounded-full border border-[#d6dfd7] px-6 py-3 text-center text-sm font-semibold text-[#607065] transition hover:bg-white">Cancel</Link>
          <button disabled={loading} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#145c45] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#0f4937] disabled:cursor-not-allowed disabled:opacity-60">
            {loading ? <><LoaderCircle size={16} className="animate-spin" /> Saving...</> : isEditing ? "Save changes" : "Publish property"}
          </button>
        </div>
      </form>
    </div>
  );
}
