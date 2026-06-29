import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { leadershipPlaceholders, values } from "@/lib/content";

export const metadata = {
  title: "About"
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About the League"
        title="Building statewide infrastructure for high school pickleball."
        description="NJHSPL is being developed to give schools a credible, organized way to participate in interscholastic pickleball competition."
      />

      <section className="bg-white py-20">
        <div className="section-shell grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <SectionHeading
            eyebrow="History"
            title="A new Association for a fast-growing school sport."
            description="Pickleball is growing quickly across New Jersey communities, but high school athletes need more than informal play. The League is designed to create a school-centered framework that athletic departments can understand, evaluate, and join."
          />
          <div className="space-y-6 text-lg leading-8 text-slate-600">
            <p>
              The first phase focuses on establishing founding schools, creating
              a clear pilot format, and documenting expectations for match days,
              eligibility, equipment, and student leadership.
            </p>
            <p>
              The long-term vision is a statewide interscholastic Association
              that supports regular competition, championship events, and a path
              toward formal recognition.
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-slate-50 py-20">
        <div className="section-shell">
          <SectionHeading
            eyebrow="Core Values"
            title="Professional standards from the beginning."
            description="Every decision should help schools see the League as a serious athletic initiative with room to grow."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <article
                key={value.title}
                className="rounded-md border border-slate-200 bg-white p-6 shadow-sm"
              >
                <h3 className="text-xl font-semibold text-navy-950">
                  {value.title}
                </h3>
                <p className="mt-3 leading-7 text-slate-600">
                  {value.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="section-shell">
          <SectionHeading
            eyebrow="Leadership"
            title="A founding team with school partnership at the center."
            description="Leadership roles will become more formal as member schools, advisors, and athletic partners join the Association."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {leadershipPlaceholders.map((item) => {
              const Icon = item.icon;

              return (
                <article
                  key={item.title}
                  className="rounded-md border border-slate-200 bg-white p-6 shadow-sm"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-md bg-forest-50 text-forest-700">
                    <Icon size={24} aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 text-xl font-semibold text-navy-950">
                    {item.title}
                  </h3>
                  <p className="mt-3 leading-7 text-slate-600">
                    {item.description}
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
