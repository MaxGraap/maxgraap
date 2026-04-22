import { SectionLabel } from "./section-label";

export function SectionContact() {
  return (
    <section
      id="contact"
      className="relative hairline-t"
    >
      <div className="mx-auto max-w-[1400px] px-6 py-24 md:px-10 md:py-32">
        <SectionLabel index="04" title="Contact." />

        <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-label text-[11px] text-ink/70">
              One inbox. One phone.
            </p>
            <p className="mt-4 font-display text-[clamp(1.5rem,2.5vw,2.25rem)] leading-[1.05]">
              Short briefs preferred.
              <br />
              Fast replies guaranteed.
            </p>
          </div>

          <div className="md:col-span-7 md:pl-8 md:border-l md:border-ink/20 flex flex-col gap-6">
            <a
              href="mailto:mg@digitalcrew.se"
              className="group relative block bg-orange px-8 py-12 md:py-16 text-cream hairline-b border border-ink"
            >
              <p className="font-label text-[11px] opacity-80">Email</p>
              <p className="mt-4 font-display text-[clamp(1.75rem,5vw,4.25rem)] leading-[0.95] break-all">
                mg@digitalcrew.se
              </p>
              <span className="mt-6 inline-block font-label text-[11px]">
                → Start an email
              </span>
            </a>

            <a
              href="tel:+46722330026"
              className="flex items-center justify-between border border-ink px-8 py-6 bg-cream hover:bg-ink hover:text-cream transition-colors"
            >
              <div>
                <p className="font-label text-[11px] text-ink/70 group-hover:text-cream/70">
                  Phone
                </p>
                <p className="mt-1 font-display text-2xl md:text-3xl leading-none">
                  +46 72 233 00 26
                </p>
              </div>
              <span className="font-label text-[11px]">→ Call</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
