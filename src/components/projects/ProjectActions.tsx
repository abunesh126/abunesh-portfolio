import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Project } from '../../types/project';

type ProjectActionsProps = {
  project: Project;
  includeCaseStudy?: boolean;
};

export default function ProjectActions({ project, includeCaseStudy = false }: ProjectActionsProps) {
  const { caseStudy, githubUrl, liveUrl, slug, title } = project;
  const showCaseStudy = includeCaseStudy && caseStudy;
  if (!showCaseStudy && !githubUrl && !liveUrl) return null;

  return (
    <ul className="project-actions" aria-label={`${title} links`}>
      {liveUrl && (
        <li><a href={liveUrl} aria-label={`Live Demo for ${title}`}>Live Demo <ArrowUpRight size={14} aria-hidden="true" /></a></li>
      )}
      {githubUrl && (
        <li><a href={githubUrl} aria-label={`GitHub source for ${title}`}>GitHub <ArrowUpRight size={14} aria-hidden="true" /></a></li>
      )}
      {showCaseStudy && (
        <li><Link to={`/projects/${slug}`} aria-label={`Case Study for ${title}`}>Case Study <ArrowUpRight size={14} aria-hidden="true" /></Link></li>
      )}
    </ul>
  );
}
