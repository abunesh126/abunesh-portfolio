import type { ContributionDay } from '../lib/githubActivity';

export type PublicActivity = {
  id: string;
  type: string;
  description: string;
  repository: string;
  date: string;
  url: string;
};

export type GitHubActivity = {
  year: number;
  years: number[];
  through: string;
  days: ContributionDay[];
  total: number;
  pullRequests: number;
  commits: number;
  issues: number;
  contributedRepositories: number;
  publicRepositories: number;
  stars: number;
  languages: { name: string; bytes: number; percentage: number }[];
  activity: PublicActivity[];
  snapshotAt: string;
};
