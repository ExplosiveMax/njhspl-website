import { Building2 } from "lucide-react";
import { ButtonLink } from "@/components/button-link";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { foundingSchools } from "@/lib/content";

export const metadata = {
  title: "Founding Schools"
};

export default function FoundingSchoolsPage() {
  return (
    <>
      <PageHero
        eyebrow="Founding Schools"
        title="The first member schools will define the League's foundation."
        description="Founding schools help establish the competition model, credibility, and momentum needed to grow interscholastic pickleball in New Jersey."
      />

      <section className="bg-white py-20">
        <div className="section-shell">
          <SectionHeading
            title="Current founding school list"
            description="As schools join, this page will become the League's primary credibility builder, including school names, logos, and participation milestones."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {foundingSchools.map((school) => (
              <article
                key={school.name}
                className="rounded-md border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-md bg-navy-900 text-white">
                  <Building2 size={28} aria-hidden="true" />
                </div>
                <p className="mt-6 text-sm font-semibold uppercase tracking-[0.16em] text-forest-700">
                  {school.status}
                </p>
                <h2 className="mt-2 text-2xl font-semibold text-navy-950">
                  {school.name}
                </h2>
                <p className="mt-2 text-slate-600">{school.location}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-slate-50 py-20">
        <div className="section-shell grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-forest-700">
              Become a Founding School
            </p>
            <h2 className="mt-3 max-w-3xl text-3xl font-semibold text-navy-950">
              Interested in becoming a founding member?
            </h2>
            <p className="mt-4 max-w-2xl leading-7 text-slate-600">
              Schools, advisors, and athletic departments can contact the League
              to learn more about the founding member process and pilot
              competition plans.
            </p>
          </div>
          <ButtonLink href="/contact">Apply Below</ButtonLink>
        </div>
      </section>
    </>
  );
}
