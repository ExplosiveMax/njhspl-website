import { roadmapItems } from "@/lib/content";

export function RoadmapTimeline() {
  return (
    <div className="mt-10 grid gap-4">
      {roadmapItems.map((item, index) => (
        <div key={item.title} className="grid gap-4 sm:grid-cols-[180px_1fr]">
          <div className="flex items-start gap-4">
            <div className="flex flex-col items-center">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-forest-700 text-sm font-bold text-white">
                {index + 1}
              </span>
              {index < roadmapItems.length - 1 ? (
                <span className="mt-2 h-full min-h-14 w-px bg-slate-300" />
              ) : null}
            </div>
            <p className="pt-2 text-sm font-bold uppercase tracking-[0.14em] text-forest-700">
              {item.label}
            </p>
          </div>
          <div className="rounded-md border border-slate-200 bg-white p-5 shadow-sm">
            <h3 className="text-xl font-semibold text-navy-950">{item.title}</h3>
            <p className="mt-2 leading-7 text-slate-600">{item.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
