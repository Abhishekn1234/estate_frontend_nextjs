import { Bath, BedDouble, Maximize, MoveUpRight } from "lucide-react";
import type { Property } from "@/types/property";

type Props = Pick<Property, "bedrooms" | "bathrooms" | "area" | "furnishing">;

export default function PropertyFacts({ bedrooms, bathrooms, area, furnishing }: Props) {
  const facts = [
    { Icon: BedDouble, value: `${bedrooms} bedrooms`, label: "Comfortable living" },
    { Icon: Bath, value: `${bathrooms} bathrooms`, label: "Well appointed" },
    { Icon: Maximize, value: `${area.toLocaleString("en-IN")} sq ft`, label: "Built-up area" },
    { Icon: MoveUpRight, value: furnishing || "Unfurnished", label: "Furnishing" },
  ];

  return (
    <div className="grid grid-cols-2 gap-2 rounded-2xl border border-[#e6ebe5] bg-white p-3 sm:grid-cols-4 sm:gap-3 sm:rounded-[20px] sm:p-4">
      {facts.map(({ Icon, value, label }) => (
        <div key={label} className="min-w-0 rounded-xl p-2 sm:p-3">
          <Icon size={18} className="text-[#5d8a6c]" />
          <p className="mt-2 break-words text-sm font-bold capitalize text-[#2c4435]">{value}</p>
          <p className="mt-1 text-[11px] text-[#879188]">{label}</p>
        </div>
      ))}
    </div>
  );
}
