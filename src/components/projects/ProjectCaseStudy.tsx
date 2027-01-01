import { ArrowLeft } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { projects } from '../../data/projects';
import ProjectActions from './ProjectActions';
import ProjectMedia from './ProjectMedia';
import '../../styles/projects.css';

export default function ProjectCaseStudy() {
  const { slug } = useParams();
  const project = projects.find((entry) => entry.slug === slug);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    titleRef.current?.focus({ preventScroll: true });
  }, [slug]);

  if (!project?.caseStudy) return <Navigate to="/#projects" replace />;

  const study = project.caseStudy;
  const sections = [
    { title: 'Overview', content: study.overview },
    { title: 'Problem statement', content: study.problem },
    { title: 'Proposed solution', content: study.solution },
    { title: 'Technical architecture', content: study.architecture },
  ];

  return (
    <article className="project-study section-shell">
      <header className="project-study-heading">
        <Link to="/#projects" className="project-back"><ArrowLeft size={16} aria-hidden="true" /> Back to Projects</Link>
        <p className="project-kicker eyebrow">{project.category} <span aria-hidden="true">/</span> <time dateTime={String(project.year)}>{project.year}</time></p>
        <h1 ref={titleRef} tabIndex={-1}>{project.title}</h1>
        <p className="project-description">{project.description}</p>
      </header>
      <ProjectMedia src={project.coverImage} alt={project.imageAlt} placeholder="Cover image placeholder" />
      <div className="project-study-body">
        {sections.map(({ title, content }) => (
          <section key={title}><h2>{title}</h2><p>{content}</p></section>
        ))}
        <section>
          <h2>Project screenshots</h2>
          <div className="project-study-screenshots">
            {study.screenshots.map(({ src, alt, caption }) => (
              <figure key={caption}>
                <ProjectMedia src={src} alt={alt} placeholder="Screenshot placeholder" />
                <figcaption>{caption}</figcaption>
              </figure>
            ))}
          </div>
        </section>
        <section>
          <h2>Technologies used</h2>
          <p className="project-stack mono">{project.technologies.join(' · ')}</p>
        </section>
        <section><h2>Results</h2><p>{study.results}</p></section>
        <ProjectActions project={project} />
      </div>
    </article>
  );
}
