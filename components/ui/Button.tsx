import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";

const variantClass: Record<Variant, string> = {
  primary: "btn-primary",
  secondary: "btn-secondary",
  ghost: "btn-ghost",
};

function classes(variant: Variant, small?: boolean, className?: string) {
  return [variantClass[variant], small ? "btn-sm" : "", className ?? ""]
    .filter(Boolean)
    .join(" ");
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  small?: boolean;
  children: ReactNode;
}

export function Button({
  variant = "primary",
  small,
  className,
  children,
  ...rest
}: ButtonProps) {
  return (
    <button className={classes(variant, small, className)} {...rest}>
      {children}
    </button>
  );
}

interface ButtonLinkProps {
  href: string;
  variant?: Variant;
  small?: boolean;
  className?: string;
  children: ReactNode;
  target?: string;
  rel?: string;
}

export function ButtonLink({
  href,
  variant = "primary",
  small,
  className,
  children,
  target,
  rel,
}: ButtonLinkProps) {
  const isExternal = href.startsWith("http");
  if (isExternal) {
    return (
      <a
        href={href}
        target={target ?? "_blank"}
        rel={rel ?? "noopener noreferrer"}
        className={classes(variant, small, className)}
      >
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={classes(variant, small, className)} target={target} rel={rel}>
      {children}
    </Link>
  );
}
