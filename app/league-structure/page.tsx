import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { structureSections } from "@/lib/content";

export const metadata = {
  title: "League Structure"
};

export default function LeagueStructurePage() {
  return (
    <>
      <PageHero
        eyebrow="League Structure"
        title="A practical competition model for high schools."
        description="The initial structure is designed to be clear for athletic departments, manageable for schools, and flexible enough to grow."
      />

      <section className="bg-white py-20">
        <div className="section-shell">
          <SectionHeading
            title="Initial operating framework"
            description="Details will be finalized with founding school input before the pilot invitational and first regional League season."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {structureSections.map((section) => {
              const Icon = section.icon;

              return (
                <article
                  key={section.title}
                  className="rounded-md border border-slate-200 bg-white p-6 shadow-sm"
                >
                  <Icon className="text-forest-700" size={26} aria-hidden="true" />
                  <h2 className="mt-5 text-xl font-semibold text-navy-950">
                    {section.title}
                  </h2>
                  <p className="mt-3 leading-7 text-slate-600">
                    {section.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
