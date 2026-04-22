export function FooterColophon() {
  return (
    <footer className="hairline-t bg-ink text-cream">
      <div className="mx-auto flex max-w-[1400px] flex-col gap-4 px-6 py-8 md:flex-row md:items-center md:justify-between md:px-10">
        <div className="flex items-center gap-3">
          <span className="font-display text-2xl leading-none">
            MAX GRAAP<span className="text-orange">.</span>
          </span>
          <span className="font-label text-[10px] text-cream/60">
            · MAXG
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-label text-[10px] text-cream/60">
          <span>Built 2026</span>
          <span className="hidden md:inline">·</span>
          <span>Stockholm</span>
          <span className="hidden md:inline">·</span>
          <span>Set in Archivo &amp; JetBrains Mono</span>
          <span className="hidden md:inline">·</span>
          <span>No cookies. No tracking.</span>
        </div>
      </div>
    </footer>
  );
}
