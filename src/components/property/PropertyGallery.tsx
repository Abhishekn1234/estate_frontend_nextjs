import type { PropertyImage } from "@/types/property";
import Image from "next/image";

type Props = {
  title: string;
  images: PropertyImage[];
};

export default function PropertyGallery({ title, images }: Props) {
  const photos = images ?? [];

  return (
    <div className={`mt-6 grid gap-2 overflow-hidden rounded-2xl sm:mt-7 sm:gap-3 sm:rounded-[24px] ${photos.length > 1 ? "md:grid-cols-[1.6fr_1fr]" : ""}`}>
      <div className={`relative min-h-[250px] overflow-hidden bg-gradient-to-br from-[#dcebe0] to-[#f0dfc7] sm:min-h-[360px] ${photos.length > 1 ? "md:min-h-[440px]" : "min-h-[300px] sm:min-h-[500px]"}`}>
        {photos[0] ? (
          <Image src={photos[0].imageUrl} alt={title} fill sizes="(max-width: 768px) 100vw, 65vw" className="object-cover" />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-sm font-medium text-[#74877a]">Photos coming soon</div>
        )}
      </div>
      {photos.length > 1 && (
        <div className="grid grid-cols-2 gap-2 sm:gap-3 md:grid-cols-1">
          {photos.slice(1, 3).map((photo, index) => (
            <div key={photo.id} className={`relative min-h-[110px] overflow-hidden bg-[#e7eee6] sm:min-h-[160px] ${index === 1 ? "hidden md:block" : ""}`}>
              <Image src={photo.imageUrl} alt={`${title} photo ${index + 2}`} fill sizes="(max-width: 768px) 50vw, 30vw" className="object-cover" />
            </div>
          ))}
          {photos.length > 3 && (
            <div className="relative hidden min-h-[160px] overflow-hidden bg-[#e7eee6] md:block">
              <Image src={photos[3].imageUrl} alt={`${title} photo 4`} fill sizes="30vw" className="object-cover" />
              {photos.length > 4 && <span className="absolute inset-0 flex items-center justify-center bg-[#13241d]/45 font-semibold text-white">+{photos.length - 4} more</span>}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
