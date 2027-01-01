import type { Project } from '../../types/project';
import ProjectActions from './ProjectActions';
import ProjectMedia from './ProjectMedia';

export default function FeaturedProject({ project }: { project: Project }) {
  const headingId = `featured-${project.id}`;

  return (
    <article className="featured-project" aria-labelledby={headingId}>
      <ProjectMedia src={project.coverImage} alt={project.imageAlt} placeholder="Cover image placeholder" />
      <div className="featured-project-copy">
        <p className="project-kicker eyebrow">{project.category} <span aria-hidden="true">/</span> <time dateTime={String(project.year)}>{project.year}</time></p>
        <h3 id={headingId}>{project.title}</h3>
        <p className="project-description">{project.description}</p>
        <p className="project-stack mono">{project.technologies.join(' · ')}</p>
        <ProjectActions project={project} includeCaseStudy />
      </div>
    </article>
  );
}
