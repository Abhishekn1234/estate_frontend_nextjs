import type { ReactNode } from "react";

type Props = {
  label: string;
  hint?: string;
  htmlFor?: string;
  children: ReactNode;
  className?: string;
};

export default function FormField({
  label,
  hint,
  htmlFor,
  children,
  className = "",
}: Props) {
  return (
    <label htmlFor={htmlFor} className={`block text-xs font-bold text-[#5b6b60] ${className}`}>
      {label}{hint && <span className="font-normal text-[#99a39b]"> · {hint}</span>}
      {children}
    </label>
  );
}
