import type { ReactNode } from "react";

type Props = {
  title?: string;
  description?: string;
  children: ReactNode;
  className?: string;
  contentClassName?: string;
};

export default function SectionCard({
  title,
  description,
  children,
  className = "",
  contentClassName = "",
}: Props) {
  return (
    <section className={`rounded-2xl border border-[#e6ebe5] bg-white p-4 shadow-[0_12px_36px_-30px_rgba(27,65,48,0.3)] sm:rounded-[22px] sm:p-7 lg:p-8 ${className}`}>
      {(title || description) && (
        <header className="mb-5 sm:mb-6">
          {title && <h2 className="text-lg font-semibold text-[#244132]">{title}</h2>}
          {description && <p className="mt-1 text-sm text-[#859087]">{description}</p>}
        </header>
      )}
      <div className={contentClassName}>{children}</div>
    </section>
  );
}
