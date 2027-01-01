// Runtime validation coverage for: homepage content and semantic section structure
import { describe, expect, it } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { MemoryRouter } from 'react-router-dom';
import Home from './Home';
import About from './About';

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
    expect(html).not.toContain('linkedin.com');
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

});
