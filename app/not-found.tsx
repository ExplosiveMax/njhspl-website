import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section-shell flex min-h-[60vh] flex-col items-start justify-center py-24">
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-forest-700">
        Page not found
      </p>
      <h1 className="mt-4 max-w-2xl text-4xl font-semibold text-navy-950">
        This League page is not available.
      </h1>
      <p className="mt-4 max-w-xl text-lg leading-8 text-slate-600">
        Return to the homepage for current information about the New Jersey High
        School Pickleball League.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex rounded-md bg-navy-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-navy-800"
      >
        Back to Home
      </Link>
    </section>
  );
}
