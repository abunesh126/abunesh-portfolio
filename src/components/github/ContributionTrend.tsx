import { contributionStreaks, type ContributionDay } from '../../lib/githubActivity';

const dateLabel = new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric', timeZone: 'UTC' });

export default function ContributionTrend({ days, through }: { days: readonly ContributionDay[]; through: string }) {
  if (!days.length) return null;
  const ongoing = through === new Date().toISOString().slice(0, 10);
  const { current, longest } = contributionStreaks(days, through, ongoing);
  const recent = days.slice(-30);
  const peak = Math.max(...recent.map(({ count }) => count));
  const scale = Math.max(1, peak);
  const points = recent.map(({ count }, index) => [
    recent.length === 1 ? 500 : 1000 * index / (recent.length - 1),
    94 - 82 * count / scale,
  ]);
  const first = dateLabel.format(new Date(recent[0].date));
  const last = dateLabel.format(new Date(recent[recent.length - 1].date));

  return (
    <section className="github-panel github-trend" aria-labelledby="github-trend-title">
      <h3 id="github-trend-title">Contribution rhythm</h3>
      <dl className="github-streaks">
        {[{ label: ongoing ? 'Current streak' : 'Streak at period end', streak: current }, { label: 'Longest streak', streak: longest }].map(({ label, streak }) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd className="github-stat-value">{streak?.length ?? 0}<small> {streak?.length === 1 ? 'day' : 'days'}</small></dd>
            {streak && <dd className="github-stat-scope">{dateLabel.format(new Date(streak.start))} – {dateLabel.format(new Date(streak.end))}</dd>}
          </div>
        ))}
      </dl>
      <figure className="github-trend-figure">
        <figcaption>Daily contributions · {recent.length} {recent.length === 1 ? 'day' : 'days'} through {last} · peak {peak}</figcaption>
        <svg viewBox="0 0 1000 100" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 12H1000 M0 53H1000 M0 94H1000" className="github-trend-grid" vectorEffect="non-scaling-stroke" />
          {points.length === 1
            ? <path d={`M496 ${points[0][1]}h8`} className="github-trend-line" vectorEffect="non-scaling-stroke" />
            : <polyline points={points.map((point) => point.join(',')).join(' ')} className="github-trend-line" vectorEffect="non-scaling-stroke" />}
        </svg>
        <div className="github-trend-labels" aria-hidden="true"><span>{first}</span><span>{last}</span></div>
      </figure>
    </section>
  );
}
