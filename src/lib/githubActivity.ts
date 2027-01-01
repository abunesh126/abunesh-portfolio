export type ContributionDay = { date: string; count: number };
type Streak = { length: number; start: string; end: string };

export function contributionStreaks(days: readonly ContributionDay[], through: string, ongoing: boolean) {
  let run: Streak | null = null;
  let longest: Streak | null = null;
  let current: Streak | null = null;
  const lastAllowed = Date.parse(through);
  for (const day of days) {
    if (day.count === 0) { run = null; continue; }
    run = run && Date.parse(day.date) - Date.parse(run.end) === 86400000
      ? { start: run.start, end: day.date, length: run.length + 1 }
      : { start: day.date, end: day.date, length: 1 };
    if (run.length > (longest?.length ?? 0)) longest = run;
    const distance = lastAllowed - Date.parse(run.end);
    if (distance === 0 || (ongoing && distance === 86400000)) current = run;
  }
  return { current, longest };
}

export function calendarForYear(year: number, countForDate: (date: string, index: number) => number): ContributionDay[] {
  const days: ContributionDay[] = [];
  const date = new Date(Date.UTC(year, 0, 1));
  while (date.getUTCFullYear() === year) {
    const key = date.toISOString().slice(0, 10);
    days.push({ date: key, count: countForDate(key, days.length) });
    date.setUTCDate(date.getUTCDate() + 1);
  }
  return days;
}

export function calendarLayout(days: readonly ContributionDay[]) {
  const leadingDays = new Date(days[0].date).getUTCDay();
  return {
    columns: Math.ceil((leadingDays + days.length) / 7),
    days: days.map((day, index) => ({
      ...day,
      column: Math.floor((leadingDays + index) / 7) + 1,
      row: (leadingDays + index) % 7 + 1,
    })),
  };
}

export function languageDistribution(repositories: readonly { fork: boolean; languages: Readonly<Record<string, number>> }[]) {
  const bytesByLanguage = new Map<string, number>();
  for (const repository of repositories) {
    if (repository.fork) continue;
    for (const [language, bytes] of Object.entries(repository.languages)) {
      if (bytes > 0) bytesByLanguage.set(language, (bytesByLanguage.get(language) ?? 0) + bytes);
    }
  }
  const totalBytes = [...bytesByLanguage.values()].reduce((sum, value) => sum + value, 0);
  return [...bytesByLanguage].sort((first, second) => second[1] - first[1]).map(([name, bytes]) => ({
    name, bytes, percentage: bytes / totalBytes * 100,
  }));
}
