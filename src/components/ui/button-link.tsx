import type { ComponentProps } from "react";
import { Link } from "@/i18n/navigation";
import { ButtonArrow, buttonClass, type ButtonVariant } from "./button-styles";

export function ButtonLink({
  variant = "accent",
  className = "",
  children,
  ...props
}: ComponentProps<typeof Link> & { variant?: ButtonVariant }) {
  return (
    <Link {...props} className={`${buttonClass(variant)} ${className}`}>
      {children}
      <ButtonArrow variant={variant} />
    </Link>
  );
}
