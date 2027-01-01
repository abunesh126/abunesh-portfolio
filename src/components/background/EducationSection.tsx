import { Building2 } from 'lucide-react';
import { education } from '../../data/education';
import type { Education } from '../../types/background';

function EducationEntry({ entry, primary }: { entry: Education; primary: boolean }) {
  const { qualification, field, institution, location, startYear, endYear, information, accomplishments, photo } = entry;
  const dates = [startYear, endYear].filter((year): year is number => year !== undefined);
  return (
    <article className={primary ? 'education-entry education-primary' : 'education-entry'}>
      {photo ? <img className="education-photo" src={photo.src} alt={photo.alt} loading="lazy" /> : primary && (
        <div className="education-photo education-placeholder"><Building2 size={30} strokeWidth={1.2} aria-hidden="true" /><span>Institution photo placeholder</span></div>
      )}
      <div>
        {dates.length > 0 && <p className="eyebrow education-dates">
          {dates.map((year, index) => <span key={index}>{index > 0 && ' — '}<time dateTime={String(year)}>{year}</time></span>)}
        </p>}
        <h4>{qualification}</h4>
        {field && <p>{field}</p>}
      </div>
      <div className="education-institution">
        <p>{institution}{location && <> · {location}</>}</p>
        {information && <p>{information}</p>}
        {accomplishments && accomplishments.length > 0 && <ul>{accomplishments.map((item) => <li key={item}>{item}</li>)}</ul>}
      </div>
    </article>
  );
}

export default function EducationSection() {
  return (
    <section className="background-section" aria-labelledby="academic-title">
      <h3 id="academic-title">Academic <em>journey.</em></h3>
      <div className="education-timeline">
        {education.map((entry, index) => <EducationEntry key={entry.id} entry={entry} primary={index === 0} />)}
      </div>
    </section>
  );
}
