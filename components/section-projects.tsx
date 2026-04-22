import { SectionLabel } from "./section-label";

const projects = [
  {
    index: "01",
    tag: "PPC",
    title: "PPC Audit Framework",
    blurb:
      "A repeatable audit of sponsored product campaigns — wasted-spend maps, bid ladders, search-term hygiene.",
  },
  {
    index: "02",
    tag: "LISTINGS",
    title: "Listing Optimization",
    blurb:
      "Copy, A+ content, and image hierarchy tuned against keyword strength and conversion signal.",
  },
  {
    index: "03",
    tag: "INVENTORY",
    title: "Inventory Forecast",
    blurb:
      "Rolling reorder model balancing lead time, velocity, and FBA placement to avoid stockouts and long-term storage fees.",
  },
];

export function SectionProjects() {
  return (
    <section
      id="work"
      className="relative hairline-t bg-[#e5dcc8]"
    >
      <div className="mx-auto max-w-[1400px] px-6 py-24 md:px-10 md:py-32">
        <SectionLabel index="03" title="Work." />

        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-0">
          {projects.map((p, i) => (
            <article
              key={p.index}
              className={
                "group relative border border-ink p-8 bg-cream flex flex-col min-h-[380px] transition-transform hover:-translate-y-1 " +
                (i > 0 ? "md:border-l-0" : "")
              }
            >
              <div className="flex items-start justify-between">
                <span className="font-display text-5xl md:text-6xl text-ink">
                  {p.index}
                </span>
                <span className="font-label text-[10px] text-ink/70 border border-ink/40 px-2 py-1">
                  {p.tag}
                </span>
              </div>

              <h3 className="mt-12 font-display text-2xl md:text-[1.6rem] leading-[1.05]">
                {p.title}
              </h3>
              <p className="mt-4 text-sm text-ink/80 leading-relaxed">
                {p.blurb}
              </p>

              <div className="mt-auto pt-10 flex items-center justify-between">
                <span className="font-label text-[10px] text-ink/50 bg-ink/5 px-2 py-1">
                  COMING SOON
                </span>
                <span
                  aria-hidden
                  className="h-2 w-2 bg-orange transition-transform group-hover:scale-150"
                />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
