import { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { profile } from '../../data/site';
import type { GitHubActivity, PublicActivity } from '../../types/github';
import ContributionCalendar from './ContributionCalendar';
import ContributionTrend from './ContributionTrend';
import '../../styles/github.css';

const shortDate = new Intl.DateTimeFormat('en', { dateStyle: 'medium', timeZone: 'UTC' });
const currentYear = new Date().getUTCFullYear();

function ActivityTimeline({ entries }: { entries: readonly PublicActivity[] }) {
  if (!entries.length) return <p className="github-method">No recent public activity is available.</p>;
  return (
    <ol className="github-activity-list">
      {entries.map(({ id, type, description, repository, date, url }) => (
        <li key={id}>
          <span className="eyebrow">{type}</span>
          <div><a href={url}>{description} <ArrowUpRight size={13} aria-hidden="true" /></a><span className="mono">{repository}</span></div>
          <time dateTime={date}>{shortDate.format(new Date(date))}</time>
        </li>
      ))}
    </ol>
  );
}

export default function GitHubContributions() {
  const [year, setYear] = useState(currentYear);
  const [years, setYears] = useState([currentYear]);
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState<{ year: number; attempt: number; data?: GitHubActivity; error?: string }>();

  useEffect(() => {
    const request = new AbortController();
    async function load() {
      try {
        const response = await fetch(`/api/github?year=${year}`, { signal: request.signal, headers: { Accept: 'application/json' } });
        if (!response.ok) {
          const error = response.status === 429 ? 'GitHub is rate-limiting requests. Please try again later.' : 'GitHub activity is temporarily unavailable.';
          if (!request.signal.aborted) setResult({ year, attempt, error });
          return;
        }
        const data: GitHubActivity = await response.json();
        if (request.signal.aborted) return;
        setYears(data.years);
        setResult({ year, attempt, data });
      } catch {
        if (!request.signal.aborted) setResult({ year, attempt, error: 'GitHub activity is temporarily unavailable.' });
      }
    }
    void load();
    return () => request.abort();
  }, [year, attempt]);

  const settled = result?.year === year && result.attempt === attempt ? result : undefined;
  const data = settled?.data;
  const stats = data ? [
    { label: 'Contributions', value: data.total, scope: `Jan 1 – ${shortDate.format(new Date(data.through))} · GitHub calendar` },
    { label: 'Public repositories', value: data.publicRepositories, scope: 'Owned public repositories · forks excluded' },
    { label: 'Pull request contributions', value: data.pullRequests, scope: `Jan 1 – ${shortDate.format(new Date(data.through))} · public PRs opened` },
    { label: 'Stars received', value: data.stars, scope: 'Across the included public repositories' },
  ] : [];
  const moreStats = data ? [
    { label: 'Commit contributions', value: data.commits },
    { label: 'Issue contributions', value: data.issues },
    { label: 'Repositories with commit contributions', value: data.contributedRepositories },
  ] : [];

  return (
    <section className="github-section section-shell" id="github-contributions" aria-labelledby="github-title">
      <header className="github-heading">
        <h2 id="github-title">Beyond the <em>code.</em></h2>
        <p>My GitHub contribution calendar, repository languages and recent public activity.</p>
      </header>
      {data && <dl className="github-stats">
        {stats.map(({ label, value, scope }) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd className="github-stat-value">{value.toLocaleString('en')}</dd>
            <dd className="github-stat-scope">{scope}</dd>
          </div>
        ))}
      </dl>}
      {data && <dl className="github-more-stats">
        {moreStats.map(({ label, value }) => <div key={label}><dt>{label}</dt><dd>{value.toLocaleString('en')}</dd></div>)}
      </dl>}

      <section className="github-panel" aria-labelledby="github-calendar-title">
        <header className="github-panel-heading">
          <h3 id="github-calendar-title">Contribution calendar</h3>
          <label className="github-year">Year <select value={year} onChange={(event) => setYear(Number(event.target.value))}>
            {years.map((option) => <option key={option}>{option}</option>)}
          </select></label>
        </header>
        {!settled && <p className="github-method" role="status">Loading GitHub activity for {year}…</p>}
        {settled?.error && <div className="github-unavailable">
          <p className="github-method" role="alert">{settled.error}</p>
          <button type="button" onClick={() => setAttempt((value) => value + 1)}>Retry</button>
        </div>}
        {data?.days.length ? <>
          {data.total === 0 && <p className="github-method" role="status">No contributions are recorded for this period.</p>}
          <ContributionCalendar key={year} year={year} days={data.days} />
        </> : data && <p className="github-method" role="status">No contribution dates are available for this period.</p>}
      </section>

      {data && <ContributionTrend days={data.days} through={data.through} />}
      {data && <div className="github-editorial-columns">
        <section className="github-panel" aria-labelledby="github-languages-title">
          <h3 id="github-languages-title">Repository languages</h3>
          <p className="github-method">Share of language bytes across owned public repositories, excluding forks.</p>
          {data.languages.length ? <>
            <div className="github-language-bar" aria-hidden="true">
              {data.languages.map(({ name, percentage }, index) => <span key={name} data-intensity={4 - index % 5} style={{ flexBasis: `${percentage}%` }} />)}
            </div>
            <ul className="github-language-legend">
              {data.languages.map(({ name, percentage }, index) => (
                <li key={name}><i data-intensity={4 - index % 5} aria-hidden="true" /><span>{name}</span><span>{percentage.toFixed(1)}%</span></li>
              ))}
            </ul>
          </> : <p className="github-method">No language data is available for these repositories.</p>}
        </section>
        <section className="github-panel" aria-labelledby="github-activity-title">
          <h3 id="github-activity-title">Recent activity</h3>
          <p className="github-method">Latest available public events, independent of the calendar year.</p>
          <ActivityTimeline entries={data.activity} />
        </section>
      </div>}
      <div className="github-profile">
        <a href={profile.github}>Explore my GitHub <ArrowUpRight size={15} aria-hidden="true" /></a>
      </div>
    </section>
  );
}
