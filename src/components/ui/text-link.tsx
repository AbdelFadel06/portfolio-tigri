import type { ComponentProps } from "react";
import { Link } from "@/i18n/navigation";

export function TextLink(props: ComponentProps<typeof Link>) {
  return (
    <Link
      {...props}
      className="inline-flex min-h-11 items-center text-[15px] font-semibold text-accent transition-colors duration-200 hover:text-accent-dark"
    />
  );
}
