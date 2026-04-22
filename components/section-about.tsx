import { SectionLabel } from "./section-label";

export function SectionAbout() {
  return (
    <section
      id="about"
      className="relative mx-auto max-w-[1400px] px-6 py-24 md:px-10 md:py-32"
    >
      <SectionLabel index="01" title="About." />

      <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="font-label text-[11px] text-ink/70">Dossier.</p>
          <p className="mt-4 font-display text-[clamp(1.5rem,2.5vw,2.25rem)] leading-[1.05]">
            Twenty-nine.
            <br />
            Stockholm, SE.
            <br />
            Working in retail ops.
          </p>
        </div>

        <div className="md:col-span-7 md:pl-8 md:border-l md:border-ink/20">
          <p className="text-lg leading-relaxed md:text-xl">
            I&rsquo;m Max. I spend most of my time inside Amazon Seller Central
            &mdash; listings, PPC, inventory signals, the parts that actually
            move the P&amp;L. I&rsquo;m learning the data stack that surrounds
            it: SQL, Python, Power BI, Excel, charts, the light layer of
            statistics that keeps a decision honest.
          </p>
          <p className="mt-6 text-lg leading-relaxed text-ink/80 md:text-xl">
            This portfolio is a checkpoint, not a highlight reel. Numbers where
            I think I stand today; work to show as projects ship. Loud about
            the craft, quiet about the self.
          </p>

          <div className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-4">
            <Fact label="Name" value="Max Graap" />
            <Fact label="Tag" value="Maxg" />
            <Fact label="Role" value="Seller Ops" />
            <Fact label="City" value="Stockholm" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div className="hairline-t pt-3">
      <p className="font-label text-[10px] text-ink/60">{label}</p>
      <p className="mt-1 font-display text-base md:text-lg leading-tight">
        {value}
      </p>
    </div>
  );
}
