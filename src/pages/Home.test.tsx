// Runtime validation coverage for: homepage content and semantic section structure
import { describe, expect, it } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { MemoryRouter } from 'react-router-dom';
import Home from './Home';
import About from './About';
import ProjectActions from '../components/projects/ProjectActions';
import { projects } from '../data/projects';

describe('portfolio page rendering', () => {
  it('presents the engineering direction and contact invitation on Home', () => {
    const html = renderToStaticMarkup(
      <MemoryRouter>
        <Home />
      </MemoryRouter>,
    );

    expect(html).toContain('<h1>CREATIVE</h1>');
    expect(html).toContain('<h2>DEVELOPER</h2>');
    expect(html).toContain('AI &amp; Data Science | Software Developer');
    expect(html).toContain('Milestones &amp; achievements');
    expect(html).toContain('NCCI');
    expect(html).toContain('Open to opportunities in software development');
    expect(html).toContain('href="https://www.linkedin.com/in/abunesh-r-p-803677278/"');
    expect(html).toContain('href="https://www.instagram.com/abunesh.dev/"');
    expect(html).toContain('href="https://www.youtube.com/@abuneshgaming"');
  });

  it('renders the dedicated About page with one primary heading and verified milestones', () => {
    const html = renderToStaticMarkup(
      <MemoryRouter>
        <About />
      </MemoryRouter>,
    );

    expect(html).toContain('<h1 id="about-title">Build your<br/><em>own path.</em></h1>');
    expect(html).toContain('Research paper accepted.');
    expect(html).toContain('Smart India Hackathon');
    expect(html).toContain('SNS App-thon');
    expect(html.match(/class="achievement-card"/g)).toHaveLength(3);
  });

  it('shows five featured entries followed by GitHub activity, with only configured actions', () => {
    const html = renderToStaticMarkup(<MemoryRouter><Home /></MemoryRouter>);

    expect(html.match(/class="featured-project"/g)).toHaveLength(5);
    expect(html.indexOf('id="about"')).toBeLessThan(html.indexOf('id="education"'));
    expect(html.indexOf('id="education"')).toBeLessThan(html.indexOf('id="projects"'));
    expect(html.indexOf('id="projects"')).toBeLessThan(html.indexOf('id="github-contributions"'));
    expect(html.indexOf('id="github-contributions"')).toBeLessThan(html.indexOf('id="contact"'));
    expect(html).toContain('Loading GitHub activity for');
    expect(html.match(/Case Study for Project/g)).toHaveLength(5);
    expect(html).not.toContain('Live Demo for Project');
    expect(html).not.toContain('GitHub source for Project');
  });

  it('renders supplied source and demo links without requiring a case study', () => {
    const project = {
      ...projects[0],
      caseStudy: undefined,
      githubUrl: 'https://example.test/source',
      liveUrl: 'https://example.test/demo',
    };
    const html = renderToStaticMarkup(
      <MemoryRouter><ProjectActions project={project} includeCaseStudy /></MemoryRouter>,
    );

    expect(html).toContain('href="https://example.test/source"');
    expect(html).toContain('href="https://example.test/demo"');
    expect(html).not.toContain('Case Study');
  });

});
