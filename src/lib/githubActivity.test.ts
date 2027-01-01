import { describe, expect, it } from 'vitest';
import { calendarForYear, calendarLayout, contributionStreaks, languageDistribution } from './githubActivity';

describe('contribution calendar', () => {
  it('aligns leap dates and partial weeks on a Sunday-first grid', () => {
    const { columns, days } = calendarLayout(calendarForYear(2024, () => 0));
    expect(days).toHaveLength(366);
    expect(days[0]).toMatchObject({ date: '2024-01-01', column: 1, row: 2 });
    expect(days[59]).toMatchObject({ date: '2024-02-29', column: 9, row: 5 });
    expect(days.at(-1)).toMatchObject({ date: '2024-12-31', column: 53, row: 3 });
    expect(columns).toBe(53);
    expect(calendarLayout(calendarForYear(2000, () => 0)).columns).toBe(54);
    expect(calendarForYear(2025, () => 0)).toHaveLength(365);
  });

});

describe('contribution streaks', () => {
  it('uses consecutive calendar dates and allows a current-day grace period only', () => {
    const days = [
      { date: '2024-02-28', count: 2 }, { date: '2024-02-29', count: 1 },
      { date: '2024-03-01', count: 3 }, { date: '2024-03-03', count: 2 }, { date: '2024-03-04', count: 0 },
    ];
    expect(contributionStreaks(days, '2024-03-04', true)).toEqual({
      current: { length: 1, start: '2024-03-03', end: '2024-03-03' },
      longest: { length: 3, start: '2024-02-28', end: '2024-03-01' },
    });
    expect(contributionStreaks(days, '2024-03-04', false).current).toBeNull();
  });
});

describe('repository languages', () => {
  it('aggregates bytes across included repositories and excludes forks', () => {
    expect(languageDistribution([
      { fork: false, languages: { Python: 60, CSS: 10 } },
      { fork: false, languages: { Python: 20, CSS: 10 } },
      { fork: true, languages: { JavaScript: 150 } },
    ])).toEqual([
      { name: 'Python', bytes: 80, percentage: 80 },
      { name: 'CSS', bytes: 20, percentage: 20 },
    ]);
    expect(languageDistribution([{ fork: false, languages: { CSS: 0 } }])).toEqual([]);
  });
});
