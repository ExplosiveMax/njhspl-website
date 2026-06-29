import { PageHero } from "@/components/page-hero";
import { RoadmapTimeline } from "@/components/roadmap-timeline";
import { SectionHeading } from "@/components/section-heading";

export const metadata = {
  title: "Roadmap"
};

export default function RoadmapPage() {
  return (
    <>
      <PageHero
        eyebrow="Roadmap"
        title="A staged path from pilot competition to statewide recognition."
        description="The League will grow through deliberate phases that prioritize credibility, school participation, and sustainable governance."
      />

      <section className="bg-white py-20">
        <div className="section-shell">
          <SectionHeading
            title="League development timeline"
            description="Each phase builds the operational foundation for the next stage of interscholastic competition."
          />
          <RoadmapTimeline />
        </div>
      </section>
    </>
  );
}
