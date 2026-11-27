import type { ReactNode } from "react";
import { LoaderCircle } from "lucide-react";

type Props = {
  title: string;
  description?: string;
  icon?: ReactNode;
  action?: ReactNode;
  variant?: "loading" | "empty" | "error";
  className?: string;
};

const variantClasses = {
  loading: "border-transparent bg-transparent",
  empty: "border-dashed border-[#d1dcd2] bg-white",
  error: "border-[#f1d5ca] bg-[#fff5f0]",
};

export default function FeedbackPanel({
  title,
  description,
  icon,
  action,
  variant = "empty",
  className = "",
}: Props) {
  const isLoading = variant === "loading";

  return (
    <div
      role={variant === "error" ? "alert" : isLoading ? "status" : undefined}
      className={`rounded-2xl border px-4 py-10 text-center sm:rounded-[24px] sm:px-6 sm:py-14 ${variantClasses[variant]} ${className}`}
    >
      {isLoading ? (
        <LoaderCircle className="mx-auto animate-spin text-[#528065]" size={25} />
      ) : icon ? (
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#e6f0e7] text-[#3d7752]">
          {icon}
        </span>
      ) : null}
      <h2 className={`mt-4 font-semibold ${variant === "error" ? "text-[#8d4b37]" : "text-[#254333]"}`}>{title}</h2>
      {description && <p className={`mx-auto mt-2 max-w-md text-sm leading-6 ${variant === "error" ? "text-[#8d4b37]" : "text-[#7b877e]"}`}>{description}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}
