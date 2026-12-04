import { describe, expect, it } from 'vitest';
import { getMonthDays } from '../../src/utils/calendarDates';

describe('getMonthDays', () => {
    it('returns 28 days for a non-leap February', () => {
        const days = getMonthDays(new Date(2021, 1, 1), 1);

        expect(days).toEqual(Array.from({ length: 28 }, (_, i) => new Date(2021, 1, i + 1)));
    });

    it('returns 29 days for a leap February', () => {
        const days = getMonthDays(new Date(2024, 1, 1), 1);

        expect(days).toEqual([
            ...Array(3).fill(null),
            ...Array.from({ length: 29 }, (_, i) => new Date(2024, 1, i + 1)),
        ]);
    });

    it('adds empty cells before the first day of the month', () => {
        const days = getMonthDays(new Date(2026, 10, 1), 1);

        expect(days).toEqual([
            ...Array(6).fill(null),
            ...Array.from({ length: 30 }, (_, i) => new Date(2026, 10, i + 1)),
        ]);
    });
});
