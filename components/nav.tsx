const LINKS = [
  { href: "#about", label: "01 / About" },
  { href: "#skills", label: "02 / Skills" },
  { href: "#work", label: "03 / Work" },
  { href: "#contact", label: "04 / Contact" },
];

export function Nav() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 hairline-b bg-cream/90 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-4 md:px-10">
        <a
          href="#top"
          className="font-label text-[11px] tracking-[0.2em]"
        >
          MAXG<span className="text-orange">.</span>
        </a>
        <ul className="hidden md:flex items-center gap-8">
          {LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="font-label text-[11px] text-ink/70 transition-colors hover:text-ink"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="mailto:mg@digitalcrew.se"
          className="font-label text-[11px] text-ink hover:text-orange transition-colors"
        >
          mg@digitalcrew.se
        </a>
      </div>
    </nav>
  );
}
