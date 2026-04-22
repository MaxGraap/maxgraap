"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  XAxis,
  YAxis,
} from "recharts";

import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { SKILL_MAX, skills } from "@/lib/skills";
import { SectionLabel } from "./section-label";

const chartConfig = {
  level: {
    label: "Level",
    color: "var(--orange)",
  },
} satisfies ChartConfig;

const sortedByLevel = [...skills].sort((a, b) => b.level - a.level);

export function SectionSkills() {
  return (
    <section
      id="skills"
      className="relative hairline-t bg-cream"
    >
      <div className="mx-auto max-w-[1400px] px-6 py-24 md:px-10 md:py-32">
        <SectionLabel index="02" title="Self-assessment." />

        <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-label text-[11px] text-ink/70">Honest 1&ndash;5.</p>
            <p className="mt-4 font-display text-[clamp(1.5rem,2.5vw,2.25rem)] leading-[1.05]">
              Strongest in Excel and visualization; growing in the rest.
            </p>
            <p className="mt-6 max-w-md text-base text-ink/80">
              Self-rated, not certified. The shape of the radar is the point:
              two lobes leaning out, the rest pulling in, no pretense of a
              polished hexagon.
            </p>
          </div>

          <div className="md:col-span-7 md:pl-8 md:border-l md:border-ink/20">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
              <ChartPanel label="Radar / 01" title="Shape">
                <ChartContainer
                  config={chartConfig}
                  className="aspect-square w-full"
                >
                  <RadarChart data={skills} outerRadius="72%">
                    <PolarGrid
                      stroke="var(--hairline)"
                      strokeDasharray="0"
                    />
                    <PolarAngleAxis
                      dataKey="short"
                      tick={{
                        fill: "var(--ink)",
                        fontSize: 11,
                        fontFamily: "var(--font-mono)",
                        letterSpacing: "0.1em",
                      }}
                    />
                    <PolarRadiusAxis
                      domain={[0, SKILL_MAX]}
                      tickCount={6}
                      axisLine={false}
                      tick={false}
                    />
                    <Radar
                      dataKey="level"
                      stroke="var(--ink)"
                      strokeWidth={1.5}
                      fill="var(--orange)"
                      fillOpacity={0.55}
                      dot={{ r: 3, fill: "var(--ink)" }}
                    />
                    <ChartTooltip
                      cursor={false}
                      content={
                        <ChartTooltipContent hideIndicator className="!rounded-none" />
                      }
                    />
                  </RadarChart>
                </ChartContainer>
              </ChartPanel>

              <ChartPanel label="Bar / 02" title="Ordered">
                <ChartContainer
                  config={chartConfig}
                  className="aspect-square w-full"
                >
                  <BarChart
                    data={sortedByLevel}
                    layout="vertical"
                    margin={{ top: 8, right: 16, bottom: 8, left: 8 }}
                  >
                    <CartesianGrid
                      horizontal={false}
                      stroke="var(--hairline)"
                    />
                    <XAxis
                      type="number"
                      domain={[0, SKILL_MAX]}
                      tickCount={6}
                      axisLine={{ stroke: "var(--ink)" }}
                      tickLine={false}
                      tick={{
                        fill: "var(--ink)",
                        fontSize: 10,
                        fontFamily: "var(--font-mono)",
                      }}
                    />
                    <YAxis
                      dataKey="short"
                      type="category"
                      width={48}
                      axisLine={{ stroke: "var(--ink)" }}
                      tickLine={false}
                      tick={{
                        fill: "var(--ink)",
                        fontSize: 11,
                        fontFamily: "var(--font-mono)",
                        letterSpacing: "0.1em",
                      }}
                    />
                    <Bar
                      dataKey="level"
                      fill="var(--orange)"
                      stroke="var(--ink)"
                      strokeWidth={1}
                      barSize={18}
                    />
                    <ChartTooltip
                      cursor={{ fill: "var(--hairline)" }}
                      content={
                        <ChartTooltipContent hideIndicator className="!rounded-none" />
                      }
                    />
                  </BarChart>
                </ChartContainer>
              </ChartPanel>
            </div>

            <div className="mt-10 hairline-t">
              <p className="font-label text-[10px] text-ink/60 pt-3">
                Stat row / 03
              </p>
              <div className="mt-3 grid grid-cols-2 gap-x-6 gap-y-6 sm:grid-cols-3 lg:grid-cols-6">
                {skills.map((s) => (
                  <StatCell key={s.name} label={s.name} level={s.level} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ChartPanel({
  label,
  title,
  children,
}: {
  label: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="border border-ink/80 bg-cream">
      <div className="flex items-center justify-between hairline-b px-4 py-2">
        <span className="font-label text-[10px] text-ink/70">{label}</span>
        <span className="font-label text-[10px] text-ink/70">{title}</span>
      </div>
      <div className="p-3">{children}</div>
    </div>
  );
}

function StatCell({ label, level }: { label: string; level: number }) {
  return (
    <div>
      <div className="flex items-baseline gap-1 font-mono text-sm">
        <span className="font-display text-4xl leading-none text-ink">
          {String(level).padStart(2, "0")}
        </span>
        <span className="text-ink/50">/ {String(SKILL_MAX).padStart(2, "0")}</span>
      </div>
      <p className="mt-2 font-label text-[10px] text-ink/70">{label}</p>
      <div className="mt-2 flex gap-1">
        {Array.from({ length: SKILL_MAX }).map((_, i) => (
          <span
            key={i}
            className={
              "h-1.5 flex-1 " + (i < level ? "bg-orange" : "bg-ink/15")
            }
          />
        ))}
      </div>
    </div>
  );
}
