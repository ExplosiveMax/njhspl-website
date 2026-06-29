import Link from "next/link";
import { footerLinks, navItems } from "@/lib/content";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-navy-950 text-white">
      <div className="section-shell grid gap-10 py-12 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-forest-100">
            New Jersey High School Pickleball League
          </p>
          <p className="mt-4 max-w-xl text-sm leading-7 text-slate-300">
            Building New Jersey&apos;s first statewide interscholastic pickleball
            league through founding schools, student leadership, and credible
            competition standards.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            {footerLinks.map((item) => {
              const Icon = item.icon;

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className="inline-flex items-center gap-2 rounded-md border border-white/15 px-3 py-2 text-sm font-semibold text-slate-200 transition hover:border-white/40 hover:text-white"
                >
                  <Icon size={16} aria-hidden="true" />
                  {item.label}
                </Link>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-x-8 gap-y-3 sm:grid-cols-3">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-300 transition hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
