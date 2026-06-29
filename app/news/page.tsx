import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { newsItems } from "@/lib/content";

export const metadata = {
  title: "News"
};

export default function NewsPage() {
  return (
    <>
      <PageHero
        eyebrow="News"
        title="League milestones and founding school updates."
        description="Announcements will document every major step as the League builds its founding membership and pilot competition structure."
      />

      <section className="bg-white py-20">
        <div className="section-shell">
          <SectionHeading
            title="Latest announcements"
            description="Initial posts show the kind of milestones the League will publish as schools and partners join."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {newsItems.map((item) => (
              <article
                key={item.title}
                className="rounded-md border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-soft"
              >
                <div className="flex flex-wrap items-center gap-3">
                  <span className="rounded-md bg-forest-50 px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] text-forest-700">
                    {item.category}
                  </span>
                  <span className="text-sm font-semibold text-slate-500">
                    {item.date}
                  </span>
                </div>
                <h2 className="mt-5 text-2xl font-semibold text-navy-950">
                  {item.title}
                </h2>
                <p className="mt-3 leading-7 text-slate-600">{item.excerpt}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
