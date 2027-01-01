import { describe, expect, it, vi } from 'vitest';
import { createGitHubHandler } from './github';

const env = { GITHUB_USERNAME: 'abunesh126', GITHUB_TOKEN: 'local-test-token' };
const request = (query = '', method = 'GET') => new Request(`http://localhost/api/github${query}`, { method });

function fixture() {
  return vi.fn(async (input: string | URL | Request, init?: RequestInit) => {
    const url = new URL(String(input));
    expect(url.hostname).toBe('api.github.com');
    expect(new Headers(init?.headers).get('authorization')).toBe('Bearer ' + env.GITHUB_TOKEN);
    if (url.pathname === '/graphql') {
      const { variables } = JSON.parse(String(init?.body));
      const year = variables.from.slice(0, 4);
      expect(variables.login).toBe('abunesh126');
      expect(variables.pullRequests).toContain('is:public');
      return Response.json({ data: {
        user: { contributionsCollection: { contributionYears: [2026, 2024], totalCommitContributions: 4, totalIssueContributions: 0, totalRepositoriesWithContributedCommits: 2, contributionCalendar: { weeks: [{ contributionDays: [
          { date: `${year}-01-01`, contributionCount: 2 },
          { date: `${year}-01-02`, contributionCount: 3 },
        ] }] } } },
        pullRequests: { issueCount: 1 },
      } });
    }
    if (url.pathname.endsWith('/repos')) {
      if (url.searchParams.get('page') === '1') {
        return Response.json([
          { name: 'public-one', private: false, fork: false, stargazers_count: 3 },
          { name: 'excluded-fork', private: false, fork: true, stargazers_count: 25 },
          { name: 'excluded-private', private: true, fork: false, stargazers_count: 25 },
        ], { headers: { Link: '<https://api.github.com/example?page=2>; rel="next"' } });
      }
      return Response.json([{ name: 'public-two', private: false, fork: false, stargazers_count: 4 }]);
    }
    if (url.pathname.endsWith('/public-one/languages')) return Response.json({ Python: 50 });
    if (url.pathname.endsWith('/public-two/languages')) return Response.json({ Python: 25, CSS: 25 });
    if (url.pathname.endsWith('/events/public')) {
      return Response.json(Array.from({ length: 7 }, (_, index) => ({
        id: String(index), type: 'PushEvent', public: index > 0, repo: { name: index === 0 ? 'abunesh126/excluded-private' : 'abunesh126/public-one' }, created_at: `2026-09-0${7 - index}T00:00:00Z`,
      })));
    }
    throw new Error('unexpected upstream route');
  });
}

describe('GitHub endpoint', () => {
  it('paginates, excludes forks and private entries, and caches the public snapshot across years', async () => {
    const upstream = fixture();
    const handle = createGitHubHandler(env, upstream);
    const [first, concurrent] = await Promise.all([handle(request('?year=2024')), handle(request('?year=2024'))]);
    expect(first.status).toBe(200);
    expect(first.headers.get('cache-control')).toContain('s-maxage=3600');
    const raw = await first.text();
    expect(raw).not.toContain(env.GITHUB_TOKEN);
    expect(raw).not.toContain('excluded-private');
    const data = JSON.parse(raw);
    expect(data).toMatchObject({ year: 2024, through: '2024-12-31', total: 5, pullRequests: 1, commits: 4, issues: 0, contributedRepositories: 2, publicRepositories: 2, stars: 7 });
    expect(data.languages).toEqual([{ name: 'Python', bytes: 75, percentage: 75 }, { name: 'CSS', bytes: 25, percentage: 25 }]);
    expect(data.activity).toHaveLength(5);
    expect(await concurrent.text()).toBe(raw);
    expect(upstream).toHaveBeenCalledTimes(6);
    expect((await handle(request('?year=2025'))).status).toBe(200);
    expect(upstream).toHaveBeenCalledTimes(7);
  });

  it('rejects invalid requests before accessing GitHub and reports missing configuration safely', async () => {
    const upstream = vi.fn();
    const handle = createGitHubHandler({}, upstream);
    for (const query of ['?year=2024&username=other', '?year=1999', '?year=2024&year=2025', '?year=202.4']) {
      expect((await handle(request(query))).status).toBe(400);
    }
    expect((await handle(request('', 'POST'))).status).toBe(405);
    expect((await handle(request())).status).toBe(503);
    expect(upstream).not.toHaveBeenCalled();
  });

  it('respects the rate-limit backoff without returning or caching upstream errors', async () => {
    const upstream = vi.fn(async () => new Response('Sensitive upstream detail', { status: 429, headers: { 'Retry-After': '30' } }));
    const handle = createGitHubHandler(env, upstream);
    const first = await handle(request());
    expect(first.status).toBe(429);
    expect(first.headers.get('retry-after')).toBe('30');
    expect(first.headers.get('cache-control')).toBe('no-store');
    expect(await first.text()).not.toContain('Sensitive upstream detail');
    expect((await handle(request('?year=2024'))).status).toBe(429);
    expect(upstream).toHaveBeenCalledTimes(1);
  });

  it('rejects classic token scopes that can expose private calendar data', async () => {
    const upstream = vi.fn(async () => Response.json({}, { headers: { 'x-oauth-scopes': 'read:user, repo' } }));
    expect((await createGitHubHandler(env, upstream)(request())).status).toBe(503);
  });
});
