import { ArrowUpRight } from 'lucide-react';
import { projects } from '../../data/projects';
import { profile } from '../../data/site';
import FeaturedProject from './FeaturedProject';
import '../../styles/projects.css';

export default function ProjectsSection() {
  const featuredProjects = projects.filter((project) => project.featured).slice(0, 5);

  return (
    <section className="projects-section section-shell" id="projects" aria-labelledby="projects-title" tabIndex={-1}>
      <header className="projects-heading">
        <h2 id="projects-title">Selected <em>works.</em></h2>
        <p>Five sample projects preview an editorial collection of software, AI and engineering work.</p>
      </header>
      <div className="featured-projects">
        {featuredProjects.map((project) => <FeaturedProject key={project.id} project={project} />)}
      </div>
      <div className="projects-profile-link">
        <a href={profile.github}>View all projects on GitHub <ArrowUpRight size={15} aria-hidden="true" /></a>
      </div>
    </section>
  );
}
