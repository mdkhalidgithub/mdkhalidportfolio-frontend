const MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];

/** Months since year 0 for "Jun 2026"; "Present" means the current month. */
const monthNumber = (text: string, today: Date): number => {
  const [month, year] = text.trim().toLowerCase().split(/\s+/);
  const index = MONTHS.indexOf(month.slice(0, 3));
  return index < 0 || !year ? today.getFullYear() * 12 + today.getMonth() : Number(year) * 12 + index;
};

/**
 * Calendar months covered by durations such as "Jun 2026 – Oct 2026".
 * First and last months both count, gaps don't, and overlapping months count once.
 */
export const monthsWorked = (durations: string[], today = new Date()): number => {
  const months = new Set<number>();
  for (const duration of durations) {
    const [start, end = "Present"] = duration.split("–");
    const last = monthNumber(end, today);
    for (let month = monthNumber(start, today); month <= last; month++) months.add(month);
  }
  return months.size;
};

const plural = (count: number, unit: string) => `${count} ${unit}${count === 1 ? "" : "s"}`;

/** 14 becomes "1 year 2 months". */
export const formatMonths = (total: number): string => {
  const years = Math.floor(total / 12);
  const months = total % 12;
  return [years && plural(years, "year"), months && plural(months, "month")].filter(Boolean).join(" ") || "less than a month";
};
