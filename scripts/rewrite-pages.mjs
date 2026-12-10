import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const pagesBase = '/modular-HVAC';

/** Rewrite authored root links in generated HTML for GitHub's project-site path. */
export function rebaseHtml(html, base = pagesBase) {
  const prefix = '/' + String(base).replace(/^\/+|\/+$/g, '');
  if (prefix === '/') return html;
  return html.replace(/\b(href|src)=(['"])(\/(?!\/)[^'"]*)\2/g,
    (whole, attribute, quote, path) => {
      const target = path === prefix || path.startsWith(prefix + '/') ? path : prefix + path;
      return attribute + '=' + quote + target + quote;
    });
}

async function rewriteDirectory(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) await rewriteDirectory(path);
    else if (entry.isFile() && path.endsWith('.html')) {
      const original = await readFile(path, 'utf8');
      await writeFile(path, rebaseHtml(original));
    }
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  await rewriteDirectory('dist');
  console.log('Rebased generated HTML links for /modular-HVAC/.');
}
