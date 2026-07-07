/**
 * Locale-aware formatting helpers built on the platform `Intl` API — no date
 * library needed. See docs/quality/PERFORMANCE_STANDARD.md (avoid heavy deps).
 */

/** Format a date as a medium-length localised string, e.g. "7 Jul 2026". */
export function formatDate(value: Date | string | number, locale?: string): string {
	const date = value instanceof Date ? value : new Date(value);
	return new Intl.DateTimeFormat(locale, { dateStyle: 'medium' }).format(date);
}

/**
 * Human relative time, e.g. "3 days ago" / "in 2 hours". Picks the largest unit
 * that keeps the number small. Pure function of its inputs — pass `now` in tests.
 */
export function formatRelativeTime(
	value: Date | string | number,
	now: Date = new Date(),
	locale?: string
): string {
	const date = value instanceof Date ? value : new Date(value);
	const diffSeconds = Math.round((date.getTime() - now.getTime()) / 1000);
	const rtf = new Intl.RelativeTimeFormat(locale, { numeric: 'auto' });

	const units: [Intl.RelativeTimeFormatUnit, number][] = [
		['year', 60 * 60 * 24 * 365],
		['month', 60 * 60 * 24 * 30],
		['week', 60 * 60 * 24 * 7],
		['day', 60 * 60 * 24],
		['hour', 60 * 60],
		['minute', 60],
		['second', 1]
	];

	for (const [unit, secondsInUnit] of units) {
		if (Math.abs(diffSeconds) >= secondsInUnit || unit === 'second') {
			return rtf.format(Math.round(diffSeconds / secondsInUnit), unit);
		}
	}
	return rtf.format(0, 'second');
}
