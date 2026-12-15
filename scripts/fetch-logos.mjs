// Downloads each vendor's icon into public/logos/ and writes src/data/logos.json.
// Runs before the build. Never fails the build: products without a logo fall back to initials.
import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const root = process.cwd();
const outDir = path.join(root, 'public/logos');
const manifestPath = path.join(root, 'src/data/logos.json');
await fs.mkdir(outDir, { recursive: true });

const src = await fs.readFile(path.join(root, 'src/data/agents.ts'), 'utf8');
const hosts = [...new Set([...src.matchAll(/website: '([^']+)'/g)].map((m) => new URL(m[1]).hostname.replace(/^www\./, '')))];

const manifest = {};
try { Object.assign(manifest, JSON.parse(await fs.readFile(manifestPath, 'utf8'))); } catch {}

const UA = 'Mozilla/5.0 (compatible; BestAISEOAgentsBot/1.0; logo fetch)';
async function get(url, ms = 8000) {
  const ctl = new AbortController();
  const t = setTimeout(() => ctl.abort(), ms);
  try {
    const r = await fetch(url, { signal: ctl.signal, redirect: 'follow', headers: { 'user-agent': UA } });
    if (!r.ok) return null;
    return { buf: Buffer.from(await r.arrayBuffer()), type: r.headers.get('content-type') || '', url: r.url };
  } catch { return null; } finally { clearTimeout(t); }
}
async function candidates(host) {
  const list = [];
  const page = await get(`https://${host === 'visible.seranking.com' ? host : 'www.' + host}/`).then((x) => x || get(`https://${host}/`));
  if (page && page.type.includes('html')) {
    const html = page.buf.toString('utf8').slice(0, 300000);
    for (const m of html.matchAll(/<link[^>]+>/gi)) {
      const tag = m[0];
      const rel = /rel=["']([^"']+)["']/i.exec(tag)?.[1]?.toLowerCase() || '';
      const href = /href=["']([^"']+)["']/i.exec(tag)?.[1];
      if (!href) continue;
      if (rel.includes('apple-touch-icon')) list.unshift(new URL(href, page.url).href);
      else if (rel.includes('icon') && !href.endsWith('.ico')) list.push(new URL(href, page.url).href);
    }
  }
  list.push(`https://${host}/apple-touch-icon.png`);
  list.push(`https://www.google.com/s2/favicons?domain=${host}&sz=128`);
  return [...new Set(list)];
}
async function one(host) {
  const file = host.replace(/[^a-z0-9]+/gi, '-') + '.png';
  for (const url of await candidates(host)) {
    const r = await get(url);
    if (!r || r.buf.length < 200) continue;
    try {
      const img = sharp(r.buf, { density: 300 });
      const meta = await img.metadata();
      const w = meta.width || 0;
      if (!meta.format || (meta.format !== 'svg' && w < 48)) continue;
      await img.resize(128, 128, { fit: 'contain', background: { r: 255, g: 255, b: 255, alpha: 0 } }).png().toFile(path.join(outDir, file));
      manifest[host] = `/logos/${file}`;
      return `${host}: ok (${meta.format} ${w}px from ${new URL(url).hostname})`;
    } catch { continue; }
  }
  return `${host}: no usable icon, using initials`;
}
const results = [];
for (let i = 0; i < hosts.length; i += 6) results.push(...(await Promise.all(hosts.slice(i, i + 6).map(one))));
// Drop manifest entries whose file is gone.
for (const [h, f] of Object.entries(manifest)) { try { await fs.access(path.join(root, 'public', f)); } catch { delete manifest[h]; } }
await fs.writeFile(manifestPath, JSON.stringify(manifest, null, 1) + '\n');
console.log(`fetch-logos: ${Object.keys(manifest).length}/${hosts.length} logos\n  ` + results.join('\n  '));
