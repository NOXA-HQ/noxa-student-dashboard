// Tiny helpers for working with "HH:MM" time strings (24-hour clock).

const TIME_PATTERN = /^([01]\d|2[0-3]):[0-5]\d$/;

export function isValidTime(value: string): boolean {
  return TIME_PATTERN.test(value);
}

/** "09:30" → 570 minutes since midnight. */
export function timeToMinutes(time: string): number {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
}

/**
 * JS dates count Sunday as 0; the calendar uses ISO-style weekdays
 * where Monday = 1 … Sunday = 7.
 */
export function isoDayOfWeek(date: Date): number {
  const jsDay = date.getDay();
  return jsDay === 0 ? 7 : jsDay;
}
