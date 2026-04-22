import { cn } from "@/lib/utils";

type Props = {
  index: string;
  title: string;
  id?: string;
  className?: string;
};

export function SectionLabel({ index, title, id, className }: Props) {
  return (
    <div
      id={id}
      className={cn(
        "relative flex items-end justify-between gap-6 pb-6",
        className
      )}
    >
      <div className="flex items-baseline gap-6">
        <span className="font-label text-[11px] text-ink/60">§{index}</span>
        <h2 className="font-display text-[clamp(2.25rem,5vw,4.5rem)]">
          {title}
        </h2>
      </div>
      <span className="font-label text-[11px] text-ink/60 hidden sm:inline-block">
        {index} / 04
      </span>
      <span className="absolute bottom-0 left-0 right-0 ink-rule" />
    </div>
  );
}
