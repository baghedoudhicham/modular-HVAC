import { defineConfig } from 'astro/config';

const githubPages = process.env.GITHUB_PAGES === 'true';
export default defineConfig({
  output: 'static',
  trailingSlash: 'always',
  ...(githubPages ? { site: 'https://baghedoudhicham.github.io', base: '/modular-HVAC/' } : {}),
});
