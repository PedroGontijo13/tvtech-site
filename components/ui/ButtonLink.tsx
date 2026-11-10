import Link from "next/link";
import { ReactNode } from "react";

type Variant = "default" | "secondary" | "outline";

const variantClasses: Record<Variant, string> = {
  default:
    "bg-accent text-background shadow-neon-lg hover:brightness-110 hover:-translate-y-px",
  secondary:
    "border-2 border-accentTertiary text-accentTertiary hover:bg-accentTertiary hover:text-background hover:shadow-neon-tertiary",
  outline:
    "border border-border text-foreground hover:border-accentTertiary hover:text-accentTertiary hover:shadow-neon-tertiary",
};

export default function ButtonLink({
  href,
  variant = "default",
  children,
  className = "",
}: {
  href: string;
  variant?: Variant;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`chamfer-sm inline-block text-center text-sm font-bold uppercase tracking-widest transition-all duration-150 px-8 py-4 ${variantClasses[variant]} ${className}`}
    >
      {children}
    </Link>
  );
}
