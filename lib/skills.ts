export type Skill = {
  name: string;
  short: string;
  level: number;
};

export const SKILL_MAX = 5;

export const skills: readonly Skill[] = [
  { name: "SQL", short: "SQL", level: 1 },
  { name: "Python", short: "PY", level: 1 },
  { name: "Power BI", short: "PBI", level: 1 },
  { name: "Excel", short: "XL", level: 3 },
  { name: "Visualization", short: "VIZ", level: 3 },
  { name: "Statistics", short: "STAT", level: 2 },
] as const;
