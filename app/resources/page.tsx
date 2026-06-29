import { Download } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { resources } from "@/lib/content";

export const metadata = {
  title: "Resources"
};

export default function ResourcesPage() {
  return (
    <>
      <PageHero
        eyebrow="Resources"
        title="Documents for schools considering League participation."
        description="Resource downloads will be published as the founding school process and pilot format are finalized."
      />

      <section className="bg-white py-20">
        <div className="section-shell">
          <SectionHeading
            title="Downloads"
            description="Initial documents are marked Coming Soon while the League gathers school feedback and prepares founding materials."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {resources.map((resource) => {
              const Icon = resource.icon;

              return (
                <article
                  key={resource.title}
                  className="rounded-md border border-slate-200 bg-white p-6 shadow-sm"
                >
                  <div className="flex items-start justify-between gap-4">
                    <Icon className="text-forest-700" size={28} aria-hidden="true" />
                    <span className="rounded-md bg-slate-100 px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] text-slate-600">
                      {resource.status}
                    </span>
                  </div>
                  <h2 className="mt-5 text-xl font-semibold text-navy-950">
                    {resource.title}
                  </h2>
                  <p className="mt-3 leading-7 text-slate-600">
                    {resource.description}
                  </p>
                  <button
                    type="button"
                    disabled
                    className="mt-6 inline-flex cursor-not-allowed items-center gap-2 rounded-md border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-500"
                  >
                    <Download size={16} aria-hidden="true" />
                    Download
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
