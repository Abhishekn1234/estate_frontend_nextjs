import type { ReactNode } from "react";

type Props = {
  eyebrow?: string;
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
};

export default function PageHeading({
  eyebrow,
  title,
  description,
  action,
  className = "",
}: Props) {
  return (
    <div className={`flex flex-col justify-between gap-4 sm:flex-row sm:items-end sm:gap-6 ${className}`}>
      <div className="min-w-0">
        {eyebrow && <p className="text-xs font-bold uppercase tracking-[0.17em] text-[#588067]">{eyebrow}</p>}
        <h1 className="mt-2 text-[clamp(1.85rem,5vw,2.625rem)] font-semibold leading-tight tracking-[-0.04em] text-[#19372a]">{title}</h1>
        {description && <p className="mt-2 max-w-2xl text-sm leading-6 text-[#7a857d] sm:text-[15px]">{description}</p>}
      </div>
      {action && <div className="w-full shrink-0 sm:w-auto [&>a]:w-full sm:[&>a]:w-auto">{action}</div>}
    </div>
  );
}
