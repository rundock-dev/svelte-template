import { describe, it, expect } from 'vitest';
import { cn } from '../../src/lib/utils/cn';
import { formatDate, formatRelativeTime } from '../../src/lib/utils/format';

describe('cn', () => {
	it('merges conflicting Tailwind utilities, last wins', () => {
		expect(cn('px-2 py-1', 'px-4')).toBe('py-1 px-4');
	});

	it('drops falsy values', () => {
		const show = false;
		expect(cn('a', show && 'b', undefined, 'c')).toBe('a c');
	});
});

describe('formatRelativeTime', () => {
	// `now` is injected so the function stays pure and deterministic.
	const now = new Date('2026-07-07T12:00:00Z');

	it('formats past times', () => {
		expect(formatRelativeTime('2026-07-04T12:00:00Z', now, 'en')).toBe('3 days ago');
	});

	it('formats future times', () => {
		expect(formatRelativeTime('2026-07-09T12:00:00Z', now, 'en')).toBe('in 2 days');
	});

	it('formats sub-minute as seconds', () => {
		expect(formatRelativeTime('2026-07-07T11:59:30Z', now, 'en')).toBe('30 seconds ago');
	});
});

describe('formatDate', () => {
	it('formats a medium-length localised date', () => {
		expect(formatDate('2026-07-07T00:00:00Z', 'en-GB')).toBe('7 Jul 2026');
	});
});
