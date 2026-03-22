import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";

const base =
  "inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

const variants: Record<Variant, string> = {
  primary:
    "bg-primary text-primary-foreground shadow-lg shadow-primary/25 hover:-translate-y-0.5 hover:bg-primary/90 hover:shadow-primary/35 active:translate-y-0",
  secondary:
    "border border-border bg-card/60 text-foreground backdrop-blur-sm hover:border-primary/50 hover:bg-card hover:-translate-y-0.5 active:translate-y-0",
  ghost:
    "text-muted-foreground hover:text-foreground hover:bg-muted/80",
};

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
} & Omit<ComponentProps<typeof Link>, "href" | "className" | "children">;

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
  ...props
}: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={`${base} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </Link>
  );
}

type ButtonProps = {
  type?: "button" | "submit";
  children: ReactNode;
  variant?: Variant;
  className?: string;
  disabled?: boolean;
};

export function Button({
  type = "button",
  children,
  variant = "primary",
  className = "",
  disabled,
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled}
      className={`${base} ${variants[variant]} ${disabled ? "pointer-events-none opacity-50" : ""} ${className}`}
    >
      {children}
    </button>
  );
}
