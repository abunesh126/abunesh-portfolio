import { languageDistribution } from '../src/lib/githubActivity';
import type { GitHubActivity, PublicActivity } from '../src/types/github';

const API = 'https://api.github.com';
const USERNAME = 'abunesh126';
const HOUR = 60 * 60 * 1000;
const FIRST_YEAR = 2008;
const PAGE_SIZE = 100;

class GitHubError extends Error {
  constructor(readonly status: number, readonly retryAfter?: number) { super('GitHub activity unavailable'); }
}

function hourly<T>(load: () => Promise<T>) {
  let cached: { value: T; expires: number } | undefined;
  let pending: Promise<T> | undefined;
  return () => {
    if (cached && cached.expires > Date.now()) return Promise.resolve(cached.value);
    pending ??= load().then((value) => {
      cached = { value, expires: Date.now() + HOUR };
      return value;
    }).finally(() => { pending = undefined; });
    return pending;
  };
}

type Repository = { name: string; private: boolean; fork: boolean; stargazers_count: number };
type GitHubEvent = { id: string; type: string; public: boolean; repo: { name: string }; created_at: string; payload?: { action?: string; number?: number } };
type CalendarDay = { date: string; contributionCount: number };
type GraphQLData = {
  user: {
    contributionsCollection: {
      contributionYears: number[];
      totalCommitContributions: number;
      totalIssueContributions: number;
      totalRepositoriesWithContributedCommits: number;
      contributionCalendar: { weeks: { contributionDays: CalendarDay[] }[] };
    };
  } | null;
  pullRequests: { issueCount: number };
};

const contributionQuery = `query Contributions($login: String!, $from: DateTime!, $to: DateTime!, $pullRequests: String!) {
  user(login: $login) {
    contributionsCollection(from: $from, to: $to) {
      contributionYears
      totalCommitContributions
      totalIssueContributions
      totalRepositoriesWithContributedCommits
      contributionCalendar { weeks { contributionDays { date contributionCount } } }
    }
  }
  pullRequests: search(query: $pullRequests, type: ISSUE, first: 1) { issueCount }
}`;

const eventDescriptions: Record<string, [string, string]> = {
  PushEvent: ['Push', 'Pushed commits.'],
  PullRequestEvent: ['Pull request', 'Updated a pull request.'],
  PullRequestReviewEvent: ['Review', 'Reviewed a pull request.'],
  PullRequestReviewCommentEvent: ['Review comment', 'Commented on a pull request review.'],
  IssuesEvent: ['Issue', 'Updated an issue.'],
  IssueCommentEvent: ['Comment', 'Commented on a discussion.'],
  CreateEvent: ['Create', 'Created a repository, branch or tag.'],
  DeleteEvent: ['Delete', 'Deleted a branch or tag.'],
  ReleaseEvent: ['Release', 'Published or updated a release.'],
  ForkEvent: ['Fork', 'Forked a public repository.'],
  WatchEvent: ['Star', 'Starred a public repository.'],
};

function publicEvent(event: GitHubEvent): PublicActivity | null {
  if (!event.public || !/^[\w.-]+\/[\w.-]+$/.test(event.repo.name) || !Number.isFinite(Date.parse(event.created_at))) return null;
  const [type, description] = eventDescriptions[event.type] ?? ['Activity', 'Recorded a public repository event.'];
  const number = event.payload?.number;
  const detail = typeof number === 'number' && Number.isSafeInteger(number) && number > 0
    ? event.type === 'PullRequestEvent' ? `/pull/${number}` : event.type === 'IssuesEvent' ? `/issues/${number}` : ''
    : '';
  return {
    id: event.id, type, description, repository: event.repo.name, date: event.created_at,
    url: `https://github.com/${event.repo.name}${detail}`,
  };
}

function errorResponse(error: unknown) {
  const failure = error instanceof GitHubError ? error : new GitHubError(502);
  const message = failure.status === 429
    ? 'GitHub is rate-limiting requests. Try again later.'
    : 'GitHub activity is temporarily unavailable.';
  const headers = new Headers({ 'Cache-Control': 'no-store' });
  if (failure.retryAfter) headers.set('Retry-After', String(failure.retryAfter));
  return Response.json({ message }, { status: failure.status, headers });
}

export function createGitHubHandler(env: { GITHUB_USERNAME?: string; GITHUB_TOKEN?: string }, fetcher = fetch) {
  const token = env.GITHUB_TOKEN?.trim();
  const login = env.GITHUB_USERNAME?.trim().toLowerCase();
  const userPath = `/users/${USERNAME}`;
  let limitedUntil = 0;

  async function upstream<T>(path: string, payload?: object) {
    if (Date.now() < limitedUntil) throw new GitHubError(429, Math.ceil((limitedUntil - Date.now()) / 1000));
    const response = await fetcher(API + path, {
      method: payload ? 'POST' : 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: 'application/vnd.github+json',
        'Content-Type': 'application/json',
        'User-Agent': 'abunesh-portfolio',
      },
      body: payload ? JSON.stringify(payload) : undefined,
      redirect: 'error',
      signal: AbortSignal.timeout(12000),
    });
    const scopes = response.headers.get('x-oauth-scopes')?.split(',').map((scope) => scope.trim());
    if (scopes?.some((scope) => scope === 'repo' || scope === 'read:user' || scope === 'user')) throw new GitHubError(503);
    const failure = response.status === 403 ? await response.json().catch(() => null) as { message?: string } | null : null;
    if (response.status === 429 || (response.status === 403 &&
      (response.headers.get('x-ratelimit-remaining') === '0' || response.headers.has('retry-after') || /rate limit/i.test(failure?.message ?? '')))) {
      const reset = Number(response.headers.get('x-ratelimit-reset')) * 1000;
      const retry = Number(response.headers.get('retry-after'));
      const seconds = retry > 0 ? retry : reset > Date.now() ? Math.ceil((reset - Date.now()) / 1000) : 60;
      limitedUntil = Date.now() + seconds * 1000;
      throw new GitHubError(429, seconds);
    }
    if (!response.ok) throw new GitHubError(response.status === 401 || response.status === 403 ? 503 : 502);
    return { data: await response.json() as T, next: response.headers.get('link')?.includes('rel="next"') ?? false };
  }

  const getSnapshot = hourly(async () => {
    const repositories: Repository[] = [];
    for (let page = 1; ; page++) {
      const { data, next } = await upstream<Repository[]>(`${userPath}/repos?type=owner&per_page=${PAGE_SIZE}&page=${page}`);
      repositories.push(...data.filter((repo) => repo.private === false && !repo.fork));
      if (!next) break;
    }
    const languageInputs = [];
    for (let index = 0; index < repositories.length; index += 5) {
      const batch = await Promise.all(repositories.slice(index, index + 5).map(async (repo) => ({
        fork: false, languages: (await upstream<Record<string, number>>(`/repos/${USERNAME}/${encodeURIComponent(repo.name)}/languages`)).data,
      })));
      languageInputs.push(...batch);
    }

    const activity: PublicActivity[] = [];
    for (let page = 1; activity.length < 5; page++) {
      const { data, next } = await upstream<GitHubEvent[]>(`${userPath}/events/public?per_page=${PAGE_SIZE}&page=${page}`);
      for (const event of data) {
        const entry = publicEvent(event);
        if (entry) activity.push(entry);
      }
      if (!next) break;
    }
    return {
      publicRepositories: repositories.length,
      stars: repositories.reduce((sum, repo) => sum + repo.stargazers_count, 0),
      languages: languageDistribution(languageInputs),
      activity: activity.sort((a, b) => b.date.localeCompare(a.date)).slice(0, 5),
      snapshotAt: new Date().toISOString(),
    };
  });

  const yearCaches = new Map<number, () => ReturnType<typeof getPeriod>>();

  async function getPeriod(year: number) {
    const start = `${year}-01-01`;
    const end = `${year}-12-31`;
    const now = new Date().toISOString();
    const through = now.slice(0, 10) < end ? now.slice(0, 10) : end;
    const { data: response } = await upstream<{ data?: GraphQLData; errors?: { type?: string }[] }>('/graphql', {
      query: contributionQuery,
      variables: {
        login: USERNAME, from: `${start}T00:00:00Z`,
        to: through === end && now.slice(0, 10) !== end ? `${end}T23:59:59Z` : now,
        pullRequests: `is:pr is:public author:${USERNAME} created:${start}..${through}`,
      },
    });
    if (response.errors?.some((error) => error.type === 'RATE_LIMITED')) {
      limitedUntil = Date.now() + 60000;
      throw new GitHubError(429, 60);
    }
    const collection = response.data?.user?.contributionsCollection;
    if (!response.data || !collection || response.errors?.length) throw new GitHubError(502);
    const days = collection.contributionCalendar.weeks.flatMap(({ contributionDays }) => contributionDays)
      .filter(({ date }) => date >= start && date <= through)
      .map(({ date, contributionCount }) => ({ date, count: contributionCount }));
    const years = [...new Set([new Date().getUTCFullYear(), ...collection.contributionYears, year])]
      .filter((item) => item >= FIRST_YEAR && item <= new Date().getUTCFullYear()).sort((a, b) => b - a);
    return {
      year, years, through, days, total: days.reduce((sum, day) => sum + day.count, 0),
      pullRequests: response.data.pullRequests.issueCount,
      commits: collection.totalCommitContributions,
      issues: collection.totalIssueContributions,
      contributedRepositories: collection.totalRepositoriesWithContributedCommits,
    };
  }

  return async function handleGitHub(request: Request) {
    if (request.method !== 'GET') return new Response(null, { status: 405, headers: { Allow: 'GET', 'Cache-Control': 'no-store' } });
    const params = new URL(request.url).searchParams;
    const currentYear = new Date().getUTCFullYear();
    const raw = params.get('year');
    const year = raw === null ? currentYear : Number(raw);
    if ([...params.keys()].some((key) => key !== 'year') || params.getAll('year').length > 1 ||
      (raw !== null && !/^\d{4}$/.test(raw)) || year < FIRST_YEAR || year > currentYear) {
      return Response.json({ message: 'Select a valid calendar year.' }, { status: 400, headers: { 'Cache-Control': 'no-store' } });
    }
    if (!token || login !== USERNAME) return errorResponse(new GitHubError(503));
    try {
      let getCachedPeriod = yearCaches.get(year);
      if (!getCachedPeriod) {
        getCachedPeriod = hourly(() => getPeriod(year));
        yearCaches.set(year, getCachedPeriod);
      }
      const period = await getCachedPeriod();
      const snapshot = await getSnapshot();
      return Response.json({ ...period, ...snapshot } satisfies GitHubActivity, {
        headers: { 'Cache-Control': 'public, max-age=0, s-maxage=3600', 'X-Content-Type-Options': 'nosniff' },
      });
    } catch (error) {
      return errorResponse(error);
    }
  };
}
