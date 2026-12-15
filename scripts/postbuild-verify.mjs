// Fails the build on broken internal links, missing/duplicate titles, h1 count, canonicals, sitemap gaps, AggregateRating.
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join } from 'node:path';
const SITE = 'https://bestaiseoagents.com';
const root = existsSync('.vercel/output/static') ? '.vercel/output/static' : 'dist';
const files = [];
(function walk(d) { for (const f of readdirSync(d)) { const p = join(d, f); statSync(p).isDirectory() ? walk(p) : f.endsWith('.html') && files.push(p); } })(root);
const errors = [];
const titles = new Map(), descs = new Map(), canon = new Map();
const pathOf = (f) => '/' + f.slice(root.length + 1).replace(/index\.html$/, '').replace(/\\/g, '/');
const exists = (href) => {
  const p = href.split(/[?#]/)[0];
  if (!p || p === '/') return true;
  if (p.startsWith('/api/')) return true;
  return existsSync(join(root, p)) || existsSync(join(root, p, 'index.html'));
};
const indexable = [];
for (const f of files) {
  const html = readFileSync(f, 'utf8');
  const path = pathOf(f);
  const noindex = /<meta name="robots" content="noindex/.test(html);
  const h1 = (html.match(/<h1[\s>]/g) || []).length;
  if (h1 !== 1) errors.push(`${path}: ${h1} <h1> elements`);
  const t = html.match(/<title>([^<]*)<\/title>/)?.[1];
  const d = html.match(/<meta name="description" content="([^"]*)"/)?.[1];
  if (!t) errors.push(`${path}: missing title`);
  if (!d) errors.push(`${path}: missing description`);
  const c = html.match(/<link rel="canonical" href="([^"]*)"/)?.[1];
  if (!c || !c.startsWith(SITE)) errors.push(`${path}: bad canonical ${c}`);
  if (/AggregateRating/.test(html)) errors.push(`${path}: contains AggregateRating`);
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) { try { JSON.parse(m[1]); } catch { errors.push(`${path}: invalid JSON-LD`); } }
  for (const m of html.matchAll(/<img [^>]*>/g)) if (!/ alt=/.test(m[0])) errors.push(`${path}: img without alt`);
  for (const m of html.matchAll(/href="(\/[^"]*)"/g)) if (!m[1].startsWith('//') && !exists(m[1])) errors.push(`${path}: broken link ${m[1]}`);
  if (!noindex && path !== '/404.html') {
    indexable.push(path);
    if (c && c !== SITE + path) errors.push(`${path}: canonical ${c} does not match`);
    for (const [map, v, k] of [[titles, t, 'title'], [descs, d, 'description'], [canon, c, 'canonical']]) {
      if (v && map.has(v)) errors.push(`${path}: duplicate ${k} with ${map.get(v)}`); else map.set(v, path);
    }
  }
}
const sm = readFileSync(join(root, 'sitemap.xml'), 'utf8');
const smPaths = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace(SITE, ''));
if (new Set(smPaths).size !== smPaths.length) errors.push('sitemap: duplicate URLs');
for (const p of smPaths) if (!indexable.includes(p)) errors.push(`sitemap: ${p} is not an indexable page`);
for (const p of indexable) if (!smPaths.includes(p)) errors.push(`sitemap: missing ${p}`);
if (errors.length) { console.error(`postbuild-verify: ${errors.length} error(s)\n` + errors.join('\n')); process.exit(1); }
console.log(`postbuild-verify: ${files.length} pages OK, ${indexable.length} indexable, sitemap ${smPaths.length} URLs`);
