import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { clsx } from "clsx";

type ButtonLinkProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "light";
};

export function ButtonLink({
  href,
  children,
  variant = "primary"
}: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={clsx(
        "inline-flex items-center justify-center gap-2 rounded-md px-5 py-3 text-sm font-semibold transition",
        variant === "primary" &&
          "bg-forest-700 text-white shadow-soft hover:bg-forest-800",
        variant === "secondary" &&
          "border border-slate-300 bg-white text-navy-950 hover:border-navy-800 hover:bg-slate-50",
        variant === "light" &&
          "border border-white/35 bg-white/10 text-white backdrop-blur hover:bg-white hover:text-navy-950"
      )}
    >
      {children}
      <ArrowRight aria-hidden="true" size={16} />
    </Link>
  );
}
