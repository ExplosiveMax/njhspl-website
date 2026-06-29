"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { clsx } from "clsx";
import { navItems } from "@/lib/content";

export function Header() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
      <nav
        className="section-shell flex h-20 items-center justify-between gap-6"
        aria-label="Primary navigation"
      >
        <Link href="/" className="flex items-center gap-3" aria-label="NJHSPL Home">
          <span className="flex h-11 w-11 items-center justify-center rounded-md bg-navy-900 text-sm font-bold text-white">
            NJ
          </span>
          <span className="leading-tight">
            <span className="block text-sm font-bold uppercase tracking-[0.16em] text-navy-950">
              NJHSPL
            </span>
            <span className="hidden text-xs font-medium text-slate-500 sm:block">
              High School Pickleball League
            </span>
          </span>
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={clsx(
                "rounded-md px-3 py-2 text-sm font-semibold transition",
                pathname === item.href
                  ? "bg-slate-100 text-navy-950"
                  : "text-slate-600 hover:bg-slate-50 hover:text-navy-950"
              )}
            >
              {item.label}
            </Link>
          ))}
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-slate-300 text-navy-950 lg:hidden"
          aria-label="Toggle navigation"
          aria-expanded={isOpen}
          onClick={() => setIsOpen((value) => !value)}
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {isOpen ? (
        <div className="border-t border-slate-200 bg-white lg:hidden">
          <div className="section-shell grid gap-1 py-4">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className={clsx(
                  "rounded-md px-3 py-3 text-sm font-semibold",
                  pathname === item.href
                    ? "bg-slate-100 text-navy-950"
                    : "text-slate-600"
                )}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      ) : null}
    </header>
  );
}
