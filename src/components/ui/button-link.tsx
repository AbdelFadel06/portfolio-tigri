import type { ComponentProps } from "react";
import { Link } from "@/i18n/navigation";

const variants = {
  dark: "bg-ink text-white hover:bg-accent-dark",
  accent: "bg-accent text-white hover:bg-accent-dark",
  outline: "border border-line-strong text-ink hover:border-accent",
};

export function ButtonLink({
  variant = "dark",
  className = "",
  ...props
}: ComponentProps<typeof Link> & { variant?: keyof typeof variants }) {
  return (
    <Link
      {...props}
      className={`inline-flex min-h-11 items-center justify-center rounded-full px-6 py-3 text-[15px] font-semibold transition-colors duration-200 ${variants[variant]} ${className}`}
    />
  );
}
