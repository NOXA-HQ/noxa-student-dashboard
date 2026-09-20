import type { ColorKey } from "./types";

// The calendar week: Monday (1) through Sunday (7).
export const DAYS = [
  { value: 1, short: "Mon", long: "Monday" },
  { value: 2, short: "Tue", long: "Tuesday" },
  { value: 3, short: "Wed", long: "Wednesday" },
  { value: 4, short: "Thu", long: "Thursday" },
  { value: 5, short: "Fri", long: "Friday" },
  { value: 6, short: "Sat", long: "Saturday" },
  { value: 7, short: "Sun", long: "Sunday" },
] as const;

// Visible time window of the schedule grid.
export const DAY_START_HOUR = 8; // 08:00
export const DAY_END_HOUR = 22; // 22:00
export const HOUR_HEIGHT_PX = 56; // pixels per hour

export const DAY_START_MIN = DAY_START_HOUR * 60;
export const DAY_END_MIN = DAY_END_HOUR * 60;

// Full class names (not dynamic strings) so Tailwind can find them at build time.
export const COLORS: Record<
  ColorKey,
  { label: string; block: string; swatch: string }
> = {
  indigo: { label: "Indigo", block: "bg-indigo-500 border-indigo-300/50", swatch: "bg-indigo-500" },
  sky: { label: "Sky", block: "bg-sky-500 border-sky-300/50", swatch: "bg-sky-500" },
  emerald: { label: "Emerald", block: "bg-emerald-500 border-emerald-300/50", swatch: "bg-emerald-500" },
  amber: { label: "Amber", block: "bg-amber-500 border-amber-300/50", swatch: "bg-amber-500" },
  rose: { label: "Rose", block: "bg-rose-500 border-rose-300/50", swatch: "bg-rose-500" },
  violet: { label: "Violet", block: "bg-violet-500 border-violet-300/50", swatch: "bg-violet-500" },
};

export const COLOR_KEYS: ColorKey[] = ["indigo", "sky", "emerald", "amber", "rose", "violet"];
export const DEFAULT_COLOR: ColorKey = "indigo";
