import Image from "next/image";

export function SectionHero() {
  return (
    <section
      id="top"
      className="relative hairline-b overflow-hidden"
    >
      <div className="mx-auto grid min-h-[88vh] max-w-[1400px] grid-cols-1 gap-10 px-6 pt-32 pb-16 md:grid-cols-12 md:px-10 md:pt-36 md:pb-20">
        <div className="md:col-span-7 flex flex-col justify-between">
          <div>
            <p className="font-label text-[11px] reveal-up [animation-delay:0ms]">
              Portfolio / 2026 / Stockholm
            </p>
            <h1 className="mt-10 font-display text-[clamp(3.5rem,14vw,13rem)] reveal-up [animation-delay:140ms]">
              MAX
              <br />
              GRAAP<span className="text-orange">.</span>
            </h1>
          </div>
          <div className="mt-10 grid grid-cols-3 gap-3 md:gap-6 reveal-up [animation-delay:520ms]">
            <MetaBlock label="Age" value="29" />
            <MetaBlock label="Based" value="Stockholm" />
            <MetaBlock label="Focus" value="Amazon Seller Central" />
          </div>
        </div>

        <div className="md:col-span-5 flex flex-col gap-4">
          <div className="relative aspect-square border border-ink overflow-hidden reveal-up [animation-delay:280ms] noise">
            <Image
              src="/me.jpg"
              alt="Max Graap"
              fill
              sizes="(max-width: 768px) 100vw, 40vw"
              priority
              className="object-cover"
            />
            <div className="pointer-events-none absolute -right-3 -top-3 h-16 w-16 bg-orange md:h-24 md:w-24" />
          </div>
          <div className="flex items-center justify-between gap-4 hairline-t pt-3 reveal-up [animation-delay:640ms]">
            <span className="font-label text-[11px] text-ink/70">
              Portrait / 2025
            </span>
            <span className="font-label text-[11px] text-ink/70">
              File: me.jpg
            </span>
          </div>
        </div>
      </div>

      <MarqueeStrip />
    </section>
  );
}

function MetaBlock({ label, value }: { label: string; value: string }) {
  return (
    <div className="hairline-t pt-3">
      <p className="font-label text-[10px] text-ink/60">{label}</p>
      <p className="mt-1 font-display text-xl md:text-2xl leading-tight">
        {value}
      </p>
    </div>
  );
}

function MarqueeStrip() {
  const items = [
    "PPC",
    "LISTING OPS",
    "INVENTORY",
    "RETENTION",
    "FORECASTING",
    "EXCEL",
    "POWER BI",
    "AMAZON",
  ];
  return (
    <div className="hairline-t overflow-hidden">
      <div className="flex items-center gap-8 whitespace-nowrap px-6 py-4 md:px-10 font-label text-[11px]">
        {Array.from({ length: 2 }).map((_, row) => (
          <div key={row} className="flex items-center gap-8">
            {items.map((item, i) => (
              <span key={`${row}-${i}`} className="flex items-center gap-8">
                <span>{item}</span>
                <span
                  aria-hidden
                  className="inline-block h-1 w-1 bg-orange"
                />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
