import Image from "next/image";
import { ButtonLink } from "@/components/button-link";
import { RoadmapTimeline } from "@/components/roadmap-timeline";
import { SectionHeading } from "@/components/section-heading";
import { missionCards, stats } from "@/lib/content";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export default function Home() {
  return (
    <>
      <section className="relative min-h-[calc(100svh-10rem)] overflow-hidden bg-navy-950 text-white">
        <Image
          src={`${basePath}/hero-pickleball.png`}
          alt="High school students playing pickleball on an outdoor athletic court"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-navy-950/70" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/70 to-navy-950/20" />
        <div className="section-shell relative flex min-h-[calc(100svh-10rem)] flex-col justify-center py-20 sm:py-24">
          <div className="animate-in max-w-4xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-forest-100">
              Statewide interscholastic competition
            </p>
            <h1 className="mt-5 text-5xl font-semibold tracking-normal sm:text-6xl lg:text-7xl">
              New Jersey High School Pickleball League
            </h1>
            <p className="mt-6 max-w-2xl text-xl leading-9 text-slate-100">
              Building New Jersey&apos;s first statewide interscholastic
              pickleball league.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <ButtonLink href="/founding-schools" variant="primary">
                Become a Founding School
              </ButtonLink>
              <ButtonLink href="/about" variant="light">
                Learn More
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="section-shell">
          <SectionHeading
            eyebrow="Our Mission"
            title="A credible pathway for high school pickleball in New Jersey."
            description="The New Jersey High School Pickleball League is being built to connect schools through organized competition, student leadership, and a long-term structure that can grow from founding members into a statewide interscholastic Association."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {missionCards.map((card) => {
              const Icon = card.icon;

              return (
                <article
                  key={card.title}
                  className="rounded-md border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-soft"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-md bg-forest-50 text-forest-700">
                    <Icon size={24} aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 text-xl font-semibold text-navy-950">
                    {card.title}
                  </h3>
                  <p className="mt-3 leading-7 text-slate-600">
                    {card.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-slate-50 py-20">
        <div className="section-shell">
          <SectionHeading
            eyebrow="Roadmap"
            title="From founding school outreach to statewide recognition."
            description="The League will grow in deliberate stages, beginning with school outreach and a pilot competition structure before expanding into regional play and championship events."
          />
          <RoadmapTimeline />
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="section-shell">
          <SectionHeading
            eyebrow="League Progress"
            title="Participation milestones will be published as the founding group forms."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-md border border-slate-200 bg-white p-6 shadow-sm"
              >
                <p className="text-2xl font-semibold text-navy-950">
                  {stat.value}
                </p>
                <p className="mt-2 text-sm font-semibold uppercase tracking-[0.16em] text-slate-500">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
