/** Local calendar date as YYYY-MM-DD (matches how users think about "today"). */
export function todayIso(date: Date = new Date()): string {
  const offsetMs = date.getTimezoneOffset() * 60_000;
  return new Date(date.getTime() - offsetMs).toISOString().slice(0, 10);
}

/**
 * Prisma maps Postgres `date` columns to JS Date (UTC midnight). These helpers
 * convert between a YYYY-MM-DD day string and that Date representation.
 */
export function dateOnlyToUtc(day: string): Date {
  return new Date(`${day}T00:00:00.000Z`);
}

export function utcToDateOnly(date: Date): string {
  return date.toISOString().slice(0, 10);
}
