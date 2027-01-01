import { createGitHubHandler } from '../server/github';

export const GET = createGitHubHandler(process.env);
