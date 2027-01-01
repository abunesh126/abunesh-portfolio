import { useRef, useState, type KeyboardEvent } from 'react';
import { calendarForYear, calendarLayout, type ContributionDay } from '../../lib/githubActivity';

const longDate = new Intl.DateTimeFormat('en', { dateStyle: 'full', timeZone: 'UTC' });
const monthName = new Intl.DateTimeFormat('en', { month: 'short', timeZone: 'UTC' });
const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

function intensity(count: number) {
  if (count === 0) return 0;
  if (count <= 2) return 1;
  if (count <= 4) return 2;
  return count <= 7 ? 3 : 4;
}

function describe(day: ContributionDay) {
  return `${longDate.format(new Date(day.date))} · ${day.count} ${day.count === 1 ? 'contribution' : 'contributions'}`;
}

export default function ContributionCalendar({ year, days }: { year: number; days: readonly ContributionDay[] }) {
  const { columns, days: positions } = calendarLayout(calendarForYear(year, () => 0));
  const counts = new Map(days.map((day) => [day.date, day.count]));
  const cells = positions.filter((day) => counts.has(day.date)).map((day) => ({ ...day, count: counts.get(day.date)! }));
  const [active, setActive] = useState(0);
  const [preview, setPreview] = useState<number | null>(null);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

  function handleKey(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const offsets: Record<string, number> = { ArrowUp: -1, ArrowDown: 1, ArrowLeft: -7, ArrowRight: 7 };
    const next = event.key === 'Home' ? 0 : event.key === 'End' ? cells.length - 1 : index + offsets[event.key];
    if (!Number.isFinite(next)) return;
    event.preventDefault();
    buttons.current[next]?.focus();
  }

  const detail = preview === null ? null : cells[preview];
  return (
    <>
      <p className="github-calendar-instructions" id="github-calendar-help">Move through days with the arrow keys. On narrow screens, swipe to see the full year.</p>
      <div className="github-calendar-scroll" aria-label="Calendar dates" aria-describedby="github-calendar-help" role="region">
        <div className="github-calendar-grid" style={{ gridTemplateColumns: `2.2rem repeat(${columns}, minmax(9px, 1fr))` }}>
          {positions.filter((cell) => cell.date.endsWith('-01')).map((cell) => (
            <span className="github-calendar-month" key={cell.date} style={{ gridColumn: cell.column + 1, gridRow: 1 }} aria-hidden="true">{monthName.format(new Date(cell.date))}</span>
          ))}
          {positions.filter((day) => !counts.has(day.date)).map((day) => (
            <span key={day.date} className="github-calendar-cell github-calendar-unavailable" aria-hidden="true"
              style={{ gridColumn: day.column + 1, gridRow: day.row + 1 }} />
          ))}
          {weekdays.map((day, index) => (
            <span className="github-calendar-weekday" key={day} style={{ gridColumn: 1, gridRow: index + 2 }} aria-hidden="true">{index % 2 === 1 ? day : ''}</span>
          ))}
          {cells.map((cell, index) => (
            <button
              key={cell.date}
              ref={(button) => { buttons.current[index] = button; }}
              type="button"
              className="github-calendar-cell"
              data-intensity={intensity(cell.count)}
              aria-label={describe(cell)}
              title={describe(cell)}
              style={{ gridColumn: cell.column + 1, gridRow: cell.row + 1 }}
              tabIndex={active === index ? 0 : -1}
              onKeyDown={(event) => handleKey(event, index)}
              onFocus={() => { setActive(index); setPreview(index); }}
              onBlur={() => setPreview(null)}
              onPointerEnter={() => setPreview(index)}
              onPointerLeave={() => setPreview((current) => document.activeElement === buttons.current[active] ? active : current === index ? null : current)}
              onClick={() => { setActive(index); setPreview(index); }}
            />
          ))}
        </div>
      </div>
      <div className="github-calendar-caption">
        <p className="github-calendar-detail">{detail ? describe(detail) : 'Select a day to see its contribution count.'}</p>
        <div className="github-calendar-legend" aria-label="Contribution intensity from zero to eight or more">
          <span>Less</span>{[0, 1, 2, 3, 4].map((level) => <i key={level} data-intensity={level} aria-hidden="true" />)}<span>More</span>
        </div>
      </div>
    </>
  );
}
