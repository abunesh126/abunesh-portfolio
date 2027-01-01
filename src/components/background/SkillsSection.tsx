import { useState } from 'react';
import { BrainCircuit, Code2, Database, LayoutGrid, Monitor, Palette, Server, Wrench } from 'lucide-react';
import { Link } from 'react-router-dom';
import { backgroundContent } from '../../data/background';
import { projects } from '../../data/projects';
import { skillCategories, skills } from '../../data/skills';
import type { Skill } from '../../types/background';
import BackgroundDialog from './BackgroundDialog';

const categoryIcons = {
  'All Skills': LayoutGrid, Languages: Code2, Frontend: Monitor, Backend: Server,
  Database, 'AI & ML': BrainCircuit, Tools: Wrench, Design: Palette,
};

function SkillDetail({ skill, opener, onDismiss }: { skill: Skill; opener: HTMLButtonElement; onDismiss: () => void }) {
  const related = projects.filter((project) => project.caseStudy && skill.relatedProjectSlugs?.includes(project.slug));
  return (
    <BackgroundDialog title={skill.name} opener={opener} onDismiss={onDismiss}>
      <div className="skill-detail-intro">
        <img src={skill.logo} alt="" width={42} height={42} />
        <div><p className="eyebrow">{backgroundContent.sample && 'Sample · '}{skill.category}</p><p>{skill.description}</p></div>
      </div>
      <h3>Knowledge and capabilities</h3>
      <p>{skill.capabilities}</p>
      <h3>Concepts learned</h3>
      <ul>{skill.concepts.map((concept) => <li key={concept}>{concept}</li>)}</ul>
      <h3>Practical applications</h3>
      <p>{skill.applications}</p>
      {related.length > 0 && <>
        <h3>Related projects</h3>
        <ul>{related.map((project) => <li key={project.id}><Link to={`/projects/${project.slug}`} onClick={onDismiss}>{project.title}</Link></li>)}</ul>
      </>}
    </BackgroundDialog>
  );
}

export default function SkillsSection() {
  const [category, setCategory] = useState<keyof typeof categoryIcons>('All Skills');
  const [selection, setSelection] = useState<{ skill: Skill; opener: HTMLButtonElement }>();
  const visible = category === 'All Skills' ? skills : skills.filter((item) => item.category === category);

  return (
    <section className="background-section" aria-labelledby="technical-title">
      <h3 id="technical-title">Technical <em>expertise.</em></h3>
      <div className="skill-explorer">
        <div className="skill-categories" role="group" aria-label="Skill categories">
          {(['All Skills', ...skillCategories] as const).map((name) => {
            const Icon = categoryIcons[name];
            return <button key={name} type="button" aria-pressed={category === name} aria-controls="skill-grid" onClick={() => setCategory(name)}><Icon size={16} strokeWidth={1.5} aria-hidden="true" /> {name}</button>;
          })}
        </div>
        <div>
          <p className="skill-count mono" role="status">{visible.length}{backgroundContent.sample && ' sample'} {visible.length === 1 ? 'technology' : 'technologies'}</p>
          <div className="skill-grid" id="skill-grid">
            {visible.map((skill) => (
              <button className="skill-tile" type="button" key={skill.id} aria-label={skill.name} aria-describedby={`skill-summary-${skill.id}`} aria-haspopup="dialog"
                onClick={(event) => setSelection({ skill, opener: event.currentTarget })}>
                <span className="skill-tile-face"><img src={skill.logo} alt="" width={36} height={36} loading="lazy" /><span>{skill.name}</span></span>
                <span className="skill-tile-summary"><strong>{skill.name}</strong><span id={`skill-summary-${skill.id}`}>{skill.description}</span></span>
              </button>
            ))}
          </div>
        </div>
      </div>
      {selection && <SkillDetail {...selection} onDismiss={() => setSelection(undefined)} />}
    </section>
  );
}
