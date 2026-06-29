import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { missionCards } from "@/lib/content";

export const metadata = {
  title: "Mission"
};

export default function MissionPage() {
  return (
    <>
      <PageHero
        eyebrow="Mission"
        title="Organized competition, student leadership, and statewide growth."
        description="The League exists to help New Jersey high schools build a credible interscholastic pickleball pathway from the ground up."
      />

      <section className="bg-white py-20">
        <div className="section-shell">
          <SectionHeading
            title="Our mission is to make high school pickleball organized, accessible, and institutionally credible."
            description="NJHSPL will support member schools by providing a clear competition framework, practical resources, and a roadmap for responsible statewide expansion."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {missionCards.map((card) => {
              const Icon = card.icon;

              return (
                <article
                  key={card.title}
                  className="rounded-md border border-slate-200 bg-white p-6 shadow-sm"
                >
                  <Icon className="text-forest-700" size={28} aria-hidden="true" />
                  <h2 className="mt-5 text-xl font-semibold text-navy-950">
                    {card.title}
                  </h2>
                  <p className="mt-3 leading-7 text-slate-600">
                    {card.description}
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
