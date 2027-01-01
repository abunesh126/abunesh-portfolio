import { defineConfig, loadEnv, type Connect } from 'vite';
import react from '@vitejs/plugin-react';
import { createGitHubHandler } from './server/github';

export default defineConfig(({ mode }) => {
  const handle = createGitHubHandler(loadEnv(mode, process.cwd(), 'GITHUB_'));
  const middleware: Connect.NextHandleFunction = async (req, res, next) => {
    if (!req.url || req.url.split('?')[0] !== '/api/github') return next();
    const response = await handle(new Request(new URL(req.url, 'http://localhost'), { method: req.method }));
    res.writeHead(response.status, Object.fromEntries(response.headers));
    res.end(await response.text());
  };
  return {
    plugins: [react(), {
      name: 'local-github-api',
      configureServer: (server) => { server.middlewares.use(middleware); },
      configurePreviewServer: (server) => { server.middlewares.use(middleware); },
    }],
  };
});
